#!/usr/bin/env python3
"""공개 블로그에 민감정보(개인정보·자산·비밀값)가 올라가지 않게 막는 검사.

사용
  check-sensitive.py            커밋에 들어갈(staged) 파일의 추가된 줄만 검사 (pre-commit 이 부른다)
  check-sensitive.py --all      저장소의 발행 대상 파일 전체 검사 (기존 글 점검)
  check-sensitive.py 파일...     지정한 파일 전체 검사

차단(BLOCK)이 하나라도 있으면 종료 코드 1. 경고(WARN)는 알리기만 한다.
오탐인 줄은 그 줄에 `sensitive-ok` 를 적으면 건너뛴다 (사람이 확인한 뒤에만 쓴다).
개인 금칙어(실명, 회사·고객 이름 등)는 `.sensitive-terms.local` 에 한 줄에 하나씩 적는다 (커밋하지 않음).
"""
import os
import re
import subprocess
import sys

ROOT = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True).stdout.strip() or '.'
TEXT_EXT = {'.md', '.markdown', '.html', '.htm', '.yml', '.yaml', '.txt', '.json', '.csv', '.xml'}
IMAGE_EXT = {'.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic'}
# 발행되지 않거나(빌드 산출물·도구) 검사할 필요가 없는 경로
SKIP_PREFIX = ('docs/', 'threejs-keyframes/', 'node_modules/', '_site/', 'src/')
OK_MARK = 'sensitive-ok'

SAFE_EMAIL_DOMAIN = re.compile(
    r'(^|\.)(example\.(com|org|net)|example|test|invalid|localhost|email\.com|domain\.com|anon\.com|github\.com|users\.noreply\.github\.com)$'
    r'|^noreply\.|^no-reply\.', re.I)
SAFE_EMAIL_LOCAL = re.compile(r'^(noreply|no-reply|user|username|name|email|mail|id|you|your[\w.-]*|foo|bar|test|admin|git|이메일|메일|아이디)$', re.I)
PLACEHOLDER = re.compile(r'^(\*+|x+|X+|<[^>]*>|\$\{?\w+\}?|%\w+%|your[\w-]*|\.\.\.|…|changeme|changeit|password|secret|token|pass|암호|비밀번호|admin|root|test|1234|0000|\{\{.*)$', re.I)

MONEY = r'\d[\d,.]*\s*(원|만\s*원|천만\s*원|억\s*원?|달러|\$|USD|KRW|BTC|ETH)'
ASSET_KW = r'(연봉|월급|급여|성과급|잔고|잔액|예금|적금|대출|부채|보유\s*(주식|코인|자산|금액)|평가\s*금액|순자산|자산|재산|투자\s*금액|수익금|손실금|매수\s*금액|매도\s*금액|보증금|월세|전세)'

# (종류, 정규식, 차단 여부)
RULES = [
    ('주민등록번호', re.compile(r'\b\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\s?-\s?[1-4]\d{6}\b'), True),
    ('휴대폰 번호', re.compile(r'(?<![\d.])01[016789][-. ]?\d{3,4}[-. ]?\d{4}(?![\d.])'), True),
    ('전화번호', re.compile(r'(?<![\d.])0(2|[3-6][1-5]|70)[-. )]\d{3,4}[-. ]\d{4}(?![\d.])'), True),
    ('카드번호', re.compile(r'(?<!\d)(\d{4}[- ]){3}\d{4}(?!\d)'), True),
    ('계좌번호', re.compile(r'(계좌|account\s*(no|number|#))[^\n]{0,20}\d[\d-]{8,}', re.I), True),
    ('자산·금액', re.compile(ASSET_KW + r'[^\n]{0,30}?' + MONEY), True),
    ('자산·금액', re.compile(MONEY + r'[^\n]{0,15}?' + ASSET_KW), True),
    ('사설 IP', re.compile(r'(?<![\d.])(10\.\d{1,3}|172\.(1[6-9]|2\d|3[01])|192\.168)\.\d{1,3}\.\d{1,3}(?![\d.])'), True),
    ('개인키', re.compile(r'-----BEGIN [A-Z ]*PRIVATE KEY-----'), True),
    ('AWS 키', re.compile(r'\bAKIA[0-9A-Z]{16}\b'), True),
    ('GitHub 토큰', re.compile(r'\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{20,})'), True),
    ('API 키', re.compile(r'\b(sk-[A-Za-z0-9_-]{20,}|xox[abprs]-[\w-]{10,}|AIza[0-9A-Za-z_-]{35})'), True),
    ('JWT', re.compile(r'\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}'), True),
]
SECRET_ASSIGN = re.compile(
    r'(?<![:\w])(password|passwd|pwd|비밀번호|비번|secret|api[_-]?key|access[_-]?key|token)\s*[:=]\s*["\']?([^\s"\'<>,;]{4,})', re.I)
# XML 설정: <property name="password" value="..."/>
XML_SECRET = re.compile(r'name=["\'](?:password|passwd|pwd|secret)["\']\s+value=["\']([^"\']{4,})["\']', re.I)
# 명령줄에 붙인 비밀번호. 짧은 옵션이라 오탐이 있을 수 있어 경고만 한다
CLI_SECRET = re.compile(r'(?:\bjeusadmin\b[^\n`]*?\s-P|\bredis-cli\b[^\n`]*?\s-a\s+|\bmysql(?:dump)?\b[^\n`]*?\s-p)([^\s`"\']{4,})')
EMAIL = re.compile(r'[\w.+-]+@([\w-]+(\.[\w-]+)+)')
PUBLIC_IP = re.compile(r'(?<![\w.])(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?![\w.])')


def load_terms():
    path = os.path.join(ROOT, '.sensitive-terms.local')
    if not os.path.exists(path):
        return []
    with open(path, encoding='utf-8') as f:
        return [t.strip() for t in f if t.strip() and not t.startswith('#')]


TERMS = load_terms()


def mask(s):
    s = s.strip()
    if len(s) <= 4:
        return '*' * len(s)
    keep = min(4, max(2, len(s) // 6))
    return s[:keep] + '*' * (len(s) - keep * 2) + s[-keep:]


def check_line(line):
    """(종류, 가린 값, 차단) 목록"""
    if OK_MARK in line:
        return []
    hits = []
    for kind, rx, block in RULES:
        for m in rx.finditer(line):
            hits.append((kind, mask(m.group(0)), block))
    for m in SECRET_ASSIGN.finditer(line):
        if not PLACEHOLDER.match(m.group(2)):
            hits.append(('비밀번호·키 값', mask(m.group(0)), True))
    for rx, block in ((XML_SECRET, True), (CLI_SECRET, False)):
        for m in rx.finditer(line):
            if not PLACEHOLDER.match(m.group(1)):
                hits.append(('비밀번호·키 값', mask(m.group(0)), block))
    for m in EMAIL.finditer(line):
        local, domain = m.group(0).split('@', 1)
        if re.search(r'\.\d+$', domain):  # 패키지@버전 (angular@10.0.0)
            continue
        if not (SAFE_EMAIL_DOMAIN.search(domain) or SAFE_EMAIL_LOCAL.match(local)):
            hits.append(('이메일', mask(m.group(0)), True))
    for m in PUBLIC_IP.finditer(line):
        o = [int(x) for x in m.groups()]
        if max(o) > 255 or o[0] in (0, 10, 127, 255) or (o[0] == 172 and 16 <= o[1] <= 31) or o[:2] == [192, 168]:
            continue
        if o[:3] in ([192, 0, 2], [198, 51, 100], [203, 0, 113]):  # 문서용 예시 대역
            continue
        if m.group(0) in ('1.1.1.1', '1.0.0.1', '8.8.8.8', '8.8.4.4'):  # 공용 DNS·자리표시로 흔히 쓰는 주소
            continue
        hits.append(('IP 주소', mask(m.group(0)), True))
    low = line.lower()
    for t in TERMS:
        if t.lower() in low:
            hits.append(('개인 금칙어', mask(t), True))
    return hits


def exif_has_gps(path):
    """JPEG EXIF 에 GPS 정보(0x8825)가 있는지. 실패하면 False."""
    try:
        with open(path, 'rb') as f:
            data = f.read(256 * 1024)
        i = data.find(b'Exif\x00\x00')
        if i < 0:
            return False
        t = data[i + 6:]
        end = '<' if t[:2] == b'II' else '>'
        import struct
        off = struct.unpack(end + 'I', t[4:8])[0]
        n = struct.unpack(end + 'H', t[off:off + 2])[0]
        for k in range(n):
            e = off + 2 + k * 12
            if struct.unpack(end + 'H', t[e:e + 2])[0] == 0x8825:
                return True
    except Exception:
        return False
    return False


def config_exclude():
    """_config.yml 의 exclude 목록 (Jekyll 이 발행하지 않는 경로)"""
    try:
        with open(os.path.join(ROOT, '_config.yml'), encoding='utf-8') as f:
            m = re.search(r'^exclude:\s*\[(.*?)\]', f.read(), re.M | re.S)
        return [x.strip().strip('\'"').rstrip('/') for x in m.group(1).split(',')] if m else []
    except OSError:
        return []


EXCLUDE = config_exclude()


def published(path):
    p = path.replace('\\', '/')
    if any(part.startswith('.') for part in p.split('/')):
        return False
    if p.startswith(SKIP_PREFIX) or any(p == e or p.startswith(e + '/') for e in EXCLUDE):
        return False
    return True


def staged_added_lines():
    files = subprocess.run(['git', 'diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'],
                           capture_output=True, text=True, cwd=ROOT).stdout.split('\0')
    files = [f for f in files if f and published(f)]
    out, images = [], []
    for f in files:
        ext = os.path.splitext(f)[1].lower()
        if ext in IMAGE_EXT:
            images.append(f)
            continue
        if ext not in TEXT_EXT:
            continue
        diff = subprocess.run(['git', 'diff', '--cached', '-U0', '--', f], capture_output=True, cwd=ROOT).stdout
        lineno = 0
        for raw in diff.decode('utf-8', 'replace').splitlines():
            if raw.startswith('@@'):
                lineno = int(re.search(r'\+(\d+)', raw).group(1))
            elif raw.startswith('+') and not raw.startswith('+++'):
                out.append((f, lineno, raw[1:]))
                lineno += 1
    return out, images


def file_lines(paths):
    out, images = [], []
    for f in paths:
        ext = os.path.splitext(f)[1].lower()
        if ext in IMAGE_EXT:
            images.append(f)
            continue
        if ext not in TEXT_EXT:
            continue
        try:
            with open(os.path.join(ROOT, f), encoding='utf-8', errors='replace') as fh:
                for n, line in enumerate(fh, 1):
                    out.append((f, n, line.rstrip('\n')))
        except OSError:
            pass
    return out, images


def main(argv):
    if argv and argv[0] == '--all':
        tracked = subprocess.run(['git', 'ls-files', '-z'], capture_output=True, text=True, cwd=ROOT).stdout.split('\0')
        lines, images = file_lines([f for f in tracked if f and published(f)])
        mode = '전체'
    elif argv:
        lines, images = file_lines(argv)
        mode = '지정 파일'
    else:
        lines, images = staged_added_lines()
        mode = '커밋할 변경'

    blocks = warns = 0
    for f, n, line in lines:
        for kind, val, block in check_line(line):
            tag = 'BLOCK' if block else 'WARN '
            print(f'{tag} {f}:{n}  [{kind}] {val}')
            blocks += block
            warns += not block
    for img in images:
        if img.lower().endswith(('.jpg', '.jpeg')) and exif_has_gps(os.path.join(ROOT, img)):
            print(f'BLOCK {img}  [사진 위치(GPS) 정보] EXIF 를 지운 뒤 다시 추가')
            blocks += 1
    if images and mode == '커밋할 변경':
        print(f'NOTE  이미지 {len(images)}개: 화면에 이름·연락처·계좌·잔고·사내 주소가 보이지 않는지 직접 확인')

    if blocks:
        print(f'\n민감정보 검사({mode}): 차단 {blocks}건, 경고 {warns}건. 내용을 지우거나 예시 값으로 바꾼 뒤 다시 커밋하세요.')
        print('오탐이면 그 줄에 sensitive-ok 를 적을 수 있습니다 (사람이 확인한 뒤에만).')
        return 1
    if warns:
        print(f'\n민감정보 검사({mode}): 차단 0건, 경고 {warns}건 (공개해도 되는 값인지 확인)')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))

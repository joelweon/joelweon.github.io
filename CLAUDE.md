# joelweon.github.io

이 저장소는 **GitHub Pages(클래식 Jekyll 빌드)** 로 배포되는 개인 블로그입니다.
`main` 브랜치에 push 하면 GitHub이 자체 서버에서 Jekyll을 빌드해 `https://joelweon.github.io` 로 발행합니다.
(`.github/workflows` 없음 = pnpm·Vite 는 배포 시 **실행되지 않음**. 전부 로컬 전용 도구.)

## 프로젝트
- 목적: 멈춘 기술 글 작성을 다시 이어 가는 개인 개발 블로그 (Jekyll · GitHub Pages)
- 이슈 키: EL (예: EL-1)
- 실행: 갤러리 `cd threejs-keyframes && pnpm dev` / 블로그 전체는 Docker (아래 "로컬 실행") / 테스트: 없음

## 스택
| 역할 | 선택 | 비고 |
|---|---|---|
| 블로그 | Jekyll | GitHub Pages 클래식 빌드 (main push 시 GitHub 서버에서 빌드) |
| 데모 갤러리 | Vite 6 + Three.js | `threejs-keyframes/` → 빌드 산출물 `threejs/` 커밋 |
| 패키지 매니저 | pnpm | `threejs-keyframes/` 에서만 사용 |

## 디렉터리
- `.dev-studio/data/` 보드·작업일지 데이터 (DEV Studio, 라이브러리는 프로젝트 밖)
- `_posts/` 한국어 글, `_en/` 영문 글, `_zh/` 중국어 간체 글, `_layouts/`·`_includes/` 템플릿, `assets/` 사이트 정적 파일
- `threejs-keyframes/` 갤러리 소스 (발행 제외), `threejs/` 갤러리 빌드 산출물 (발행)

## ⛔ 글에 민감정보 금지 (예외 없음)

공개 블로그다. 글(`_posts/`)·페이지·이미지에 아래를 **절대 넣지 않는다**. 사용자가 준 자료(로그, 설정, 스크린샷, 스토어 페이지)에 있어도 옮기지 않는다.
- **개인정보**: 실명(공개 닉네임 `joel.w` 제외), 이메일, 전화번호, 주민등록번호, 주소, 생년월일, 얼굴·신분증 사진
- **자산·금융**: 연봉·급여, 계좌·카드 번호, 잔고·예금·대출, 보유 주식·코인 수량과 금액, 부동산·보증금, 투자 수익·손실
- **정보 자산**: 비밀번호·토큰·API 키·개인키, 실제 서버 IP·내부 호스트·사내 URL, 회사·고객사 이름과 내부 시스템 이름, 고객 데이터
- **흔적**: 사진 위치(EXIF GPS), 스크린샷 속 이름·메일·탭 제목·북마크·알림

쓰는 법
- 값이 필요한 예시는 자리표시로: `user@example.com`, `192.0.2.10`, `<your-password>`, `<회사 이름>`
- 이미지는 넣기 전에 직접 열어 화면 구석까지 본다
- 글을 쓰거나 고친 뒤 `python3 .githooks/check-sensitive.py <파일>` 로 검사한다. 차단이 나오면 커밋하지 않고 고친다
- 오탐 표시 `sensitive-ok` 는 Claude 가 넣지 않는다. 사용자가 확인하고 넣는다

자동 검사
- `.githooks/pre-commit` 이 커밋할 때 발행 대상 파일의 **추가된 줄**을 검사해 막는다 (`_config.yml` `exclude` 경로·dot 파일은 제외)
- 새로 clone 하면 한 번 켠다: `git config core.hooksPath .githooks`
- 개인 금칙어(실명, 회사·고객 이름)는 `.sensitive-terms.local` 에 한 줄에 하나 (gitignore, 커밋하지 않음)
- 기존 글 점검: `python3 .githooks/check-sensitive.py --all`

## 글은 세 언어 (한국어 · 영문 · 중국어 간체)

- 한국어 `_posts/X.md`, 영문 `_en/X.md`, 중국어 간체 `_zh/X.md`. **파일명이 같으면** 전환 링크·지구본 메뉴·`hreflang` 이 자동으로 이어진다 (`_includes/lang_pair.html`)
- 새 글은 세 벌을 함께 쓰고, 한쪽 내용을 고치면 나머지도 고친다. `tags` 는 세 언어가 같고 영문 소문자와 하이픈만 쓴다. 새로 만들기 전에 /tags/ 에 있는 태그를 먼저 고른다
- 글에서 이 블로그 글을 연결할 때는 같은 언어 주소로: `/en/YYYY/MM/DD/X.html`, `/zh/YYYY/MM/DD/X.html`
- 화면: `/`, `/archive`, `/tags/`, `/roadmap/`, `/cards/` 와 앞에 `/en`, `/zh` 를 붙인 것. RSS 는 `/feed.xml`, `/en/feed.xml`, `/zh/feed.xml`. 언어끼리 글이 섞이지 않는다
- 카드 뉴스(`/cards/`): 글과 별개다. 문구는 `_data/cards.yml` 에 날짜별로 세 언어를 쓴다. 순서와 장수는 그 파일 맨 위 주석
- 틀은 공용이고 문구만 나눈다: 언어 목록 `_data/langs.yml`, 공통 문구 `_data/ui.yml`, 메인 `_data/home.yml`, 주제 이름 `_data/sections.yml`. 언어를 더하는 순서는 `langs.yml` 맨 위 주석

## ⚠️ Three.js 갤러리 — 빌드 결과물을 커밋해야 함

`threejs-keyframes/` 는 **Vite 프로젝트(소스)** 이고, 빌드 결과는 리포 루트 `threejs/` 로 출력됩니다.
GitHub Pages는 Vite를 돌리지 않으므로 **빌드 산출물(`threejs/`)을 직접 커밋·push 해야** 사이트에 반영됩니다.

소스(`threejs-keyframes/`)만 수정하고 끝내면 라이브에 반영되지 않습니다. 반드시:

```bash
cd threejs-keyframes
pnpm install        # 최초 1회
pnpm build          # → 리포 루트 threejs/ 갱신
cd ..
git add threejs threejs-keyframes
git commit && git push    # threejs/ 산출물까지 함께 커밋
```

- 패키지 매니저는 **pnpm** (`threejs-keyframes/` 에서만 사용). npm/yarn 락 파일 추가 금지.
- `threejs-keyframes/` 는 `_config.yml` 의 `exclude` 로 Jekyll 발행에서 제외됨 (소스는 발행 안 함).
- Vite `base: '/threejs/'` — 경로는 상대경로 또는 `import.meta.env.BASE_URL` 로 작성 (절대 `/...` 금지, base와 어긋남).

- 문구는 `src/i18n.js` 한 곳에 세 언어로 둔다. HTML 은 `data-i18n="키"`, 스크립트는 `t('키')`. 언어는 주소 `?lang=ko|en|zh`, 없으면 브라우저 언어 (블로그 홈 안에서는 그 화면 언어).

## 블로그 홈 인라인 갤러리

홈(`_includes/home.html`)의 Three.js 데모 영역에 데모 갤러리가 **iframe 없이 인라인**으로 박혀 있습니다.
- 진입점: `threejs-keyframes/src/embed.js` → 고정 파일명 `threejs/embed.js` 로 빌드 (해시 없음, Jekyll에서 직접 `<script type="module">` 참조).
- `#threejs-gallery` 컨테이너 크기에 맞춰 마운트 (전체 화면 아님). 스타일은 `#threejs-gallery` 하위로 스코프.
- embed.js 를 수정하면 위 빌드 절차로 `threejs/embed.js` 를 다시 생성해 커밋해야 함.

## 로컬 실행

- 데모 개발: `cd threejs-keyframes && pnpm dev` (http://localhost:5173)
- 배포본 경로 확인: `pnpm build && pnpm preview` (http://localhost:4173/threejs/)
- 블로그 전체 (버튼): Studio 터미널 위 **▶ 서버 띄우기** → **블로그 열기** (`.dev-studio/ext/blog-serve.js` 가 `.dev-studio/blog-serve.sh` 를 실행)
- 블로그 전체 (명령): 저장소 루트에서 아래 명령 → http://localhost:4000 (끄기 `Ctrl+C`). Ruby 설치 없이 Docker 로 띄운다
  - 글·템플릿을 고치면 몇 초 안에 다시 빌드된다 (브라우저는 새로고침). `_config.yml` 을 고치면 다시 띄운다
  - 결과물은 컨테이너 안에만 만들어져 저장소에 `_site` 가 생기지 않는다

```bash
docker run --rm -it -p 127.0.0.1:4000:4000 -v "$PWD":/srv/jekyll:ro jekyll/jekyll:pages jekyll serve -H 0.0.0.0 -d /tmp/site
```

<!-- dev-studio:architecture analyzed=2026-12-30 commit=7f7182b -->
# 아키텍처

GitHub Pages가 서버에서 Jekyll로 빌드하는 정적 개인 블로그다. 크게 **Jekyll 블로그**(한국어·영문·중국어 간체의 글·홈·아카이브·카드 뉴스), **Three.js 데모 갤러리**(Vite로 따로 빌드해 산출물을 커밋), 혼자 도는 **계산기**(주담대 `/loan/`, 연말정산 `/yearend/`, 복리 `/compound/`, 부부 출산휴가 `/birthleave/`, 월급 실수령액 `/salary/`)로 나뉜다.

## 구조도
```mermaid
flowchart LR
  dev["작성자 PC"] -->|"git push main"| gh["GitHub Pages (Jekyll 빌드)"]
  subgraph repo["저장소"]
    posts["_posts · _en · _zh 글"]
    tpl["_layouts · _includes"]
    data["_data 문구·카드 뉴스·도구 목록"]
    loan["loan · yearend · compound · birthleave · salary (계산기)"]
    src["threejs-keyframes (Vite 소스)"]
    out["threejs (빌드 산출물)"]
  end
  src -->|"pnpm build (로컬)"| out
  posts --> gh
  tpl --> gh
  data --> gh
  loan --> gh
  out --> gh
  gh --> site["joelweon.github.io"]
  user["방문자 브라우저"] --> site
  user -.->|"분석·광고·글꼴·댓글·문의"| ext["외부 스크립트"]
```

## 구성요소
| 구성요소 | 위치 | 역할 | 주요 기술 |
|---|---|---|---|
| 홈 | `index.html`, `en/`·`zh/index.html` → `_includes/home.html`, `_layouts/page.html`, `_includes/home_nav.html`, `assets/js/home.js` | 첫 화면(파티클)·최근 글 5개·About·Project(Chrome 확장 카드 2장, 인라인 갤러리) 한 페이지 | Jekyll, particles.js |
| 글 | `_posts/`(한국어), `_en/`, `_zh/`, `_layouts/post.html` → `page.html` | 기술 글. front matter 에 `title`·`tags`·`section`, (선택) `description` | Jekyll(kramdown) |
| 관련 글 | `_includes/related_posts.html` → `_layouts/post.html` | 글 아래 같은 언어의 관련 글 3개. 드문 태그를 공유할수록 앞에 온다 | Liquid |
| 댓글 | `_includes/comments.html` → `_layouts/post.html`·`tool.html`, `news_cards.html`, `roadmap.html`, `tools.html` | 글·카드 뉴스·로드맵·도구 목록·계산기 아래의 giscus 댓글창. 묶음은 글 파일명(다른 화면은 `term`)으로 찾아 세 언어가 함께 쓴다 | Liquid, 바닐라 JS |
| 아카이브 | `archive.html`, `en/`·`zh/archive.html` → `_includes/archive_list.html`, `_data/sections.yml` | 연도별 묶음 + 주제(`section`) 필터 | Liquid, 바닐라 JS |
| 태그 | `tags.html`(한국어), `en/`·`zh/tags.html` → `_includes/tags_list.html` | 태그 구름과 태그별 글 목록 | Liquid |
| 로드맵 | `roadmap.html`, `en/`·`zh/roadmap.html` → `_includes/roadmap.html`, `_data/roadmap.yml` | AI 학습 로드맵 5단계와 용어. 홈에도 요약이 나온다(`_includes/home_roadmap.html`) | Liquid |
| 카드 뉴스 | `cards.html`, `en/`·`zh/cards.html` → `_includes/news_cards.html`, `_data/cards.yml` | AI 소식을 날짜별로 넘겨 보는 카드 `/cards/`. 글과 별개이고 문구는 `_data/cards.yml` 에 세 언어를 함께 쓴다 | Liquid, 바닐라 JS |
| 도구 목록 | `tools.html`, `_data/tools.yml` | 바로 쓰는 도구 카드 목록 `/tools/` (한국어만). 도구는 `_data/tools.yml` 에 항목을 더한다 | Liquid |
| 도구 앱(PWA) | `manifest.webmanifest`, `sw.js`, `_includes/pwa.html`, `_layouts/tool.html` | `/tools/` 와 도구 페이지를 설치하고 오프라인에서 연다. 저장 대상은 `_data/tools.yml` 에서 만든다. 블로그 글은 다루지 않는다 | 서비스 워커 |
| 언어 전환 | `_data/langs.yml`·`ui.yml`·`home.yml`, `_includes/lang_pair.html`·`lang_menu.html` | 언어 목록·문구, 같은 화면의 언어별 주소 찾기, 지구본 메뉴 | Liquid |
| 도구 페이지 틀 | `_layouts/tool.html` | 계산기 세 개가 함께 쓰는 스타일(카드·버튼·입력 칸)과 검색 태그·통계·광고·PWA·테마·댓글. 새 도구는 `layout: tool` 로 만든다 | Liquid, CSS |
| 주담대 계산기 | `loan/index.html` | 대출금·부족 금액·월 납입금·필요 연봉 계산. 틀은 `_layouts/tool.html`, 계산은 이 파일 안. 한국어만 | 바닐라 JS |
| 연말정산 계산기 | `yearend/index.html` | 간소화 자료 금액으로 환급액과 항목별 줄어든 세금 계산. 2026년 귀속 세법 수치가 파일 안에 있어 해마다 고친다. 한국어만 | 바닐라 JS |
| 복리 계산기 | `compound/index.html`, `_data/returns.json` | 적립식 복리 계산과 지수·대형주 과거 수익률 비교. 수익률은 `python3 _data/returns.py` 로 Yahoo Finance 시세를 받아 새로 만든다 (자동 갱신 없음). 한국어만 | 바닐라 JS, Python |
| 부부 출산휴가 급여 계산기 | `birthleave/index.html` | 출산전후휴가·배우자 출산휴가·육아휴직 동안 부부가 받는 돈 계산. 상한액과 최저임금이 파일 안 `YEAR` 에 있어 해마다 고시를 보고 한 줄 더한다. 한국어만 | 바닐라 JS |
| 월급 실수령액 계산기 | `salary/index.html`, `_data/withholding.json` | 2027년 4대보험과 간이세액표로 실수령액 계산, 2026년 12월과 비교. 요율·상한은 파일 안 `Y27`, 세액표는 `withholding.json`(소득세법 시행령 별표 2 원문)에 있어 고시가 바뀌면 고친다. 한국어만 | 바닐라 JS |
| 데모 갤러리 소스 | `threejs-keyframes/` | Three.js 데모 4종 + 홈 임베드 진입점 `src/embed.js` | Vite 6, Three.js |
| 데모 갤러리 산출물 | `threejs/` | 위 소스의 빌드 결과. `/threejs/` 로 발행, `embed.js` 는 고정 파일명 | 정적 파일 |
| 사이트 정적 파일 | `assets/` (css·js·img·files) | 레이아웃 스타일, 홈 스크립트, 글 이미지 | CSS, 바닐라 JS |

## 주요 흐름
### 글 발행
1. `_posts/YYYY-MM-DD-이름.md` 작성 (front matter: `layout: post`, `title`, `section`, `tags`)
2. `main` 에 push → GitHub Pages 가 Jekyll 빌드 (`.github/workflows` 없음, 클래식 빌드)
3. 주소는 기본 규칙 `/:categories/:year/:month/:day/:title.html`. `category` 를 쓰지 않아 `/YYYY/MM/DD/이름.html`

### 아카이브 주제 필터
1. `_includes/archive_list.html` 이 그 언어의 글을 `group_by_exp` 로 연도별로 묶고, 버튼 목록은 `_data/sections.yml` 에서 만든다
2. 버튼을 누르면 인라인 스크립트가 `li[data-section]` 을 숨기고 연도별 글 수를 다시 센다. 주소에 `#<key>` 가 남는다

### 언어별 글 잇기
1. `_posts/X.md`, `_en/X.md`, `_zh/X.md` 처럼 파일명이 같으면 `_includes/lang_pair.html` 이 짝으로 찾는다
2. 영문·중국어는 `_config.yml` 의 컬렉션이라 주소가 `/en/YYYY/MM/DD/X.html`, `/zh/...` 이고 RSS 도 따로 나온다

### 주담대 계산기
1. `loan/index.html` 의 `calc()` 가 입력할 때마다 감정가 × LTV, 대출 상한, DSR 한도(1금융권·30년·금리 A) 중 작은 값을 대출금으로 정한다
2. 표는 DSR 적용 전 대출금으로 월 납입금과 필요 연봉을 계산한다. 입력값은 저장 버튼을 눌렀을 때만 `localStorage` 에 남는다
3. 연봉이 크게 올랐다고 체크하면 `dsrInc()` 가 1년 전·2년 전 연봉으로 DSR 에 쓸 연소득을 정한다 (20% 넘게 오르면 2년 평균, 30% 넘게 오르면 2년·3년 평균 중 작은 금액)
4. 취득세는 생애최초 감면 한도(200만 원, 대상이면 300만 원)까지 빼고 필요한 돈에 더한다
5. 상한·세율·스트레스 금리·소득 기준은 파일 안에 적혀 있어(`capOf`, `taxRate`, `#st`, `dsrInc`) 규정이 바뀌면 직접 고쳐야 한다

### 카드 뉴스 올리기
1. `_data/cards.yml` 맨 위에 새 날짜를 더하고 `ko`·`en`·`zh` 의 장수와 순서를 맞춘다 (순서는 그 파일 맨 위 주석)
2. `_includes/news_cards.html` 이 날짜마다 카드 묶음을 만든다. 주소에 `#YYYY-MM-DD` 를 붙이면 그 날짜로 간다

### 홈 인라인 갤러리
1. `_includes/home.html` 의 `#threejs-gallery` 컨테이너와 `<script type="module" src="/threejs/embed.js">`
2. `embed.js` 가 컨테이너 크기에 맞춰 마운트하고, 카드 클릭 시 `/threejs/<데모>.html` 을 새 탭으로 연다
3. 소스를 고치면 `cd threejs-keyframes && pnpm build` 로 `threejs/` 를 다시 만들어 함께 커밋해야 반영된다

## 데이터
- 글: `_posts/*.md`, `_en/*.md`, `_zh/*.md` front matter. `section` 값은 `_data/sections.yml` 의 `key` 중 하나 (9개)
- 카드 뉴스: `_data/cards.yml`. 날짜(`date`)마다 언어별 카드(`label`·`title`·`text`) 목록
- 댓글: 저장소 파일이 아니라 GitHub Discussions 에 있다. 글 파일명이나 `term` 을 바꾸면 전 댓글과 끊어진다
- 사이트 설정: `_config.yml` (사이트·작성자 정보, 발행 제외 `exclude`)
- 작업 관리: `.dev-studio/data/board.json`·`worklog.json` (DEV Studio 데이터, 사이트 내용 아님)

## 외부 연동
| 대상 | 용도 | 위치 |
|---|---|---|
| Google Analytics 4 | 방문 분석 | `_config.yml`, `_includes/analytics.html` |
| Google AdSense | 광고 | `_includes/adsense.html`, `ads.txt` |
| 채널톡 | 방문자 문의 버튼. `page.html` 을 쓰는 모든 화면에 나오고 계산기(`tool.html`)에는 없다 | `_includes/channel.html`, `_layouts/page.html` |
| giscus | 댓글·반응. 이 저장소의 GitHub Discussions(Announcements)에 쌓인다. 저장소·카테고리 ID 는 파일 안에 있다 | `_includes/comments.html` |
| 검색엔진·RSS | 사이트맵·robots.txt·RSS 는 `jekyll-sitemap`·`jekyll-feed`(Atom), 네이버 제출용 RSS 2.0 은 `rss.xml`, 제목·설명·공유 미리보기·글 구조화 데이터(`BlogPosting`)는 직접 만든 태그. 설명은 `description`, 없으면 본문 앞부분(목차 앞까지) | `_config.yml`, `_includes/seo.html` |
| CDN (jsDelivr) | particles.js(홈), devicon CSS(홈·로드맵) | `_includes/home.html`, `_includes/roadmap.html` |
| Google Fonts | 홈·계산기 글꼴 | `_includes/home.html`, `_layouts/tool.html` |

## 실행·배포
- 배포: `main` push → GitHub Pages 클래식 Jekyll 빌드. CI 워크플로 없음
- 갤러리 개발: `cd threejs-keyframes && pnpm dev` (http://localhost:5173), 배포본 확인 `pnpm build && pnpm preview`
- 블로그 전체 로컬 실행: Docker `jekyll/jekyll:pages` 이미지로 `jekyll serve` (http://localhost:4000, 명령은 `CLAUDE.md` 로컬 실행). Studio 버튼은 `.dev-studio/ext/blog-serve.js` 가 `.dev-studio/blog-serve.sh` 를 부른다

## 확인 필요
- 채널톡 버튼이 발행된 사이트에서 실제로 뜨는지: 로컬에서는 부팅 요청이 401 이라 확인하지 못했다 (EL-55)
- 계산기의 평균 소득 기준(`dsrInc`)은 금융감독원 예고안(2027-01-25 시행 예정)으로 만들었다. 확정된 기준과 대조해야 한다 (EL-58)

## 메모

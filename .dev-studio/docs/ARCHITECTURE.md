<!-- dev-studio:architecture analyzed=2026-12-16 commit=f4d80ac -->
# 아키텍처

GitHub Pages가 서버에서 Jekyll로 빌드하는 정적 개인 블로그다. 크게 **Jekyll 블로그**(글·홈·아카이브)와 **Three.js 데모 갤러리**(Vite로 따로 빌드해 산출물을 커밋)로 나뉜다.

## 구조도
```mermaid
flowchart LR
  dev["작성자 PC"] -->|"git push main"| gh["GitHub Pages (Jekyll 빌드)"]
  subgraph repo["저장소"]
    posts["_posts 글 171개"]
    tpl["_layouts · _includes"]
    data["_data/sections.yml"]
    src["threejs-keyframes (Vite 소스)"]
    out["threejs (빌드 산출물)"]
  end
  src -->|"pnpm build (로컬)"| out
  posts --> gh
  tpl --> gh
  data --> gh
  out --> gh
  gh --> site["joelweon.github.io"]
  user["방문자 브라우저"] --> site
  user -.->|"분석·광고·채팅"| ext["외부 스크립트"]
```

## 구성요소
| 구성요소 | 위치 | 역할 | 주요 기술 |
|---|---|---|---|
| 홈 | `index.html` → `_layouts/page.html`, `_includes/home_nav.html`, `assets/js/home.js` | 첫 화면(파티클)·최근 글 5개·About·Project(Chrome 확장 카드 2장, 인라인 갤러리) 한 페이지 | Jekyll, particles.js |
| 글 | `_posts/`, `_layouts/post.html` → `page.html` | 기술 글. front matter 에 `title`·`tags`·`section` | Jekyll(kramdown) |
| 아카이브 | `archive.html`, `_data/sections.yml` | 연도별 묶음 + 주제(`section`) 필터 | Liquid, 바닐라 JS |
| 태그 | `tags.html` | 태그 구름과 태그별 글 목록 | Liquid |
| 데모 갤러리 소스 | `threejs-keyframes/` | Three.js 데모 4종 + 홈 임베드 진입점 `src/embed.js` | Vite 5, Three.js |
| 데모 갤러리 산출물 | `threejs/` | 위 소스의 빌드 결과. `/threejs/` 로 발행, `embed.js` 는 고정 파일명 | 정적 파일 |
| 사이트 정적 파일 | `assets/` (css·js·img·files) | 레이아웃 스타일, 글 이미지 | CSS, jQuery |

## 주요 흐름
### 글 발행
1. `_posts/YYYY-MM-DD-이름.md` 작성 (front matter: `layout: post`, `title`, `section`, `tags`)
2. `main` 에 push → GitHub Pages 가 Jekyll 빌드 (`.github/workflows` 없음, 클래식 빌드)
3. 주소는 기본 규칙 `/:categories/:year/:month/:day/:title.html`. `category` 를 쓰지 않아 `/YYYY/MM/DD/이름.html`

### 아카이브 주제 필터
1. `archive.html` 이 `site.posts` 를 `group_by_exp` 로 연도별로 묶고, 버튼 목록은 `_data/sections.yml` 에서 만든다
2. 버튼을 누르면 인라인 스크립트가 `li[data-section]` 을 숨기고 연도별 글 수를 다시 센다. 주소에 `#<key>` 가 남는다

### 홈 인라인 갤러리
1. `index.html` 의 `#threejs-gallery` 컨테이너와 `<script type="module" src="/threejs/embed.js">`
2. `embed.js` 가 컨테이너 크기에 맞춰 마운트하고, 카드 클릭 시 `/threejs/<데모>.html` 을 새 탭으로 연다
3. 소스를 고치면 `cd threejs-keyframes && pnpm build` 로 `threejs/` 를 다시 만들어 함께 커밋해야 반영된다

## 데이터
- 글: `_posts/*.md` front matter. `section` 값은 `_data/sections.yml` 의 `key` 중 하나 (8개)
- 사이트 설정: `_config.yml` (사이트·작성자 정보, 발행 제외 `exclude`)
- 작업 관리: `.dev-studio/data/board.json`·`worklog.json` (DEV Studio 데이터, 사이트 내용 아님)

## 외부 연동
| 대상 | 용도 | 위치 |
|---|---|---|
| Google Analytics (UA) | 방문 분석 | `_layouts/page.html` |
| Google AdSense | 광고 | `_layouts/page.html`, `ads.txt` |
| Channel.io | 채팅 위젯 | `_layouts/page.html` |
| 검색엔진·RSS | 사이트맵·robots.txt·RSS 는 `jekyll-sitemap`·`jekyll-feed`(Atom), 네이버 제출용 RSS 2.0 은 `rss.xml`, 제목·설명·공유 미리보기는 직접 만든 태그 | `_config.yml`, `_includes/seo.html` |
| CDN (jsDelivr) | particles.js, devicon CSS (홈) | `index.html` |

## 실행·배포
- 배포: `main` push → GitHub Pages 클래식 Jekyll 빌드. CI 워크플로 없음
- 갤러리 개발: `cd threejs-keyframes && pnpm dev` (http://localhost:5173), 배포본 확인 `pnpm build && pnpm preview`
- 블로그 전체 로컬 실행: Ruby/Jekyll 미설치 (EL-2~4 에서 정함)

## 확인 필요
- `docs/` 가 `_config.yml` 의 `exclude` 에 없어 사이트에 함께 발행되는지 (EL-1)
- 루트 `package.json`(gulp)·`build.gradle`·`src/` 는 배포에 쓰이지 않는 것으로 보임 (EL-6)
- Google Analytics 가 UA 속성(`UA-…`)이라 이미 수집이 끝났을 수 있음
- `cdn.rawgit.com` 은 서비스가 끝나 devicon CSS 가 불러와지지 않을 수 있음

## 메모

# DevL

개발하며 막혔던 것과 배운 것을 적는 블로그입니다. https://joelweon.github.io

- `main` 브랜치에 push 하면 GitHub Pages 가 Jekyll 로 빌드해 발행합니다.
- 글은 한국어·영문·중국어 간체 세 벌이고, 파일명이 같으면 서로 이어집니다.

## 폴더

| 폴더 | 내용 |
|---|---|
| `_posts/`, `_en/`, `_zh/` | 글 (한국어, 영문, 중국어 간체) |
| `_layouts/`, `_includes/`, `_data/` | 화면 틀과 문구 |
| `assets/` | CSS, JS, 이미지 |
| `loan/` | 주담대 계산기 |
| `yearend/` | 연말정산 미리 계산기 (2026년 귀속) |
| `threejs-keyframes/` | Three.js 데모 갤러리 소스 (발행하지 않음) |
| `threejs/` | 갤러리 빌드 결과 (발행) |

## 로컬 실행

Docker 로 띄웁니다. 저장소 루트에서 실행한 뒤 http://localhost:4000 을 엽니다.

```bash
docker run --rm -it -p 127.0.0.1:4000:4000 -v "$PWD":/srv/jekyll:ro jekyll/jekyll:pages jekyll serve -H 0.0.0.0 -d /tmp/site
```

처음 clone 했으면 커밋 전 민감정보 검사를 켭니다.

```bash
git config core.hooksPath .githooks
```

## Three.js 데모 갤러리 (`threejs-keyframes/` → `threejs/`)

`threejs-keyframes/` 는 **Vite 프로젝트(소스)** 이고, 빌드 결과는 리포 루트 `threejs/` 로 출력됩니다.
GitHub Pages 는 Vite 를 실행하지 않으므로, **빌드 산출물(`threejs/`)을 직접 커밋해야** 사이트에 반영됩니다.
(소스만 고치고 push 하면 라이브에 반영되지 않습니다.)

```bash
cd threejs-keyframes
pnpm install        # 최초 1회
pnpm build          # → 리포 루트 threejs/ 갱신
cd ..
git add threejs threejs-keyframes
git commit -m "..."
git push            # threejs/ 산출물까지 함께 push
```

- 패키지 매니저는 **pnpm** (npm/yarn 아님).
- 로컬 미리보기: `pnpm dev` (http://localhost:5173) / `pnpm preview` (http://localhost:4173/threejs/).
- 홈 화면 Project 영역의 인라인 갤러리는 `src/embed.js` → 고정 파일명 `threejs/embed.js` 로 빌드됩니다.

## 라이선스

MIT (`LICENSE.txt`). 처음에 [Particle](https://github.com/nrandecker/particle) 테마로 시작했고, 글 화면의 CSS 는 [Poole](https://github.com/poole/poole)·[Lanyon](https://github.com/poole/lanyon) 을 고쳐 씁니다.

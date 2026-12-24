# 로드맵

멈춘 기술 글 작성을 다시 이어 가는 개인 개발 블로그 (Jekyll · GitHub Pages)

## E1 · 블로그 기반 정비
- 목표: 로컬에서 `bundle exec jekyll serve` 로 블로그 전체(홈·글·인라인 Three.js 갤러리)를 확인할 수 있고, 작업용 파일은 사이트에 발행되지 않으며, 방문자에게 내려가는 JS 에 알려진 취약점이 없다
- 범위: 포함 — Ruby·Gemfile, `_config.yml` 발행 제외, `assets/js` jQuery·Bootstrap 갱신, 낡은 빌드 도구(gulp·build.gradle)와 dependabot PR 정리 / 제외 — 디자인 변경, 새 데모
- 완료 조건: `bundle exec jekyll build` 성공, `_site/docs` 없음, `assets/js` 의 jQuery 3.7.1·Bootstrap 3.4.1, 열린 dependabot PR 0건

## E2 · 글 작성 재개
- 목표: 2022-10 이후 멈춘 글 작성을 다시 시작해 새 글이 라이브에 발행된다
- 범위: 포함 — 새 글 작성·발행, 태그·아카이브 정리 / 제외 — 블로그 테마 교체
- 완료 조건: `_posts/` 에 2026 날짜의 새 글이 있고 라이브 사이트에서 열린다
- 선행: E1 (로컬에서 글을 미리 볼 수 있어야 함)

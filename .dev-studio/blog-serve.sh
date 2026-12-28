#!/usr/bin/env bash
# 블로그 전체를 Docker 의 Jekyll 로 띄운다 → http://localhost:4000 (끄기 Ctrl+C)
# Studio 터미널의 "서버 띄우기" 버튼(.dev-studio/ext/blog-serve.js)이 부른다. 셸에서 직접 실행해도 된다.
cd "$(dirname "$0")/.." || exit 1
NAME=joelweon-blog PORT=4000
# 버튼은 이 터미널 이름으로 상태를 안다: "뜨는 중" / "꺼짐" / 그 밖이면 떠 있음
label() { [ -z "$DEV_SESSION" ] || tmux set-option @label "$1" 2>/dev/null; }

label '블로그 서버 (뜨는 중)'
docker rm -f "$NAME" >/dev/null 2>&1   # 지난번에 남은 것이 있으면 정리
# docker 를 뒤에서 돌리고 wait 로 기다린다. 앞에서 돌리면 터미널을 닫아도 docker 가 버텨 컨테이너가 남는다
trap 'docker rm -f "$NAME" >/dev/null 2>&1' EXIT
trap 'exit 130' INT
trap 'exit 129' HUP TERM
( for _ in $(seq 60); do
    sleep 1; curl -s -m 2 -o /dev/null "localhost:$PORT/" && [ -n "$(docker ps -q -f "name=^$NAME\$")" ] && { label '블로그 서버'; exit; }
  done ) & WAIT=$!
docker run --rm --name "$NAME" -p "127.0.0.1:$PORT:4000" -v "$PWD":/srv/jekyll:ro \
  jekyll/jekyll:pages jekyll serve -H 0.0.0.0 -d /tmp/site &
wait $!
CODE=$?
kill "$WAIT" 2>/dev/null
if [ "$CODE" != 0 ] && [ -n "$DEV_SESSION" ]; then
  label '블로그 서버 (꺼짐)'
  read -rp "서버가 끝났습니다 (코드 $CODE). Enter 를 누르면 창을 닫습니다. " _
fi
exit "$CODE"

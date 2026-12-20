#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
export PORT="${PORT:-3000}"
if command -v node >/dev/null; then
  run=(node serve.cjs)
elif command -v python3 >/dev/null && python3 --version >/dev/null 2>&1; then
  run=(python3 -m http.server "$PORT" --bind 127.0.0.1 --directory site)
else
  echo "Install Node.js LTS from https://nodejs.org and try again."
  read -rp "Press Return to exit." _
  exit 1
fi
url="http://localhost:$PORT/"
echo "Keep this window open during play. Press Control+C to stop."
if /usr/bin/curl -s --max-time 1 -o /dev/null "$url"; then
  echo "Port $PORT is in use. Close the previous server or run PORT=3100 bash Play-Mac.command"
  exit 1
fi
( for i in {1..30}; do
    if /usr/bin/curl -fs "$url" | grep -q '<title>The Last Signal'; then open "$url"; exit; fi
    sleep .2
  done ) &
exec "${run[@]}"

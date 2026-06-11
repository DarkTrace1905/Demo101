#!/usr/bin/env bash
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FILE="$DIR/index.html"
if command -v xdg-open &>/dev/null; then
  xdg-open "$FILE"           # Linux
elif command -v open &>/dev/null; then
  open "$FILE"               # macOS
else
  echo "Open this file in your browser: $FILE"
fi

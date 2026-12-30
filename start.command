#!/bin/sh
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

exec osascript - "$SCRIPT_DIR/start.sh" <<'APPLESCRIPT'
on run argv
  tell application "Terminal"
    do script ("sh " & quoted form of (item 1 of argv))
    activate
  end tell
end run
APPLESCRIPT

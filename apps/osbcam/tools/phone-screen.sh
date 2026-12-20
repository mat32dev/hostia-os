#!/usr/bin/env bash
# See what a broken-screen phone is showing, from the computer.
#
#   ./tools/phone-screen.sh                 # one screenshot, opens it
#   ./tools/phone-screen.sh --watch 5       # refresh every 5s
#   ./tools/phone-screen.sh /tmp/phone.png  # custom path
#
# For real interaction, use scrcpy (mouse + keyboard are injected into the
# phone, so a dead touchscreen does not matter):
#   brew install scrcpy && scrcpy --serial <serial>

set -euo pipefail

ADB="${ADB:-adb}"
# Prefer the standard Android SDK location when adb is not on PATH.
if ! command -v "$ADB" >/dev/null 2>&1; then
  for candidate in \
    "$HOME/Library/Android/sdk/platform-tools/adb" \
    "/usr/local/share/android-sdk/platform-tools/adb" \
    "/opt/android-sdk/platform-tools/adb" \
    "/usr/local/bin/adb" "/opt/homebrew/bin/adb"; do
    if [ -x "$candidate" ]; then ADB="$candidate"; break; fi
  done
fi
SERIAL="${ANDROID_SERIAL:-}"
WATCH=0
OUT=""

while [ $# -gt 0 ]; do
  case "$1" in
    --watch) WATCH="${2:?}"; shift 2 ;;
    --serial) SERIAL="${2:?}"; shift 2 ;;
    -h|--help) echo "usage: $0 [--watch SECONDS] [--serial SERIAL] [path.png]"; exit 0 ;;
    *) OUT="$1"; shift ;;
  esac
done

command -v "$ADB" >/dev/null || { echo "adb not found (brew install --cask android-platform-tools)" >&2; exit 1; }
OUT="${OUT:-/tmp/phone-screen.png}"

grab() {
  if [ -n "$SERIAL" ]; then
    "$ADB" -s "$SERIAL" exec-out screencap -p > "$OUT"
  else
    "$ADB" exec-out screencap -p > "$OUT"
  fi
  printf 'saved %s (%s bytes)\n' "$OUT" "$(wc -c < "$OUT" | tr -d ' ')"
}

if [ "$WATCH" = "0" ]; then
  grab
  command -v open >/dev/null && open "$OUT" || true
  exit 0
fi

echo "refreshing every ${WATCH}s — press Ctrl+C to stop"
while true; do
  grab || echo "capture failed"
  sleep "$WATCH"
done

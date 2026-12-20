#!/usr/bin/env bash
# Best-effort taps for the dialogs that appear the first time Chrome opens the
# node page: Chrome's welcome screens and the camera permission prompt.
#
#   ./tools/allow-camera.sh
#   ./tools/allow-camera.sh --serial SERIAL --timeout 40
#   ./tools/allow-camera.sh --url "http://localhost:8099/node?..." 
#
# It only taps buttons whose text matches a small whitelist (Allow / Permitir /
# While using the app / Accept & continue / Next / No thanks / Got it …), so it
# cannot randomly press things on the phone.  If nothing matches it exits 1 and
# you can finish the job with scrcpy or an OTG mouse.

set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/phone-lib.sh"

SERIAL="${ANDROID_SERIAL:-}"
TIMEOUT=25
URL=""
DRY_RUN="${DRY_RUN:-0}"

PERMISSION_LABELS="allow|permitir|while using|mientras se usa|solo esta vez|only this time"
PERMISSION_EXCLUDE="no permitir|no permitas|bloquear|block|deny|denegar|nunca|not now|ahora no|don't allow"
PERMISSION_PACKAGE="permissioncontroller|com.android.chrome"
WELCOME_LABELS="accept & continue|accept and continue|aceptar y continuar|next|siguiente|no thanks|no, gracias|got it|entendido|not now|ahora no|turn on sync|activar la sincronización"
WELCOME_PACKAGE="com.android.chrome"
SUCCESS_LABELS="camera ready|live|frames|osb cam|hub:"
FAIL_LABELS="blocked|denied|denegado|bloqueado|no camera|sin cámara"

say()  { printf '\033[1;32m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[x]\033[0m %s\n' "$*" >&2; exit "${2:-1}"; }

while [ $# -gt 0 ]; do
  case "$1" in
    --serial) SERIAL="${2:?}"; shift 2 ;;
    --timeout) TIMEOUT="${2:?}"; shift 2 ;;
    --url) URL="${2:?}"; shift 2 ;;
    --dry-run) DRY_RUN=1; shift ;;
    -h|--help) echo "usage: $0 [--serial SERIAL] [--timeout SEC] [--url URL] [--dry-run]"; exit 0 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
done

if [ "$DRY_RUN" = "1" ]; then
  echo "Would tap (in order): $PERMISSION_LABELS"
  echo "                 from: $PERMISSION_PACKAGE"
  echo "                   or: $WELCOME_LABELS"
  echo "                 from: $WELCOME_PACKAGE"
  echo "and detect success via: $SUCCESS_LABELS"
  exit 0
fi

phone_resolve_serial || die "No phone detected (see ./tools/phone-access.sh --status)." 2
phone_require_authorized || exit $?

if [ -n "$URL" ]; then
  say "Opening the node page"
  adb_ shell "am start -a android.intent.action.VIEW -d '$URL' -p com.android.chrome" >/dev/null 2>&1 || \
    warn "could not launch Chrome"
  sleep 3
fi

start="$(date +%s)"
tapped=0
while :; do
  if phone_tap_text "$PERMISSION_LABELS" "$PERMISSION_EXCLUDE" "$PERMISSION_PACKAGE"; then
    tapped=1
    sleep 2
    continue
  fi
  if phone_tap_text "$WELCOME_LABELS" "" "$WELCOME_PACKAGE"; then
    tapped=1
    sleep 2
    continue
  fi

  xml="$(phone_ui_dump)"
  if printf '%s' "$xml" | grep -qiE "$SUCCESS_LABELS"; then
    if [ "$tapped" = "1" ]; then
      say "Dialog handled; the camera page looks alive"
    else
      say "No dialog needed; the camera page looks alive"
    fi
    exit 0
  fi
  if printf '%s' "$xml" | grep -qiE "$FAIL_LABELS"; then
    warn "Chrome reports the camera as blocked/denied."
    warn "Use scrcpy to inspect the page, or re-run after granting the camera."
    exit 1
  fi

  now="$(date +%s)"
  if [ $((now - start)) -ge "$TIMEOUT" ]; then
    if [ "$tapped" = "1" ]; then
      warn "Taps were sent but the page never reported 'live'."
    else
      warn "No Chrome permission/welcome dialog found within ${TIMEOUT}s."
    fi
    warn "Check with: ./tools/phone-screen.sh"
    exit 1
  fi
  sleep 2
done

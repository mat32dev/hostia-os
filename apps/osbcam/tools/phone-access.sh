#!/usr/bin/env bash
# Access a locked Android phone over ADB: unlock it, remove the lock so future
# reboots do not need a touch, apply camera-appliance settings, and reboot.
#
#   ./tools/phone-access.sh --status
#   ./tools/phone-access.sh --pin 1234 --disable-lock
#   ./tools/phone-access.sh --pin 1234 --disable-lock --reboot --camera-only
#
# A secure lock is the enemy of a headless camera: after a reboot Android
# cannot start apps (or unlock storage) until the PIN/pattern is entered.  Run
# this once with the credential to remove the lock, then the phone can boot
# straight into camera duty.

set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/phone-lib.sh"

PIN=""
PASSWORD=""
PATTERN=""
STATUS=0
DISABLE_LOCK=0
CAMERA_ONLY=0
REBOOT=0
DEEP=0
TIMEOUT=180
DRY_RUN="${DRY_RUN:-0}"
SERIAL="${ANDROID_SERIAL:-}"

say()  { printf '\033[1;32m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[x]\033[0m %s\n' "$*" >&2; exit "${2:-1}"; }

usage() {
  cat <<'EOF'
Usage: phone-access.sh [options]

  --status              Show lock/boot/network state and exit
  --pin PIN             Unlock with a numeric PIN (also used to clear the lock)
  --password PASS       Unlock with a password
  --pattern "X,Y X,Y…"  Unlock by drawing a pattern (screen coordinates)
  --disable-lock        Remove the secure lock + disable the keyguard
  --camera-only         Keep awake, minimum brightness, no animations/doze
  --reboot              Reboot and wait until the phone is back, then verify
                        that it boots without a keyguard
  --timeout SEC         Reboot wait limit (default 180)
  --deep                Use uiautomator as an extra lock-screen check
  --serial SERIAL       ADB serial / IP:PORT (default: the only device)
  --dry-run             Print the adb commands without touching the phone
  -h, --help            This help

Credentials are only used in adb commands; nothing is stored.  Prefer running
this yourself instead of sharing your PIN in chat.

Exit codes: 0 ok · 2 no device · 3 unauthorised · 4 multiple devices
            5 unlock failed · 6 still locked after reboot
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --status) STATUS=1; shift ;;
    --pin) PIN="${2:?}"; shift 2 ;;
    --password) PASSWORD="${2:?}"; shift 2 ;;
    --pattern) PATTERN="${2:?}"; shift 2 ;;
    --disable-lock) DISABLE_LOCK=1; shift ;;
    --camera-only) CAMERA_ONLY=1; shift ;;
    --reboot) REBOOT=1; shift ;;
    --deep) DEEP=1; shift ;;
    --timeout) TIMEOUT="${2:?}"; shift 2 ;;
    --serial) SERIAL="${2:?}"; shift 2 ;;
    --dry-run) DRY_RUN=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "unknown option: $1" >&2; usage; exit 2 ;;
  esac
done

CREDENTIAL="$PIN"
[ -n "$PASSWORD" ] && CREDENTIAL="$PASSWORD"

# ------------------------------------------------------------------ dry run
if [ "$DRY_RUN" = "1" ]; then
  SERIAL="${SERIAL:-SERIAL}"
  echo "Planned commands for $SERIAL:"
  phone_run shell input keyevent KEYCODE_WAKEUP
  phone_run shell wm dismiss-keyguard
  if [ -n "$PATTERN" ]; then
    echo "    # draw pattern: $PATTERN"
  elif [ -n "$CREDENTIAL" ]; then
    phone_run shell input text "<credential>"
    phone_run shell input keyevent 66
  fi
  if [ "$DISABLE_LOCK" = "1" ]; then
    echo "    adb -s $SERIAL shell locksettings set-disabled true"
    echo "    adb -s $SERIAL shell settings put secure lockscreen.disabled 1"
    echo "    adb -s $SERIAL shell locksettings clear --old '<credential>'"
  fi
  if [ "$CAMERA_ONLY" = "1" ]; then
    echo "    adb -s $SERIAL shell svc power stayon true"
    echo "    adb -s $SERIAL shell settings put system screen_off_timeout 2147483647"
    echo "    adb -s $SERIAL shell settings put global stay_on_while_plugged_in 7"
    echo "    adb -s $SERIAL shell settings put system screen_brightness 1"
  fi
  if [ "$REBOOT" = "1" ]; then
    phone_run reboot
    echo "    # wait for sys.boot_completed, then verify the keyguard is gone"
  fi
  exit 0
fi

# --------------------------------------------------------------- discovery
resolve_rc=0
phone_resolve_serial || resolve_rc=$?
case "$resolve_rc" in
  0) ;;
  2)
    die "The phone is connected but not authorised. Accept the USB debugging prompt (OTG mouse/scrcpy), then retry." 3
    ;;
  3)
    die "Several phones are attached; choose one with --serial SERIAL." 4
    ;;
  *)
    die "No phone detected. Connect it by USB (USB debugging on) or use 'adb connect IP:PORT', then retry." 2
    ;;
esac
phone_require_authorized || exit $?

if [ "$STATUS" = "1" ]; then
  say "Phone status"
  phone_summary
  if [ "$DEEP" = "1" ]; then
    if phone_locked_ui; then echo "  deep check    : keyguard UI found"; else echo "  deep check    : no keyguard UI"; fi
  fi
  exit 0
fi

# ------------------------------------------------------------------- unlock
say "Waking and checking the keyguard"
phone_wake
sleep 1
if phone_locked; then
  if [ -n "$PATTERN" ]; then
    say "Drawing pattern"
    phone_unlock_pattern "$PATTERN" || true
  elif [ -n "$CREDENTIAL" ]; then
    say "Entering credential"
    if [ -n "$PASSWORD" ]; then
      phone_unlock_password "$PASSWORD" || true
    else
      phone_unlock_pin "$PIN" || true
    fi
  else
    die "The phone is locked and no credential was given. Re-run with --pin, --password or --pattern (or unlock it with scrcpy/OTG)." 5
  fi
  if phone_locked; then
    if phone_locked_ui; then
      die "Unlock failed. Check the PIN/password/pattern, wake the phone, or use scrcpy/OTG mouse. If the phone is encrypted after a reboot, enter the credential once with scrcpy." 5
    else
      warn "Lock detection was ambiguous; the keyguard UI check says unlocked. Continuing."
    fi
  fi
  say "Unlocked"
else
  say "Already unlocked"
fi

# ------------------------------------------------------------- lock removal
if [ "$DISABLE_LOCK" = "1" ]; then
  if [ -z "$CREDENTIAL" ] && [ -n "$PATTERN" ]; then
    warn "Pattern locks: adb cannot clear the credential. Remove it in Settings (scrcpy) "
    warn "or accept that the keyguard stays disabled but the credential remains."
  fi
  say "Removing secure lock and disabling the keyguard"
  if phone_disable_lock "$CREDENTIAL"; then
    say "Keyguard disabled"
  else
    warn "Could not confirm that the keyguard is disabled."
    warn "Some ROMs refuse 'locksettings clear' from adb; remove the PIN/pattern once"
    warn "via Settings (with scrcpy) and re-run with --disable-lock."
  fi
fi

# --------------------------------------------------------------- camera mode
if [ "$CAMERA_ONLY" = "1" ]; then
  say "Applying camera-appliance settings (awake, dim, no animations, Wi-Fi on)"
  phone_camera_tweaks
fi

# ------------------------------------------------------------------- reboot
if [ "$REBOOT" = "1" ]; then
  say "Rebooting and waiting for the phone (up to ${TIMEOUT}s)"
  if ! phone_reboot_wait "$TIMEOUT"; then
    die "The phone did not finish booting in ${TIMEOUT}s. Check the USB cable / adb devices, then retry." 6
  fi
  say "Phone is back up"
  sleep 2
  if phone_locked; then
    warn "The phone is STILL locked after reboot."
    warn "A secure lock survives; camera apps/Chrome cannot start before the first unlock."
    warn "Run once more with --disable-lock (and the correct --pin) or remove the lock"
    warn "manually in Settings > Security > Screen lock > None."
    exit 6
  fi
  say "Boots without a lock screen — ready for headless camera duty"
fi

# ------------------------------------------------------------------ summary
say "Result"
phone_summary
if [ -n "$(phone_wifi_ip)" ]; then
  echo "  camera URL    : http://$(phone_wifi_ip):8080/video   (IP Webcam-style apps)"
fi
echo ""
echo "Next:"
echo "  ./tools/provision-phone.sh --name \"Phone 1\"        # Chrome node over adb reverse"
echo "  or install IP Webcam and press Scan LAN in the dashboard."

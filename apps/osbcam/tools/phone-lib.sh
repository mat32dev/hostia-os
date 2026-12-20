#!/usr/bin/env bash
# Shared ADB helpers for reaching, unlocking and "appliance-ising" phones.
# Source from scripts: . "$(dirname "$0")/phone-lib.sh"
#
# The functions never call die/exit: callers decide what a failure means.

: "${ADB:=adb}"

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

export ADB

# ---------------------------------------------------------------------------
# Device discovery
# ---------------------------------------------------------------------------
phone_devices() {
  "$ADB" devices 2>/dev/null | awk 'NR > 1 && NF >= 2 { print $1, $2 }'
}

# Sets SERIAL to the single attached device.  Returns 0 on success, 1 when no
# device is attached, 2 when several are attached.
phone_resolve_serial() {
  if [ -n "${SERIAL:-}" ]; then
    return 0
  fi
  local list count
  list="$(phone_devices)"
  count="$(printf '%s\n' "$list" | awk '$2 == "device" { n++ } END { print n + 0 }')"
  if [ "$count" -eq 0 ]; then
    local unauthorized
    unauthorized="$(printf '%s\n' "$list" | awk '$2 == "unauthorized" { print $1 }')"
    if [ -n "$unauthorized" ]; then
      printf 'DEVICE_UNAUTHORIZED:%s\n' "$unauthorized" >&2
      return 2
    fi
    return 1
  fi
  if [ "$count" -gt 1 ]; then
    printf '%s\n' "$list" | awk '$2 == "device" { print "  " $1 }' >&2
    return 3
  fi
  SERIAL="$(printf '%s\n' "$list" | awk '$2 == "device" { print $1; exit }')"
  export SERIAL
  return 0
}

phone_state() {
  "$ADB" devices 2>/dev/null | awk -v serial="${SERIAL:-}" '$1 == serial { print $2; exit }'
}

phone_require_authorized() {
  local state
  state="$(phone_state)"
  case "$state" in
    device) return 0 ;;
    unauthorized)
      printf 'The phone is visible to adb but not authorised for this computer.\n' >&2
      printf 'Accept the "Allow USB debugging" dialog on the phone (OTG mouse or scrcpy works\n' >&2
      printf 'when the screen/touch is dead). Then re-run this command.\n' >&2
      return 3
      ;;
    offline)
      "$ADB" reconnect >/dev/null 2>&1 || true
      sleep 1
      [ "$(phone_state)" = "device" ] && return 0
      printf 'The phone is offline. Reconnect the USB cable or run: adb reconnect\n' >&2
      return 4
      ;;
    *)
      printf 'No authorised device (adb state: %s).\n' "${state:-absent}" >&2
      return 4
      ;;
  esac
}

adb_() { "$ADB" -s "$SERIAL" "$@"; }

# Mutating helper: prints the command when DRY_RUN=1 instead of executing it.
phone_run() {
  if [ "${DRY_RUN:-0}" = "1" ]; then
    printf '    adb -s %s %s\n' "${SERIAL:-SERIAL}" "$*"
  else
    adb_ "$@"
  fi
}

# ---------------------------------------------------------------------------
# Read-only queries
# ---------------------------------------------------------------------------
phone_boot_completed() {
  [ "$(adb_ shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = "1" ]
}

phone_model() {
  local model
  model="$(adb_ shell getprop ro.product.model 2>/dev/null | tr -d '\r')"
  printf '%s' "${model:-unknown}"
}

phone_android_version() {
  adb_ shell getprop ro.build.version.release 2>/dev/null | tr -d '\r'
}

phone_sdk() {
  adb_ shell getprop ro.build.version.sdk 2>/dev/null | tr -d '\r'
}

phone_battery() {
  adb_ shell dumpsys battery 2>/dev/null | awk -F': ' '/level:/{print $2; exit}' | tr -d '\r'
}

phone_screen_size() {
  local size
  size="$(adb_ shell wm size 2>/dev/null | awk -F': ' '/Physical size|Override size/{print $2; exit}' | tr -d '\r')"
  printf '%s' "${size:-1080x2400}"
}

phone_wifi_ip() {
  local ip
  ip="$(adb_ shell ip -f inet addr show wlan0 2>/dev/null | awk '/inet /{sub(/\/.*/,"",$2); print $2; exit}')"
  printf '%s' "${ip:-}"
}

phone_is_locked_settings() {
  adb_ shell locksettings get-disabled 2>/dev/null | tr -d '\r'
}

# Returns 0 when the keyguard is showing, 1 when it is not.
phone_locked() {
  local policy window focus
  policy="$(adb_ shell dumpsys window policy 2>/dev/null || true)"
  if printf '%s' "$policy" | grep -qiE 'mShowingLockscreen=true|isStatusBarKeyguard=true|mKeyguardShowing=true'; then
    return 0
  fi
  window="$(adb_ shell dumpsys window 2>/dev/null || true)"
  if printf '%s' "$window" | grep -qiE 'mDreamingLockscreen=true|mShowingLockscreen=true'; then
    return 0
  fi
  focus="$(printf '%s' "$window" | grep -m1 'mCurrentFocus=' || true)"
  case "$focus" in
    *NotificationShade*|*Keyguard*|*StatusBar*) return 0 ;;
  esac
  return 1
}

# Slower but more accurate on unusual ROMs.
phone_locked_ui() {
  adb_ shell uiautomator dump /sdcard/osb-ui.xml >/dev/null 2>&1 || true
  local xml
  xml="$(adb_ shell cat /sdcard/osb-ui.xml 2>/dev/null || true)"
  printf '%s' "$xml" | grep -qiE 'keyguard|lock_screen|bouncer|pin_entry|password_entry|pattern_view'
}

# ---------------------------------------------------------------------------
# Unlocking
# ---------------------------------------------------------------------------
phone_wake() {
  phone_run shell input keyevent KEYCODE_WAKEUP >/dev/null 2>&1 || true
  phone_run shell wm dismiss-keyguard >/dev/null 2>&1 || true
}

# Type text into the focused field.  `input text` uses %s for spaces and does
# not accept single quotes directly.
phone_type_text() {
  local text="$1"
  text="${text//\'/\\\'}"
  text="${text// /%s}"
  phone_run shell input text "$text"
}

_phone_swipe_up() {
  local size w h x
  size="$(phone_screen_size)"
  w="${size%x*}"
  h="${size#*x}"
  case "$w$h" in (*[!0-9]*) w=1080; h=2400 ;; esac
  x=$((w / 2))
  phone_run shell input swipe "$x" $((h * 3 / 4)) "$x" $((h / 3)) 200 >/dev/null 2>&1 || true
}

# PIN-only unlock (digits).  Returns 0 when the keyguard is gone.
phone_unlock_pin() {
  local pin="$1"
  phone_wake
  sleep 1
  phone_run shell input keyevent 82 >/dev/null 2>&1 || true
  _phone_swipe_up
  sleep 1
  if ! phone_locked; then return 0; fi
  phone_type_text "$pin"
  phone_run shell input keyevent 66
  sleep 2
  if phone_locked; then
    # The bouncer may have needed a second attempt after the swipe.
    phone_type_text "$pin"
    phone_run shell input keyevent 66
    sleep 2
  fi
  ! phone_locked
}

# Password unlock (letters/digits/punctuation).  Quote-heavy passwords are
# better entered with scrcpy.
phone_unlock_password() {
  local password="$1"
  phone_wake
  sleep 1
  _phone_swipe_up
  sleep 1
  if ! phone_locked; then return 0; fi
  phone_type_text "$password"
  phone_run shell input keyevent 66
  sleep 2
  if phone_locked; then
    phone_type_text "$password"
    phone_run shell input keyevent 66
    sleep 2
  fi
  ! phone_locked
}

# Pattern unlock with explicit coordinates: --pattern "300,900 540,900 780,1200"
phone_unlock_pattern() {
  local points="$1" point x y prev_x="" prev_y=""
  phone_wake
  sleep 1
  phone_run shell input keyevent 82 >/dev/null 2>&1 || true
  for point in $points; do
    x="${point%,*}"
    y="${point#*,}"
    if [ -n "$prev_x" ]; then
      phone_run shell input swipe "$prev_x" "$prev_y" "$x" "$y" 80
    fi
    prev_x="$x"
    prev_y="$y"
  done
  sleep 2
  ! phone_locked
}

# Remove the secure lock and disable the keyguard.  Returns 0 on success.
phone_disable_lock() {
  local pin="$1" disabled=""
  phone_wake
  phone_run shell locksettings set-disabled true >/dev/null 2>&1 || true
  phone_run shell settings put secure lockscreen.disabled 1 >/dev/null 2>&1 || true
  phone_run shell cmd lock_settings set-disabled true >/dev/null 2>&1 || true
  if [ -n "$pin" ]; then
    phone_run shell "locksettings clear --old '$pin'" >/dev/null 2>&1 || true
    phone_run shell "locksettings clear --old '$pin' --user 0" >/dev/null 2>&1 || true
    phone_run shell "cmd lock_settings clear --old '$pin'" >/dev/null 2>&1 || true
  fi
  sleep 1
  disabled="$(adb_ shell locksettings get-disabled 2>/dev/null | tr -d '\r')"
  printf '    lockscreen disabled: %s\n' "${disabled:-unknown}"
  case "$disabled" in
    true|1) return 0 ;;
    *) return 1 ;;
  esac
}

# ---------------------------------------------------------------------------
# Camera-appliance settings
# ---------------------------------------------------------------------------
phone_camera_tweaks() {
  phone_run shell svc power stayon true >/dev/null 2>&1 || true
  phone_run shell settings put system screen_off_timeout 2147483647 >/dev/null 2>&1 || true
  phone_run shell settings put global stay_on_while_plugged_in 7 >/dev/null 2>&1 || true
  phone_run shell settings put system screen_brightness 1 >/dev/null 2>&1 || true
  phone_run shell settings put system accelerometer_rotation 0 >/dev/null 2>&1 || true
  phone_run shell settings put global window_animation_scale 0 >/dev/null 2>&1 || true
  phone_run shell settings put global transition_animation_scale 0 >/dev/null 2>&1 || true
  phone_run shell settings put global animator_duration_scale 0 >/dev/null 2>&1 || true
  phone_run shell settings put global heads_up_notifications_enabled 0 >/dev/null 2>&1 || true
  phone_run shell dumpsys deviceidle whitelist +com.android.chrome >/dev/null 2>&1 || true
  phone_run shell svc wifi enable >/dev/null 2>&1 || true
}

# ---------------------------------------------------------------------------
# Reboot
# ---------------------------------------------------------------------------
# Reboot and wait for boot_completed.  Returns 0 when the phone is back up.
phone_reboot_wait() {
  local timeout="${1:-180}" start now state
  phone_run reboot
  if [ "${DRY_RUN:-0}" = "1" ]; then return 0; fi
  sleep 8
  start="$(date +%s)"
  while :; do
    state="$(phone_state)"
    if [ "$state" = "device" ] && phone_boot_completed; then
      sleep 5
      phone_wake
      return 0
    fi
    now="$(date +%s)"
    if [ $((now - start)) -ge "$timeout" ]; then
      return 1
    fi
    sleep 3
  done
}

# ---------------------------------------------------------------------------
# Summary
# ---------------------------------------------------------------------------
phone_summary() {
  local lock="unknown" boot="no" disabled
  phone_boot_completed && boot="yes"
  if phone_locked; then lock="locked"; else lock="unlocked"; fi
  disabled="$(phone_is_locked_settings)"
  cat <<EOF
  serial        : ${SERIAL}
  state         : $(phone_state)
  model         : $(phone_model)
  Android       : $(phone_android_version) (SDK $(phone_sdk))
  boot completed: $boot
  keyguard      : $lock
  lock disabled : ${disabled:-unknown}
  Wi-Fi IP      : $(phone_wifi_ip)
  battery       : $(phone_battery)% 
  screen        : $(phone_screen_size)
EOF
}

# ---------------------------------------------------------------------------
# UI automation (best effort, used for Chrome permission dialogs)
# ---------------------------------------------------------------------------
phone_ui_dump() {
  adb_ shell uiautomator dump /sdcard/osb-ui.xml >/dev/null 2>&1 || true
  adb_ shell cat /sdcard/osb-ui.xml 2>/dev/null || true
}

# Find a node whose text/content-desc contains one of the |-separated labels.
# ``exclude`` skips labels containing negative words (e.g. "No permitir").
# ``packages`` limits matches to nodes from those packages.
# Prints "x y" (tap point) or nothing.
phone_find_text() {
  local labels="$1" exclude="${2:-}" packages="${3:-}"
  phone_ui_dump | python3 -c '
import re, sys
xml = sys.stdin.read()
labels = [x.strip().lower() for x in sys.argv[1].split("|") if x.strip()]
excludes = [x.strip().lower() for x in sys.argv[2].split("|") if x.strip()]
pkgs = [x.strip().lower() for x in sys.argv[3].split("|") if x.strip()]
for m in re.finditer(r"<node[^>]*>", xml):
    node = m.group(0)
    text = re.search(r"text=\"([^\"]*)\"", node)
    desc = re.search(r"content-desc=\"([^\"]*)\"", node)
    pkg = re.search(r"package=\"([^\"]*)\"", node)
    label = " ".join(filter(None, [text.group(1) if text else "", desc.group(1) if desc else ""])).strip().lower()
    if not label:
        continue
    if any(x in label for x in excludes):
        continue
    if pkgs and not any(p in (pkg.group(1).lower() if pkg else "") for p in pkgs):
        continue
    bounds = re.search(r"bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"", node)
    if bounds and any(l in label for l in labels):
        x1, y1, x2, y2 = map(int, bounds.groups())
        print((x1 + x2) // 2, (y1 + y2) // 2)
        break
' "$labels" "$exclude" "$packages"
}

phone_tap_text() {
  local labels="$1" exclude="${2:-}" packages="${3:-}" coords
  coords="$(phone_find_text "$labels" "$exclude" "$packages")"
  [ -n "$coords" ] || return 1
  # shellcheck disable=SC2086
  phone_run shell input tap $coords >/dev/null 2>&1 || true
  printf '    tapped "%s" at %s\n' "$labels" "$coords" >&2
  return 0
}

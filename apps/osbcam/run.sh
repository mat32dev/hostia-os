#!/usr/bin/env bash
# Start the OSB Cam hub.
set -euo pipefail
cd "$(dirname "$0")"
exec python3 -m osbcam.hub "$@"

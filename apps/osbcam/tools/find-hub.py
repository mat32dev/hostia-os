#!/usr/bin/env python3
"""Find OSB Cam hubs on the local network via their UDP beacon."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from osbcam.discovery import DISCOVERY_PORT, listen  # noqa: E402


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Find OSB Cam hubs on the LAN")
    parser.add_argument("--timeout", type=float, default=5.0, help="seconds to listen (default 5)")
    parser.add_argument("--json", action="store_true", help="machine-readable output")
    args = parser.parse_args(argv)

    print(f"Listening for OSB Cam hubs on udp/{DISCOVERY_PORT} for {args.timeout:g}s ...", file=sys.stderr)
    hubs = listen(timeout=args.timeout)
    if args.json:
        print(json.dumps(hubs, indent=2))
        return 0 if hubs else 1
    if not hubs:
        print("No hubs found. Is the hub running and on the same network?", file=sys.stderr)
        return 1
    print("")
    for hub in hubs:
        print(f"  {hub.get('name', 'hub')}  ({hub.get('from', '?')})")
        for url in hub.get("urls") or [hub.get("url", "")]:
            if url:
                print(f"    {url}/")
        print("")
    return 0


if __name__ == "__main__":
    sys.exit(main())

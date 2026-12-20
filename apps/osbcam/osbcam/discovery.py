"""Zero-config discovery: the hub broadcasts itself on the LAN over UDP.

Phones can't listen for UDP from a web page, so the beacon is mainly for the
command-line helper (``tools/find-hub.py``) and for other hub instances.  The
phone side of "same network" is handled by the provisioning script, which knows
the hub's LAN address, plus the MJPEG LAN scan for app-based cameras.
"""

from __future__ import annotations

import json
import socket
import threading
import time

DISCOVERY_PORT = 8098
MAGIC = "osbcam"
MULTICAST = ("239.255.77.77", DISCOVERY_PORT)


class Beacon(threading.Thread):
    """Announce this hub's URL every few seconds on UDP/8098."""

    def __init__(self, name: str, port: int, interval: float = 3.0, ips: list[str] | None = None):
        super().__init__(name="osbcam-beacon", daemon=True)
        self.name = name
        self.port = port
        self.interval = interval
        self.ips = ips or []
        self._stop = threading.Event()
        self.sent = 0

    def stop(self) -> None:
        self._stop.set()

    def payload(self) -> dict:
        urls = [f"http://{ip}:{self.port}" for ip in self.ips] or [
            f"http://127.0.0.1:{self.port}"
        ]
        return {
            "app": MAGIC,
            "version": 1,
            "name": self.name,
            "port": self.port,
            "ips": self.ips,
            "url": urls[0],
            "urls": urls,
            "ts": int(time.time()),
        }

    def targets(self) -> list[tuple[str, int]]:
        """Where to announce.

        ``255.255.255.255`` has no route on some networks, so the subnet
        broadcast (assuming a /24) and loopback are used as well.  Multi-cast is
        best effort.  Sending to loopback makes hub discovery work on a single
        machine (handy for testing without a phone).
        """
        targets = {
            ("255.255.255.255", DISCOVERY_PORT),
            ("127.0.0.1", DISCOVERY_PORT),
            MULTICAST,
        }
        for ip in self.ips or [local_ip()]:
            parts = ip.split(".")
            if len(parts) == 4 and parts[0] not in ("127", "0"):
                targets.add((".".join(parts[:3]) + ".255", DISCOVERY_PORT))
        return sorted(targets)

    def run(self) -> None:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_BROADCAST, 1)
        sock.settimeout(1.0)
        data = json.dumps(self.payload()).encode("utf-8")
        while not self._stop.is_set():
            for target in self.targets():
                try:
                    sock.sendto(data, target)
                    self.sent += 1
                except OSError:
                    pass
            self._stop.wait(self.interval)
        sock.close()


def listen(timeout: float = 4.0, on_hub=None) -> list[dict]:
    """Collect hub beacons for ``timeout`` seconds (used by tools/find-hub.py)."""
    hubs: dict[str, dict] = {}
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    try:
        sock.bind(("", DISCOVERY_PORT))
    except OSError:
        sock.close()
        return []
    sock.settimeout(0.5)
    try:
        try:
            mreq = socket.inet_aton(MULTICAST[0]) + socket.inet_aton("0.0.0.0")
            sock.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP, mreq)
        except OSError:
            pass
        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                data, addr = sock.recvfrom(8192)
            except socket.timeout:
                continue
            except OSError:
                break
            try:
                payload = json.loads(data.decode("utf-8"))
            except ValueError:
                continue
            if payload.get("app") != MAGIC:
                continue
            payload["from"] = addr[0]
            key = payload.get("url") or payload.get("from", "")
            if key not in hubs:
                hubs[key] = payload
                if on_hub:
                    on_hub(payload)
    finally:
        sock.close()
    return list(hubs.values())

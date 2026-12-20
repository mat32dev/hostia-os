#!/usr/bin/env python3
"""Find IP cameras (ONVIF / RTSP / MJPEG) on a local network.

    python3 tools/find-cameras.py --subnet 192.168.0.0/24
    python3 tools/find-cameras.py --subnet 192.168.1.0/24 --json
    python3 tools/find-cameras.py --subnet 192.168.1.0/24 --no-onvif

Prints open camera-ish ports with the RTSP/HTTP banner and a suggested RTSP URL
for the common brands. Add the working URL in the OSB Cam dashboard under
"Add camera" (type RTSP). Credentials are never stored by this tool.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import socket
import sys
import time
import uuid
from concurrent.futures import ThreadPoolExecutor

DEFAULT_PORTS = (
    554, 8554,  # RTSP
    80, 81, 8000, 8080, 8081, 8082, 8888, 5000, 9000, 2020,  # HTTP/ONVIF/MJPEG
    37777, 34567,  # Dahua / generic DVR
)
PORT_KIND = {
    554: "rtsp", 8554: "rtsp",
    80: "http", 81: "http", 8000: "http", 8080: "http", 8081: "http",
    8082: "http", 8888: "http", 5000: "http", 9000: "http", 2020: "http",
    37777: "dvr", 34567: "dvr",
}
BRANDS = [
    ("Hikvision", ("hikvision", "dvrdvs", "webs")),
    ("Dahua", ("dahua", "dh-", "webs")),
    ("Axis", ("axis",)),
    ("Reolink", ("reolink",)),
    ("TP-Link/Tapo", ("tp-link", "tapo")),
    ("Uniview", ("uniview", "unv")),
    ("Amcrest", ("amcrest",)),
    ("Foscam", ("foscam",)),
    ("Wyze", ("wyze",)),
    ("Imou", ("imou",)),
    ("360Eye", ("360eye", "360 eye", "360eyes", "360eyes pro")),
    ("Xiaomi", ("xiaomi", "mi camera")),
    ("Bosch", ("bosch",)),
    ("Panasonic", ("panasonic",)),
    ("Sony", ("sony",)),
    ("Samsung/Hanwha", ("hanwha", "samsung")),
]
RTSP_TEMPLATES = {
    "Hikvision": "rtsp://USER:PASS@{host}:554/Streaming/Channels/101",
    "Dahua": "rtsp://USER:PASS@{host}:554/cam/realmonitor?channel=1&subtype=0",
    "Axis": "rtsp://USER:PASS@{host}/axis-media/media.amp",
    "Reolink": "rtsp://USER:PASS@{host}:554/h264Preview_01_main",
    "TP-Link/Tapo": "rtsp://USER:PASS@{host}:554/stream1",
    "Uniview": "rtsp://USER:PASS@{host}:554/media/video1",
    "Amcrest": "rtsp://USER:PASS@{host}:554/cam/realmonitor?channel=1&subtype=0",
    "Foscam": "rtsp://USER:PASS@{host}:554/videoMain",
    "Imou": "rtsp://USER:PASS@{host}:554/cam/realmonitor?channel=1&subtype=0",
    "360Eye": "rtsp://USER:PASS@{host}:554/LowResolutionVideo",
}


def tcp_open(host: str, port: int, timeout: float) -> bool:
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(timeout)
    try:
        return sock.connect_ex((host, port)) == 0
    except OSError:
        return False
    finally:
        sock.close()


def http_probe(host: str, port: int, timeout: float) -> dict:
    info = {"host": host, "port": port, "kind": PORT_KIND.get(port, "http")}
    try:
        sock = socket.create_connection((host, port), timeout=timeout)
        sock.settimeout(timeout)
        sock.sendall(
            f"GET / HTTP/1.0\r\nHost: {host}\r\nUser-Agent: osbcam-find/1.0\r\n\r\n".encode()
        )
        data = b""
        while len(data) < 8192:
            chunk = sock.recv(4096)
            if not chunk:
                break
            data += chunk
        sock.close()
        text = data.decode("utf-8", "replace")
        server = re.search(r"(?im)^Server:\s*(.+)$", text)
        title = re.search(r"(?is)<title>(.*?)</title>", text)
        realm = re.search(r"(?im)^WWW-Authenticate:\s*(.+)$", text)
        info.update({
            "server": server.group(1).strip() if server else "",
            "title": title.group(1).strip()[:70] if title else "",
            "auth": realm.group(1).strip()[:60] if realm else "",
            "onvif": "onvif" in text.lower(),
            "status": text.split("\r\n", 1)[0][:60] if text else "",
        })
    except Exception as exc:  # noqa: BLE001
        info["error"] = type(exc).__name__
    return info


def rtsp_probe(host: str, port: int, timeout: float) -> dict:
    info = {"host": host, "port": port, "kind": "rtsp"}
    try:
        sock = socket.create_connection((host, port), timeout=timeout)
        sock.settimeout(timeout)
        sock.sendall(
            f"OPTIONS rtsp://{host}/ RTSP/1.0\r\nCSeq: 1\r\n"
            "User-Agent: osbcam-find/1.0\r\n\r\n".encode()
        )
        data = sock.recv(4096)
        sock.close()
        text = data.decode("utf-8", "replace")
        server = re.search(r"(?im)^Server:\s*(.+)$", text)
        public = re.search(r"(?im)^Public:\s*(.+)$", text)
        auth = re.search(r"(?im)^WWW-Authenticate:\s*(.+)$", text)
        info.update({
            "server": server.group(1).strip() if server else "",
            "public": public.group(1).strip()[:90] if public else "",
            "auth": auth.group(1).strip()[:80] if auth else "",
            "status": text.split("\r\n", 1)[0][:60] if text else "",
        })
    except Exception as exc:  # noqa: BLE001
        info["error"] = type(exc).__name__
    return info


def detect_brand(*texts: str) -> str:
    blob = " ".join(t for t in texts if t).lower()
    for brand, needles in BRANDS:
        if any(needle in blob for needle in needles):
            return brand
    return ""


def ws_discovery(timeout: float = 4.0) -> list[dict]:
    """ONVIF WS-Discovery probe (multicast 239.255.255.250:3702)."""
    probe = f'''<?xml version="1.0" encoding="UTF-8"?>
<e:Envelope xmlns:e="http://www.w3.org/2003/05/soap-envelope"
 xmlns:w="http://schemas.xmlsoap.org/ws/2004/08/addressing"
 xmlns:d="http://schemas.xmlsoap.org/ws/2005/04/discovery"
 xmlns:dn="http://www.onvif.org/ver10/network/wsdl">
 <e:Header><w:MessageID>uuid:{uuid.uuid4()}</w:MessageID>
 <w:To>urn:schemas-xmlsoap-org:ws:2005:04:discovery</w:To>
 <w:Action>http://schemas.xmlsoap.org/ws/2005/04/discovery/Probe</w:Action></e:Header>
 <e:Body><d:Probe><d:Types>dn:NetworkVideoTransmitter</d:Types></d:Probe></e:Body>
</e:Envelope>'''.encode()
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
    sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_TTL, 2)
    sock.settimeout(0.5)
    results: dict[tuple[str, str], dict] = {}
    try:
        sock.bind(("", 0))
        sock.sendto(probe, ("239.255.255.250", 3702))
        end = time.time() + timeout
        while time.time() < end:
            try:
                data, addr = sock.recvfrom(65535)
            except socket.timeout:
                continue
            text = data.decode("utf-8", "replace")
            xaddr = re.search(r"<[^>]*XAddrs[^>]*>([^<]+)", text)
            scopes = re.search(r"<[^>]*Scopes[^>]*>([^<]+)", text)
            key = (addr[0], xaddr.group(1).strip() if xaddr else "")
            if key in results:
                continue
            results[key] = {
                "host": addr[0],
                "xaddrs": key[1],
                "scopes": scopes.group(1).strip() if scopes else "",
            }
    except OSError as exc:
        print(f"WS-Discovery unavailable on this network: {exc}", file=sys.stderr)
    finally:
        sock.close()
    return list(results.values())


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Find IP cameras on a local network")
    parser.add_argument("--subnet", action="append", default=[],
                        help="subnet, e.g. 192.168.0.0/24 (repeatable; default: this host's /24)")
    parser.add_argument("--ports", default=",".join(str(p) for p in DEFAULT_PORTS))
    parser.add_argument("--timeout", type=float, default=0.35)
    parser.add_argument("--workers", type=int, default=160)
    parser.add_argument("--no-onvif", action="store_true", help="skip WS-Discovery")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    if not args.subnet:
        from osbcam.mjpeg import local_ip

        me = local_ip()
        args.subnet = [me.rsplit(".", 1)[0] + ".0/24"]
    ports = [int(p) for p in args.ports.split(",") if p.strip()]

    hosts: list[str] = []
    for subnet in args.subnet:
        try:
            net = ipaddress.ip_network(subnet, strict=False)
        except ValueError:
            print(f"invalid subnet: {subnet}", file=sys.stderr)
            return 2
        hosts.extend(str(ip) for ip in net.hosts())
    hosts = list(dict.fromkeys(hosts))

    print(f"scanning {len(hosts)} hosts × {len(ports)} ports …", file=sys.stderr)
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        open_ports = [
            item for item in pool.map(
                lambda hp: (hp[0], hp[1]) if tcp_open(hp[0], hp[1], args.timeout) else None,
                [(host, port) for host in hosts for port in ports],
            )
            if item
        ]

    results = []
    with ThreadPoolExecutor(max_workers=24) as pool:
        jobs = []
        for host, port in open_ports:
            if PORT_KIND.get(port) == "rtsp":
                jobs.append(pool.submit(rtsp_probe, host, port, max(1.0, args.timeout * 3)))
            else:
                jobs.append(pool.submit(http_probe, host, port, max(1.0, args.timeout * 3)))
        for job in jobs:
            results.append(job.result())

    for item in results:
        item["brand"] = detect_brand(
            item.get("server", ""), item.get("title", ""), item.get("status", ""), item.get("public", "")
        )
        template = RTSP_TEMPLATES.get(item["brand"])
        item["rtsp_hint"] = template.format(host=item["host"]) if template else ""

    onvif = [] if args.no_onvif else ws_discovery()

    payload = {
        "subnets": args.subnet,
        "open_services": sorted(results, key=lambda r: (r["host"], r["port"])),
        "onvif": onvif,
    }
    if args.json:
        print(json.dumps(payload, indent=2))
        return 0 if results or onvif else 1

    if not results and not onvif:
        print("No camera-like services found.")
        print("Check that the cameras/NVR are on this subnet and that RTSP/ONVIF is enabled.")
        return 1

    print(f"\n{'HOST':<16}{'PORT':<7}{'BRAND':<14}SERVICE / BANNER")
    print("-" * 90)
    for item in payload["open_services"]:
        banner = item.get("server") or item.get("title") or item.get("status") or item.get("error", "")
        print(f"{item['host']:<16}{item['port']:<7}{item['brand'] or '-':<14}{banner[:60]}")
        if item.get("rtsp_hint"):
            print(f"{'':<23}RTSP: {item['rtsp_hint']}")
        if item.get("auth"):
            print(f"{'':<23}auth: {item['auth'][:70]}")
    if onvif:
        print("\nONVIF devices (WS-Discovery):")
        for item in onvif:
            print(f"  {item['host']}  {item['xaddrs']}")
            if item["scopes"]:
                print(f"    scopes: {item['scopes'][:120]}")
    print("\nAdd a working URL in the dashboard → Add camera (type RTSP), or in the")
    print("OSB Cam API: POST /api/cams {\"name\":\"...\",\"url\":\"rtsp://...\"}")
    return 0


if __name__ == "__main__":
    sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parents[1]))
    sys.exit(main())

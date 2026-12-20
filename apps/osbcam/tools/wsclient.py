"""Minimal masked-frame WebSocket client used by the test tools and fake node.

Not a general-purpose library: just enough RFC 6455 to talk to the OSB Cam hub
and to Chrome's DevTools protocol.
"""

from __future__ import annotations

import base64
import json
import os
import queue
import socket
import ssl
import struct
import threading
from urllib.parse import urlsplit

from osbcam.ws import _unmask


class _Reader:
    def __init__(self, sock, initial: bytes = b""):
        self.sock = sock
        self.buf = bytearray(initial)

    def read_exact(self, size: int) -> bytes:
        while len(self.buf) < size:
            chunk = self.sock.recv(65536)
            if not chunk:
                raise ConnectionError("connection closed")
            self.buf += chunk
        out = bytes(self.buf[:size])
        del self.buf[:size]
        return out


class WSClient:
    """Client-side WebSocket connection (text + binary, masking, ping/pong)."""

    def __init__(self, url: str, timeout: float = 10.0):
        parts = urlsplit(url)
        self.secure = parts.scheme == "wss"
        self.host = parts.hostname or "127.0.0.1"
        self.port = parts.port or (443 if self.secure else 80)
        self.path = parts.path + (("?" + parts.query) if parts.query else "")
        self.timeout = timeout
        self.sock: socket.socket | None = None
        self.reader: _Reader | None = None
        self.closed = False
        self.inbox: queue.Queue = queue.Queue()
        self.send_lock = threading.Lock()

    def connect(self) -> None:
        sock = socket.create_connection((self.host, self.port), timeout=self.timeout)
        if self.secure:
            context = ssl.create_default_context()
            sock = context.wrap_socket(sock, server_hostname=self.host)
        sock.settimeout(self.timeout)
        key = base64.b64encode(os.urandom(16)).decode("ascii")
        request = (
            f"GET {self.path} HTTP/1.1\r\n"
            f"Host: {self.host}:{self.port}\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            "Sec-WebSocket-Version: 13\r\n"
            "User-Agent: osbcam-wsclient/1.0\r\n\r\n"
        )
        sock.sendall(request.encode("ascii"))
        head = b""
        while b"\r\n\r\n" not in head:
            chunk = sock.recv(4096)
            if not chunk:
                raise ConnectionError("closed during handshake")
            head += chunk
        header, _, rest = head.partition(b"\r\n\r\n")
        status = header.split(b"\r\n")[0].decode("latin-1", "replace")
        if " 101 " not in status:
            raise ConnectionError(f"websocket handshake failed: {status}")
        sock.settimeout(None)
        self.sock = sock
        self.reader = _Reader(sock, rest)

    # -- reading -----------------------------------------------------------
    def start_reader(self) -> None:
        threading.Thread(target=self._read_loop, daemon=True).start()

    def _read_loop(self) -> None:
        try:
            while not self.closed:
                opcode, payload = self._recv_frame()
                if opcode in (0x1, 0x2):
                    self.inbox.put((opcode, payload))
                elif opcode == 0x8:
                    break
        except (OSError, ConnectionError):
            pass
        finally:
            self.closed = True

    def _recv_frame(self) -> tuple[int, bytes]:
        assert self.reader is not None
        b1, b2 = self.reader.read_exact(2)
        opcode = b1 & 0x0F
        masked = bool(b2 & 0x80)
        length = b2 & 0x7F
        if length == 126:
            length = struct.unpack("!H", self.reader.read_exact(2))[0]
        elif length == 127:
            length = struct.unpack("!Q", self.reader.read_exact(8))[0]
        mask = self.reader.read_exact(4) if masked else None
        payload = self.reader.read_exact(length) if length else b""
        if mask:
            payload = _unmask(payload, mask)
        return opcode, payload

    # -- writing -----------------------------------------------------------
    def _send_frame(self, opcode: int, payload: bytes) -> None:
        if self.closed or self.sock is None:
            raise ConnectionError("closed")
        header = bytearray([0x80 | opcode])
        size = len(payload)
        if size < 126:
            header.append(0x80 | size)
        elif size < 65536:
            header.append(0x80 | 126)
            header += struct.pack("!H", size)
        else:
            header.append(0x80 | 127)
            header += struct.pack("!Q", size)
        mask = os.urandom(4)
        with self.send_lock:
            self.sock.sendall(bytes(header) + mask + _unmask(payload, mask))

    def send_json(self, payload: dict) -> None:
        self._send_frame(0x1, json.dumps(payload).encode("utf-8"))

    def send_jpeg(self, frame: bytes) -> None:
        self._send_frame(0x2, frame)

    def wait_for(self, predicate, timeout: float = 10.0):
        """Wait for an inbox message matching ``predicate(opcode, payload)``."""
        import time

        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                item = self.inbox.get(timeout=max(0.05, deadline - time.time()))
            except queue.Empty:
                break
            if predicate(*item):
                return item
        return None

    def close(self) -> None:
        self.closed = True
        if self.sock is not None:
            try:
                self.sock.close()
            except OSError:
                pass

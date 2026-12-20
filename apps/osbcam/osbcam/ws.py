"""Tiny RFC 6455 WebSocket implementation (server side only, stdlib only).

The hub needs one small thing from WebSockets: accept a connection from a phone
browser and receive JPEG frames as fast as possible.  Pulling in a dependency
would make "just run it" harder, so this module implements exactly the subset we
need -- no extensions, no compression, no client mode.
"""

from __future__ import annotations

import base64
import hashlib
import struct
import threading

_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

OP_CONT = 0x0
OP_TEXT = 0x1
OP_BINARY = 0x2
OP_CLOSE = 0x8
OP_PING = 0x9
OP_PONG = 0xA


class ProtocolError(Exception):
    """Raised when the peer sends something that is not valid RFC 6455."""


def accept_token(key: str) -> str:
    return base64.b64encode(
        hashlib.sha1((key + _GUID).encode("ascii")).digest()
    ).decode("ascii")


def _unmask(data: bytes, mask: bytes) -> bytes:
    if not data:
        return data
    # Fast path: XOR against the 4-byte mask repeated.  ``int.to_bytes`` +
    # int XOR is dramatically faster than a Python byte loop.
    n = len(data)
    full = (n // 4) * 4
    if full:
        key = int.from_bytes(mask * (full // 4), "big")
        head = (int.from_bytes(data[:full], "big") ^ key).to_bytes(full, "big")
    else:
        head = b""
    tail = bytes(b ^ mask[i % 4] for i, b in enumerate(data[full:]))
    return head + tail


class WebSocket:
    """Server-side WebSocket connection bound to a request handler's streams."""

    def __init__(self, rfile, wfile, max_payload: int = 24 * 1024 * 1024):
        self.rfile = rfile
        self.wfile = wfile
        self.max_payload = max_payload
        self.closed = False
        self._send_lock = threading.Lock()

    # -- handshake ---------------------------------------------------------
    def handshake(self, headers) -> bool:
        key = headers.get("Sec-WebSocket-Key")
        upgrade = (headers.get("Upgrade") or "").strip().lower()
        if not key or upgrade != "websocket":
            return False
        response = (
            "HTTP/1.1 101 Switching Protocols\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            "Sec-WebSocket-Accept: " + accept_token(key) + "\r\n"
            "\r\n"
        )
        self.wfile.write(response.encode("ascii"))
        self.wfile.flush()
        return True

    # -- receiving ---------------------------------------------------------
    def _read_exact(self, n: int) -> bytes:
        chunks = []
        remaining = n
        while remaining > 0:
            chunk = self.rfile.read(remaining)
            if not chunk:
                raise ProtocolError("connection closed mid-frame")
            chunks.append(chunk)
            remaining -= len(chunk)
        return b"".join(chunks)

    def recv(self):
        """Return ``(opcode, payload)`` for data frames, or ``None`` on close.

        Control frames are handled internally (pings are answered).
        """
        fragments: list[bytes] = []
        fragment_opcode = None
        while True:
            try:
                header = self._read_exact(2)
            except (ProtocolError, OSError):
                self.closed = True
                return None
            b1, b2 = header[0], header[1]
            fin = bool(b1 & 0x80)
            opcode = b1 & 0x0F
            masked = bool(b2 & 0x80)
            length = b2 & 0x7F
            if length == 126:
                length = struct.unpack("!H", self._read_exact(2))[0]
            elif length == 127:
                length = struct.unpack("!Q", self._read_exact(8))[0]
            if length > self.max_payload:
                raise ProtocolError("frame too large")
            mask = self._read_exact(4) if masked else None
            payload = self._read_exact(length) if length else b""
            if mask:
                payload = _unmask(payload, mask)

            if opcode == OP_PING:
                try:
                    self.send(OP_PONG, payload)
                except OSError:
                    self.closed = True
                    return None
                continue
            if opcode == OP_PONG:
                continue
            if opcode == OP_CLOSE:
                self.closed = True
                try:
                    self.send(OP_CLOSE, payload[:2])
                except OSError:
                    pass
                return None
            if opcode in (OP_TEXT, OP_BINARY):
                if fin:
                    return opcode, payload
                fragments = [payload]
                fragment_opcode = opcode
                continue
            if opcode == OP_CONT:
                if fragment_opcode is None:
                    raise ProtocolError("continuation without start frame")
                fragments.append(payload)
                if fin:
                    return fragment_opcode, b"".join(fragments)
                continue
            raise ProtocolError("unknown opcode 0x%x" % opcode)

    # -- sending -----------------------------------------------------------
    def _frame(self, opcode: int, payload: bytes) -> bytes:
        header = bytearray([0x80 | opcode])
        size = len(payload)
        if size < 126:
            header.append(size)
        elif size < 65536:
            header.append(126)
            header += struct.pack("!H", size)
        else:
            header.append(127)
            header += struct.pack("!Q", size)
        return bytes(header) + payload

    def send(self, opcode: int, payload: bytes = b"") -> None:
        if self.closed:
            raise OSError("websocket closed")
        frame = self._frame(opcode, payload)
        with self._send_lock:
            self.wfile.write(frame)
            self.wfile.flush()

    def send_text(self, text: str) -> None:
        self.send(OP_TEXT, text.encode("utf-8"))

    def send_json(self, obj) -> None:
        import json

        self.send_text(json.dumps(obj, separators=(",", ":")))

    def send_bytes(self, data: bytes) -> None:
        self.send(OP_BINARY, data)

    def close(self, code: int = 1000) -> None:
        if self.closed:
            return
        self.closed = True
        try:
            self.wfile.write(self._frame(OP_CLOSE, struct.pack("!H", code)))
            self.wfile.flush()
        except OSError:
            pass

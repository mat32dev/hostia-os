#!/usr/bin/env python3
"""Sincronizador de calendarios mat32 + ruzafaclub -> vista maestra consolidada.

Instrucciones de uso:
  1. Copiar a la VPS: scp sync_calendario.py root@gethostia.com:/tmp/
  2. Ejecutar:        ssh root@gethostia.com 'python3 /tmp/sync_calendario.py'
  3. Para automatizar (cron diario), añadir en crontab del VPS.

Fuentes (APIs reales en localhost del VPS):
  - mat32      : GET /events       (mat32-api :3003) — eventos públicos (DJ, jazz, salsa)
  - ruzafaclub : GET /bookings     (ruzafa-api :3002) — reservas privadas del espacio

Consolida TODO en un cronograma único ordenado por fecha y hora exactas.
"""
import urllib.request, json

BASES = {
    "mat32": "http://localhost:3003",
    "ruzafaclub": "http://localhost:3002",
}

def fetch(url):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "hostia-orchestrator/1.0"})
        with urllib.request.urlopen(req, timeout=15) as r:
            return json.loads(r.read())
    except Exception as e:
        print("WARN:", url, "->", e)
        return []

def norm_date(d):
    return str(d)[:10] if d else "?"

def norm_time(t):
    return str(t)[:5] if t else "?"

items = []

for ev in fetch(BASES["mat32"] + "/events"):
    items.append({
        "fecha": norm_date(ev.get("date")), "hora": norm_time(ev.get("time")),
        "tipo": "MAT32-EVENTO", "titulo": (ev.get("title") or "Evento"),
        "detalle": (ev.get("description") or "")[:60], "estado": ev.get("status"),
    })

for b in fetch(BASES["ruzafaclub"] + "/bookings"):
    t = b.get("time") or ""
    hora_inicio = t.split("a")[0].strip()[:5] if t else "?"
    items.append({
        "fecha": norm_date(b.get("date")), "hora": hora_inicio,
        "tipo": "RZ-RESERVA",
        "titulo": (b.get("client_name") or "Cliente") + f" · {b.get('pax')} pax",
        "detalle": t, "estado": b.get("status"),
    })

items.sort(key=lambda x: (x["fecha"], x["hora"]))

print("=" * 78)
print("CALENDARIO MAESTRO — mat32 + ruzafaclub (%d eventos)" % len(items))
print("=" * 78)
print(f"{'FECHA':<12}{'HORA':<7}{'TIPO':<14}{'TITULO':<30}{'ESTADO':<10}")
print("-" * 78)
for it in items:
    print(f"{it['fecha']:<12}{it['hora']:<7}{it['tipo']:<14}{it['titulo'][:30]:<30}{it['estado']:<10}")
print("-" * 78)

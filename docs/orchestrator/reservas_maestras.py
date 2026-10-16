#!/usr/bin/env python3
"""Cuadro maestro de reservas mat32/ruzafaclub — lee la DB real via ruzafa-api.
Genera un panel consolidado con fecha/hora exactas + pipeline de leads.
"""
import urllib.request, json, datetime, sys

API = "http://localhost:3002/bookings"  # leerá via SSH local (o desde VPS con port-forward)

def fetch(url):
    try:
        with urllib.request.urlopen(url, timeout=15) as r:
            return json.loads(r.read())
    except Exception as e:
        print("ERROR:", e); return []

bookings = fetch(API)
if not bookings:
    print("No se pudieron leer bookings (requiere acceso a ruzafa-api).")
    sys.exit(1)

# clasificar: reservas cerradas vs pendientes; normalizar fecha
rows = []
for b in bookings:
    raw = b.get("date", "")
    # normalizar ISO a YYYY-MM-DD
    if raw:
        try:
            d = datetime.datetime.fromisoformat(raw.replace("Z","+00:00"))
            day = d.strftime("%Y-%m-%d")
        except Exception:
            day = str(raw)[:10]
    else:
        day = "?"
    rows.append({
        "id": b.get("id"),
        "fecha": day,
        "hora": b.get("time", ""),
        "pax": b.get("pax"),
        "horas": b.get("hours"),
        "estado": b.get("status"),
        "cliente": b.get("client_name", ""),
        "tipo": b.get("event_type", ""),
        "tel": b.get("client_phone", ""),
    })

# ordenar por fecha
rows.sort(key=lambda r: r["fecha"])

print("=" * 70)
print("CUADRO MAESTRO DE RESERVAS — mat32 + ruzafaclub (%d totales)" % len(rows))
print("=" * 70)
print(f"{'FECHA':<12}{'HORA':<18}{'PAX':<5}{'H':<4}{'ESTADO':<9}{'CLIENTE':<20}")
print("-" * 70)
pend = 0
for r in rows:
    print(f"{r['fecha']:<12}{r['hora']:<18}{r['pax']:<5}{r['horas']:<4}{r['estado']:<9}{r['cliente']:<20}")
    if r["estado"] == "pending":
        pend += 1
print("-" * 70)
print("Pendientes por confirmar:", pend, "de", len(rows))
print("Próxima reserva:", rows[0]["fecha"], rows[0]["hora"], "·", rows[0]["cliente"])

# 🗂️ Orquestador MAT32 / Ruzafa Club House

**Orquestador:** Hermes (cerebro de coordinación) · **Operativo:** Mati (ClawX, conserje bar + reservas)
**Fecha del cuadro:** 2026-08-06 (datos reales de PostgreSQL `ruzafadb` vía `ruzafa-api` :3002)

---

## 🎯 Mandato del orquestador

Ser el punto único de control de **mat32 (bar)** y **ruzafaclub (marca blanca eventos)** en 4 frentes:
1. **Eventos** — calendario de reservas consolidado, fecha y hora exactas
2. **Proveedores** — catering, DJ, audio, limpieza: contacto y contratos
3. **Legal** — licencias, RGPD (vídeo/biometría), contratos, plazos legales
4. **Plazos** — fechas límite de reservas, confirmaciones, pagos, renovaciones

**Regla de sincronización:** mat32 y ruzafaclub comparten la fuente de verdad `bookings` (PostgreSQL `ruzafadb`). Todo calendario debe reflejar esa DB en fecha/hora exactas — nada de datos sueltos en memorias separadas.

---

## 📅 Cuadro maestro de reservas (datos reales — 10 reservas)

Generado con `reservas_maestras.py` (borra-lo como panel consolidado).

| Fecha | Hora | Pax | Horas | Estado | Cliente |
|---|---|---|---|---|---|
| 2026-04-09 | 12:00–14:00 | 40 | 2 | pending | manolio |
| 2026-04-11 | 12:00–14:00 | 40 | 2 | pending | Dario Moreno |
| 2026-04-12 | 18:00–21:00 | 20 | 3 | pending | Marilo |
| 2026-04-24 | 12:00–14:00 | 25 | 2 | pending | Violeta |
| 2026-04-25 | 17:00–20:00 | 25 | 3 | pending | Estela |
| 2026-05-23 | 12:00–14:00 | 50 | 2 | pending | js |
| 2026-06-01 | 12:00–14:00 | 40 | 2 | pending | Jessica |
| 2026-07-29 | 18:00–00:00 | 50 | 6 | pending | Laura |
| 2026-09-04 | 12:00–14:00 | 85 | 2 | pending | Diana (VANDAL lanzamiento) |
| 2026-09-11 | 13:00–20:00 | 20 | 7 | pending | AMELIA (60 cumpleaños) |

**Alerta del orquestador:**
- ⚠️ **10/10 en estado `pending`** — ninguna confirmada. Datos clave del negocio no se consolidan.
- ⚠️ Reservas de **abril/mayo/junio pasadas** siguen `pending` (no resueltas) — fuga de control.
- 🎯 Las reservas más importantes de negocio (por pax/horas): **Diana 85 pax (VANDAL)**, **Laura 50 pax (6h)**, **AMELIA 7h catering**.

---

## 🐛 Leads a futuro (pipeline)

| Fecha potencial | Tipo | Pax | Contacto | Estado | Nota |
|---|---|---|---|---|---|
| 2026-09-04 | Lanzamiento marca | 85 | Diana | pendiente confirmar | VANDAL, presentación 1ª pieza |
| 2026-09-11 | 60 cumpleaños | 20 | AMELIA | pendiente | catering + bebida, 13:00–20:00 |
| 2026-07-29 | Fiesta privada | 50 | Laura | pendiente | 18:00–00:00, 6h |

> El orquestador mantendrá este pipeline vivo: origen, contacto, tipo de evento, fecha potencial y siguiente acción.

---

## 🚧 Estado de infraestructura (pendientes)

- [ ] Definir pipeline de confirmación de reservas (estado pending → confirmed/rejected) con reglas
- [ ] Consolidar leads en este documento o una tabla aparte sincronizada
- [ ] Registrar proveedores y contactos (catering, DJ, audio) — pendiente
- [ ] Revisar legal: licencias mat32, RGPD ruzafaclub (vídeo/biometría) — pendiente
- [ ] Sincronizar con calendario maestro de José (fecha/hora exactas) — en diseño

Generador en: `AGENCIA ORKESTRA/hostia-os/docs/orchestrator/reservas_maestras.py`

# Befers Whitelabel Implementation Plan

> **Para Hermes:** Ejecutar por fases, con subagentes por tarea y revisión. Fases 0-1 primero; 2-3 después de validar.

**Goal:** Whitelabel COD vendible como "Monta tu tienda" — marketplace multi-vendedor (estilo Etsy) con productos de BigBuy/dropshippers, opción de señal a cuenta o bajo pedido/importación.

**Architecture:** Fork de `envios48h` (Medusa.js backend + Next.js storefront + scraper). Multi-tenant por tienda: cada vendedor = su tienda whitelabel con su dominio/catalogo/pagos.

**Tech Stack:** Medusa.js 2, Next.js 14, PostgreSQL, Redis, PM2, VPS Hetzner (46.225.112.154).

---

## FASE 0 — Fundacional (pre-código)
- [ ] Definir modelo de datos multi-tenant (tabla `tenants` / `stores`)
- [ ] Decidir: 1 código base con tenants vs 1 deploy por tienda
- [ ] Definir productos fuente: BigBuy API / dropshippers / catálogo del vendedor
- [ ] Definir modelo de pago: COD, señal a cuenta (depósito parcial), bajo pedido
- [ ] Backups y entornos dev/staging

## FASE 1 — Núcleo Whitelabel (MVP "Monta tu tienda")
- [ ] `tenant` (tienda): nombre, dominio, logo, branding
- [ ] Onboarding: crear tienda → elegir plantilla → publicar
- [ ] Catálogo: importar productos BigBuy + dropshippers (scraper existente)
- [ ] Checkout con opciones: **COD / señal a cuenta / bajo pedido importación**
- [ ] Panel vendedor: pedidos, inventario, pagos, config
- [ ] Storefront público por tienda (dominio propio)

## FASE 2 — Marketplace multi-vendedor
- [ ] Roles: owner, vendedor, comprador
- [ ] Catálogo compartido + carrito multi-vendedor
- [ ] Badges/valoración de vendedores
- [ ] Comisiones por venta

## FASE 3 — Pagos y logística
- [ ] Señal a cuenta (depósito parcial) — gateway
- [ ] Bajo pedido/importación — flujo de backorder + factura proforma
- [ ] Logística: transportistas, tracking, devoluciones
- [ ] Facturación/comisiones

## FASE 4 — EU / escalado
- [ ] Estados de pedido avanzados, OSC
- [ ] Analítica, SEO multi-tenant, multidioma
- [ ] Onboarding guiado + plantillas de tienda

---

## Decisiones clave (CONFIRMADAS antes de Fase 1)
1. **Multi-tenant**: 1 código Medusa + tabla de tiendas (1 BD). ✅
2. **Catálogo**: arrancar con catálogo vacío/seed; añadir BigBuy + dropshippers después. ✅
3. **Pagos (MVP)**: **5 métodos** — tarjeta, Bizum, COD, señal a cuenta, bajo pedido/importación. ✅
   - **Diferenciador**: **sistema de tokens reales** que incentiva a vendedores a cuidar sus ventas
   (reputación/capacidad del vendedor ligada a la calidad de la venta — eje de la experiencia).
4. **Dominios**: **dominio propio del vendedor** (whitelabel puro, más profesional). ✅

## Definición del sistema de tokens (Befers)
- Cada vendedor acumula/comerce tokens por **calidad de venta** (críticas positivas, devoluciones bajas,
  envíos a tiempo).
- Los tokens habilitan **capacidad**: más catálogo, prioridad en búsquedas, menores comisiones,
  liberar reseñas/visibilidad.
- Incentivo: los vendedores "cuiden" sus ventas para subir de nivel → mejora la confianza de todo el marketplace.

## KPI del MVP
- Tiempo de alta de tienda < 15 min
- Importación de catálogo BigBuy < 5 min/1000 SKUs
- Tasa de conversión checkout (COD/señal) ≥ 3%

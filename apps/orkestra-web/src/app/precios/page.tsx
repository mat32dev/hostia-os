import type { Metadata } from 'next';
import {
  SuperagentShell,
  Breadcrumbs,
} from '@/components/SuperagentShell';
import {
  SA_DOMAIN,
  SA_EMAIL,
  SA_FACTS,
  SA_DATE_LABEL,
  saMailto,
  saWhatsApp,
  buildBreadcrumbJsonLd,
} from '@/data/superagent';

const CANONICAL = `${SA_DOMAIN}/precios/`;

export const metadata: Metadata = {
  title: {
    absolute:
      'Precios de auditoría SEO, bot Dify y vigilancia de precios | HosT.ia Solutions',
  },
  description:
    'Precios claros de lanzamiento: auditoría SEO + IA 499 € (+ 199 €/mes), bot de SOP con Dify 1.500 € + 250 €/mes, informe de precios 500 € + 300 €/mes. Sin pago online.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: CANONICAL,
    siteName: 'HosT.ia · Superagent Solutions',
    title:
      'Precios de auditoría SEO, bot Dify y vigilancia de precios | HosT.ia Solutions',
    description:
      'Precios claros de lanzamiento: auditoría SEO + IA 499 €, bot SOP Dify 1.500 €, vigilancia de precios 500 €. Sin letra pequeña.',
    images: [{ url: `${SA_DOMAIN}/assets/og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Precios de auditoría SEO, bot Dify y vigilancia de precios | HosT.ia Solutions',
    description:
      'Precios claros de lanzamiento: auditoría SEO + IA 499 €, bot SOP Dify 1.500 €, vigilancia de precios 500 €.',
    images: [`${SA_DOMAIN}/assets/og.png`],
  },
};

const crumbs = [{ name: 'Precios' }];

const offerCatalogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Servicios y precios de lanzamiento de HosT.ia · Superagent Solutions',
  url: CANONICAL,
  itemListElement: [
    {
      '@type': 'Offer',
      name: 'Auditoría SEO + IA',
      price: '499',
      priceCurrency: 'EUR',
      url: `${SA_DOMAIN}/auditoria-seo-ia/`,
    },
    {
      '@type': 'Offer',
      name: 'Bot de SOP con Dify',
      price: '1500',
      priceCurrency: 'EUR',
      url: `${SA_DOMAIN}/dify-bot-sop/`,
    },
    {
      '@type': 'Offer',
      name: 'Informe de precios y stock',
      price: '500',
      priceCurrency: 'EUR',
      url: `${SA_DOMAIN}/scrapling-informe-precios/`,
    },
  ],
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd(crumbs);

export default function PreciosPage() {
  const diagMail = saMailto(
    'Solicitud de mini-diagnóstico gratuito — Precios',
    'Hola,\n\nWeb a revisar: \nSector y ciudad: \nServicio que valoro: \n'
  );
  const diagWa = saWhatsApp(
    'Hola, quiero consultar precios y solicitar el mini-diagnóstico gratuito.'
  );

  return (
    <SuperagentShell active="pricing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="page-hero">
        <div className="wrap narrow">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">Precios de lanzamiento · {SA_DATE_LABEL}</p>
          <h1>Tres servicios. Precios claros. Cero letra pequeña.</h1>
          <p className="lead">
            Estos son los precios de lanzamiento en euros (o equivalente en USD
            para LatAm), impuestos no incluidos. No hay pago online: primero
            hablamos, después recibes una propuesta por escrito. Nada se cobra
            hasta que la aceptas.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pricing-grid">
            <article className="pricing-card pricing-card--accent">
              <p className="kicker" style={{ color: 'var(--lime)' }}>
                Oferta 01 · Recomendada
              </p>
              <h3>Auditoría SEO + IA</h3>
              <p className="plan-purpose">
                Para pymes de servicios que quieren saber qué les frena y qué
                atacar primero.
              </p>
              <div className="plan-price">
                499 € <small>pago único ($499)</small>
              </div>
              <div className="plan-plus">+ 199 €/mes opcional</div>
              <ul className="p-list">
                <li>Informe de auditoría + anexo</li>
                <li>30 keywords y 3 competidores</li>
                <li>Visibilidad en IA y SEO técnico</li>
                <li>Tres acciones priorizadas</li>
                <li>Sesión de 30 minutos</li>
                <li>Scorecard mensual opcional</li>
              </ul>
              <a className="offer-link" href="/auditoria-seo-ia/">
                Ver el servicio <span aria-hidden="true">→</span>
              </a>
            </article>

            <article className="pricing-card">
              <p className="kicker">Oferta 02 · Equipos</p>
              <h3>Bot de SOP con Dify</h3>
              <p className="plan-purpose">
                Para equipos con manuales que repiten respuestas y necesitan una
                puerta de entrada fiable.
              </p>
              <div className="plan-price">
                1.500 € <small>setup ($1.500)</small>
              </div>
              <div className="plan-plus">+ 250 €/mes mantenimiento</div>
              <ul className="p-list">
                <li>Piloto privado con Dify</li>
                <li>Hasta 30 documentos aprobados</li>
                <li>Respuestas con cita a la fuente</li>
                <li>Escalado a una persona</li>
                <li>Formación y guía de uso</li>
                <li>Revisión mensual opcional</li>
              </ul>
              <a className="offer-link" href="/dify-bot-sop/">
                Ver el servicio <span aria-hidden="true">→</span>
              </a>
            </article>

            <article className="pricing-card">
              <p className="kicker">Oferta 03 · Mercado</p>
              <h3>Informe de precios y stock</h3>
              <p className="plan-purpose">
                Para ecommerce y D2C que quieren reaccionar antes a los
                movimientos de sus competidores.
              </p>
              <div className="plan-price">
                500 € <small>setup ($500)</small>
              </div>
              <div className="plan-plus">+ 300 €/mes seguimiento</div>
              <ul className="p-list">
                <li>Mapa de competidores y SKUs</li>
                <li>Extracción con Scrapling</li>
                <li>Panel de cambios y stock</li>
                <li>Alertas por umbral</li>
                <li>Resumen periódico breve</li>
                <li>Mantenimiento y ajustes incluidos</li>
              </ul>
              <a className="offer-link" href="/scrapling-informe-precios/">
                Ver el servicio <span aria-hidden="true">→</span>
              </a>
            </article>
          </div>

          <div className="prose-wrap" style={{ marginTop: '4rem' }}>
            <div className="prose">
              <h2>Qué incluye exactamente cada precio</h2>
              <table className="plain-table">
                <thead>
                  <tr>
                    <th>Concepto</th>
                    <th>Incluido</th>
                    <th>Aparte</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Auditoría SEO + IA</strong>
                      <span>499 € + 199 €/mes opcional</span>
                    </td>
                    <td>
                      Análisis, informe, anexo, sesión de 30 min y scorecard
                      mensual si se contrata.
                    </td>
                    <td>
                      Ejecución continuada, desarrollo web, anuncios, enlaces,
                      cuentas y consumo de OpenSEO / DataForSEO u otras
                      herramientas.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bot de SOP con Dify</strong>
                      <span>1.500 € + 250 €/mes opcional</span>
                    </td>
                    <td>
                      Descubrimiento, piloto privado, hasta 30 documentos,
                      pruebas, formación, guía y mantenimiento mensual
                      contratado.
                    </td>
                    <td>
                      Modelos de lenguaje, infraestructura/hosting,
                      integraciones no previstas, documentos adicionales y
                      desarrollo a medida.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Informe de precios y stock</strong>
                      <span>500 € + 300 €/mes</span>
                    </td>
                    <td>
                      Alcance acordado de dominios públicos y SKUs, extracción,
                      panel, alertas, mantenimiento y resumen periódico.
                    </td>
                    <td>
                      Proxies de pago, herramientas de terceros, integraciones
                      con ERP/tienda, desarrollo a medida y más volumen del
                      acordado.
                    </td>
                  </tr>
                </tbody>
              </table>

              <h2>Por qué los precios son «de lanzamiento»</h2>
              <p>
                Estamos construyendo cartera y casos documentados. Los importes
                reflejan ese momento y pueden subir cuando tengamos más
                evidencia. Si contratas ahora, el precio acordado en tu
                propuesta se mantiene según sus condiciones. No usamos cuentas
                atrás falsas ni «solo quedan dos plazas» si no es cierto.
              </p>

              <h2>Lo que nunca está incluido</h2>
              <ul className="checklist checklist--no">
                <li>
                  Posiciones garantizadas en Google, Bing o asistentes de IA.
                </li>
                <li>Volumen garantizado de tráfico, leads o ventas.</li>
                <li>
                  Compra de reseñas, enlaces, seguidores o datos personales.
                </li>
                <li>Acceso a sistemas sin autorización del propietario.</li>
                <li>Impuestos, tasas o comisiones bancarias.</li>
              </ul>

              <h2>Cómo se paga</h2>
              <p>
                No cobramos sin revisar el caso primero. Tras el
                mini-diagnóstico gratuito recibirás una propuesta con alcance,
                calendario y precio. Si la aceptas, acordamos el medio de pago y
                emitimos la factura correspondiente (Raretraxxx Beat, S.L.). Los
                proyectos pueden requerir un anticipo; se indicará en la
                propuesta antes de emitir cualquier cobro.
              </p>
              <div className="callout">
                <strong>¿Necesitas un alcance distinto o una app propia?</strong>
                Cuéntanoslo. Podemos ajustar número de documentos, keywords,
                competidores o frecuencia, o plantear una aplicación{' '}
                <a href="/neo-saas/">Neo-SaaS ad hoc</a>. Lo que no hacemos es
                vender «todo ilimitado» a un precio que no se sostiene.
              </div>
            </div>

            <aside className="side-note">
              <h4>Antes de contratar</h4>
              <p>
                Si no sabes qué servicio te conviene, empieza por el
                mini-diagnóstico gratuito. Te diremos si podemos ayudarte o si
                te conviene otro enfoque.
              </p>
              <a className="side-cta" href={diagMail}>
                Solicitar mini-diagnóstico gratuito ↗
              </a>
              <p className="small muted mt-1">
                Directo a {SA_EMAIL} o por{' '}
                <a href={diagWa} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                .
              </p>
              <h4 style={{ marginTop: '1.4rem' }}>Documentación</h4>
              <ul>
                <li>
                  <a href="/terminos/">Términos del servicio</a>
                </li>
                <li>
                  <a href="/privacidad/">Privacidad</a>
                </li>
                <li>
                  <a
                    href={SA_FACTS.openseoPricing}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Precios oficiales de OpenSEO ↗
                  </a>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </SuperagentShell>
  );
}

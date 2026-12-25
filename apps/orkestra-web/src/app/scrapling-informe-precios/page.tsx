import type { Metadata } from 'next';
import {
  SuperagentShell,
  Breadcrumbs,
  FaqAccordion,
} from '@/components/SuperagentShell';
import {
  SA_DOMAIN,
  SA_EMAIL,
  SA_FACTS,
  SCRAP_FAQ,
  saMailto,
  saWhatsApp,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/data/superagent';

const CANONICAL = `${SA_DOMAIN}/scrapling-informe-precios/`;

export const metadata: Metadata = {
  title: {
    absolute:
      'Informe de precios y stock con Scrapling | HosT.ia · Superagent Solutions',
  },
  description:
    'Vigilancia de precios y disponibilidad de competidores con Scrapling. Panel, alertas y resumen periódico. Setup 500 € + 300 €/mes. Solo fuentes públicas.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: CANONICAL,
    siteName: 'HosT.ia · Superagent Solutions',
    title:
      'Informe de precios y stock con Scrapling | HosT.ia · Superagent Solutions',
    description:
      'Vigilancia de precios y disponibilidad de competidores con Scrapling. Panel, alertas y resumen periódico. Setup 500 € + 300 €/mes.',
    images: [{ url: `${SA_DOMAIN}/assets/og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Informe de precios y stock con Scrapling | HosT.ia · Superagent Solutions',
    description:
      'Vigilancia de precios y disponibilidad de competidores con Scrapling. Solo fuentes públicas.',
    images: [`${SA_DOMAIN}/assets/og.png`],
  },
};

const crumbs = [
  { name: 'Servicios', path: '/#servicios' },
  { name: 'Informe de precios y stock' },
];

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Informe de precios y stock con Scrapling',
  serviceType:
    'Monitorización competitiva de precios y disponibilidad en fuentes públicas',
  description:
    'Panel y alertas de cambios de precio y stock de competidores usando Scrapling, con alcance acordado y fuentes públicas.',
  provider: { '@id': `${SA_DOMAIN}/#organization` },
  offers: {
    '@type': 'Offer',
    price: '500',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    url: CANONICAL,
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd(crumbs);
const faqJsonLd = buildFaqJsonLd(SCRAP_FAQ);

export default function ScraplingInformePreciosPage() {
  const ctaMail = saMailto(
    'Informe de precios y stock con Scrapling (500 € setup)',
    'Hola,\n\nCategoría / catálogo que vendes: \nCompetidores públicos que quieres vigilar (5–10 dominios): \nNúmero aproximado de SKUs: \n'
  );
  const ctaWa = saWhatsApp(
    'Hola, quiero consultar sobre la vigilancia de precios y stock con Scrapling.'
  );

  return (
    <SuperagentShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="page-hero">
        <div className="wrap narrow">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">Servicio 03 · Inteligencia de mercado</p>
          <h1>
            Deja de enterarte del cambio de precio cuando ya has perdido la
            venta.
          </h1>
          <p className="lead">
            Seguimiento de precios y disponibilidad en páginas públicas de tus
            competidores con Scrapling. Un panel claro, alertas útiles y
            contexto para decidir, no una avalancha de números.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={ctaMail}>
              Quiero vigilancia de precios <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-secondary" href="#como-funciona">
              Ver cómo funciona
            </a>
          </div>
          <p className="small muted cta-note">
            Contacto directo a {SA_EMAIL} o por{' '}
            <a href={ctaWa} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            . Solo monitorizamos fuentes públicas y usos permitidos.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <div className="service-summary">
            <div>
              <small>Para quién</small>
              <strong>D2C y ecommerce</strong>
              <span>
                Tiendas Shopify, marcas propias y distribuidores con un catálogo
                acotado.
              </span>
            </div>
            <div>
              <small>Entrada</small>
              <strong>500 € setup ($500)</strong>
              <span>
                Definición de competidores y SKUs, extracción y panel inicial.
              </span>
            </div>
            <div>
              <small>Después</small>
              <strong>300 €/mes ($300)</strong>
              <span>
                Seguimiento periódico, alertas, revisión de cambios y
                mantenimiento.
              </span>
            </div>
          </div>

          <div className="prose">
            <h2>Lo que no ves también te cuesta dinero.</h2>
            <p>
              Tu producto se ve bien, el anuncio funciona y de repente las
              ventas bajan. Puede que un competidor haya bajado el precio, haya
              sacado un pack nuevo o se haya quedado sin stock y esté
              redirigiendo la demanda. Enterarte tres semanas después en una
              reunión no es inteligencia competitiva; es arqueología.
            </p>
            <p>
              Con{' '}
              <a
                href={SA_FACTS.scraplingUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Scrapling
              </a>
              , un framework open source de scraping web, montamos un sistema
              que revisa las páginas públicas que tú elijas y te avisa cuando
              algo relevante cambia. El proyecto supera las 110.000 estrellas en
              GitHub y tiene licencia BSD-3-Clause (consultado el 21-12-2026).
            </p>

            <h2>Qué te llevas</h2>
            <ul className="checklist">
              <li>
                <strong>Mapa de seguimiento.</strong> Qué competidores,
                productos y campos vigilamos (precio, precio promocional,
                disponibilidad, variantes).
              </li>
              <li>
                <strong>Extractor fiable.</strong> Configurado con Scrapling y
                validaciones para detectar páginas vacías, bloqueos o cambios de
                estructura.
              </li>
              <li>
                <strong>Panel claro.</strong> Vista de cambios con fecha,
                producto, competidor, precio anterior y nuevo. Sin gráficos
                decorativos que no llevan a ninguna decisión.
              </li>
              <li>
                <strong>Alertas con umbral.</strong> Te avisamos cuando un
                cambio supera el porcentaje o el importe que definas, no cada
                vez que alguien actualiza una coma.
              </li>
              <li>
                <strong>Informe periódico breve.</strong> Resumen de
                movimientos, productos que más cambian y preguntas para llevar a
                tu próxima reunión comercial.
              </li>
              <li>
                <strong>Traspaso y documentación.</strong> Sabes de dónde sale
                cada dato y cómo pedir un ajuste o una ampliación.
              </li>
            </ul>

            <h2 id="como-funciona">Cómo funciona</h2>
            <ol>
              <li>
                <strong>Alcance.</strong> Elegimos entre 5 y 10 dominios
                públicos y un conjunto inicial de SKUs o categorías. Revisamos
                robots.txt, términos de uso y viabilidad técnica.
              </li>
              <li>
                <strong>Prueba de datos.</strong> Extraemos una muestra y la
                comparamos contigo para comprobar que los campos y los precios
                son correctos.
              </li>
              <li>
                <strong>Puesta en marcha.</strong> Programamos la frecuencia
                acordada, configuramos alertas y entregamos el panel y la guía
                de uso.
              </li>
              <li>
                <strong>Ciclo mensual.</strong> Revisamos que todo siga
                funcionando, ajustamos si cambia una página y preparamos el
                resumen de movimientos.
              </li>
            </ol>

            <div className="callout callout--lime">
              <strong>Límites importantes</strong>
              Solo datos públicos y usos permitidos. No eludimos inicios de
              sesión, CAPTCHAs, muros de pago ni medidas técnicas de protección.
              Si una fuente no se puede monitorizar de forma lícita y estable,
              la excluimos. Los precios observados pueden requerir contexto
              (envío, IVA, mercado, disponibilidad) y el panel lo indicará
              cuando aplique.
            </div>

            <h2>Precio de lanzamiento</h2>
            <div className="price-panel">
              <div className="price">
                500 € <small>setup ($500 USD)</small>
              </div>
              <p>
                <strong>300 €/mes ($300/mes)</strong> por seguimiento, alertas,
                mantenimiento y resumen periódico. Incluye un número inicial de
                URLs y SKUs que fijamos en la propuesta (el punto de partida
                razonable es 5–10 dominios públicos y un catálogo acotado). No
                incluye proxies de pago, herramientas de terceros ni desarrollo
                de integraciones con tu ERP o tienda; se presupuestan aparte.
              </p>
            </div>

            <h2>Preguntas frecuentes</h2>
            <FaqAccordion items={SCRAP_FAQ} />
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow" style={{ color: 'var(--teal)' }}>
              Antes de bajar tu precio
            </p>
            <h2>
              ¿Sabes qué hicieron tus tres competidores principales esta semana?
            </h2>
            <p>
              Dinos qué categoría vendes y a quién quieres vigilar. Revisamos si
              se puede monitorizar de forma lícita y te proponemos un alcance.
            </p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href={ctaMail}>
              Quiero vigilancia de precios <span aria-hidden="true">↗</span>
            </a>
            <p className="small">
              Contacto directo a <strong>{SA_EMAIL}</strong> o por{' '}
              <a href={ctaWa} target="_blank" rel="noopener noreferrer">
                <strong>WhatsApp</strong>
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </SuperagentShell>
  );
}

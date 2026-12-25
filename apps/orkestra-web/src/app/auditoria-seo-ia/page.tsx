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
  AUDIT_FAQ,
  saMailto,
  saWhatsApp,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/data/superagent';

const CANONICAL = `${SA_DOMAIN}/auditoria-seo-ia/`;

export const metadata: Metadata = {
  title: {
    absolute:
      'Auditoría SEO con visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
  },
  description:
    'Auditoría SEO + IA para pymes de servicios: 30 keywords, 3 competidores, visibilidad en ChatGPT, SEO técnico y 3 acciones. 499 € ($499). Scorecard mensual opcional de 199 €/mes.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: CANONICAL,
    siteName: 'HosT.ia · Superagent Solutions',
    title:
      'Auditoría SEO con visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
    description:
      'Auditoría SEO + IA para pymes de servicios: 30 keywords, 3 competidores, visibilidad en ChatGPT, SEO técnico y 3 acciones. 499 € ($499). Scorecard mensual opcional de 199 €/mes.',
    images: [{ url: `${SA_DOMAIN}/assets/og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Auditoría SEO con visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
    description:
      'Auditoría SEO + IA para pymes de servicios: 30 keywords, 3 competidores, visibilidad en ChatGPT, SEO técnico y 3 acciones. 499 € ($499).',
    images: [`${SA_DOMAIN}/assets/og.png`],
  },
};

const crumbs = [
  { name: 'Servicios', path: '/#servicios' },
  { name: 'Auditoría SEO + IA' },
];

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Auditoría SEO con visibilidad en IA',
  serviceType: 'Auditoría SEO y de visibilidad en motores de IA',
  description:
    'Auditoría para pymes de servicios: 30 keywords, tres competidores, SEO técnico, visibilidad en IA, perfil de empresa y tres acciones priorizadas.',
  provider: { '@id': `${SA_DOMAIN}/#organization` },
  areaServed: { '@type': 'Country', name: 'España' },
  offers: {
    '@type': 'Offer',
    price: '499',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    url: CANONICAL,
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd(crumbs);
const faqJsonLd = buildFaqJsonLd(AUDIT_FAQ);

export default function AuditoriaSeoIaPage() {
  const ctaMail = saMailto(
    'Solicitar Auditoría SEO + visibilidad en IA (499 €)',
    'Hola,\n\nWeb a auditar: \nSector y ciudad: \n¿Tienes Search Console activo?: \nObjetivo principal a 90 días: \n'
  );
  const ctaWa = saWhatsApp(
    'Hola, quiero solicitar la Auditoría SEO + visibilidad en IA (499 €).'
  );

  return (
    <SuperagentShell active="audit">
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
          <p className="eyebrow">Servicio 01 · Oferta recomendada</p>
          <h1>Tu web funciona. El problema es que no la encuentran.</h1>
          <p className="lead">
            Una auditoría SEO + visibilidad en IA para saber qué está roto, qué
            consultas te estás perdiendo y cuáles son las tres acciones que
            conviene atacar primero. Con evidencia, no con adjetivos.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={ctaMail}>
              Solicitar mi auditoría <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-secondary" href="#que-incluye">
              Ver qué incluye
            </a>
          </div>
          <p className="small muted cta-note">
            Contacto directo a {SA_EMAIL} o por{' '}
            <a href={ctaWa} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            . Sin pago online: primero confirmamos alcance.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <div className="service-summary" aria-label="Resumen del servicio">
            <div>
              <small>Para quién</small>
              <strong>Pymes de servicios</strong>
              <span>
                Clínicas, despachos, instaladores, centros de estética y D2C.
              </span>
            </div>
            <div>
              <small>Entrada</small>
              <strong>499 € únicos ($499)</strong>
              <span>Auditoría, informe y sesión de 30 min. Sin impuestos.</span>
            </div>
            <div>
              <small>Después</small>
              <strong>199 €/mes ($199)</strong>
              <span>Scorecard mensual opcional. Sin permanencia.</span>
            </div>
          </div>

          <div className="prose">
            <h2 id="que-incluye">
              Un informe para decidir, no un volcado de herramientas.
            </h2>
            <p>
              Si ya pagas una agencia o anuncios, tienes derecho a saber qué
              está pasando. Si acabas de empezar, no necesitas un plan de doce
              meses: necesitas distinguir lo urgente de lo importante. Esta
              auditoría te da una foto útil en ambos casos.
            </p>
            <div className="callout">
              <strong>La pregunta que responde</strong>
              ¿Dónde aparece tu negocio cuando un cliente potencial busca lo que
              vendes —en Google y en asistentes de IA— y cuál es la siguiente
              acción con mayor probabilidad de mover la aguja?
            </div>

            <h2>Qué te llevas</h2>
            <table className="plain-table">
              <thead>
                <tr>
                  <th>Entregable</th>
                  <th>Qué responde</th>
                  <th>Base</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Informe principal</strong>
                    <span>
                      Resumen ejecutivo de 2 páginas + anexo con evidencia.
                    </span>
                  </td>
                  <td>
                    Cuáles son los tres problemas que más te cuestan y en qué
                    orden resolverlos.
                  </td>
                  <td>Análisis manual + datos de OpenSEO.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Mapa de 30 keywords</strong>
                    <span>Intención, página destino y prioridad.</span>
                  </td>
                  <td>
                    Qué busca tu cliente, qué página debería responder y dónde
                    hay huecos.
                  </td>
                  <td>Investigación de keywords y SERP.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Top 3 competidores</strong>
                    <span>
                      Qué hacen mejor que tú y de quién puedes aprender.
                    </span>
                  </td>
                  <td>Dónde te superan y qué no conviene copiar.</td>
                  <td>Datos públicos de búsqueda y sus páginas.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Radiografía SEO técnica</strong>
                    <span>
                      Indexación, rastreo, títulos, contenidos, canibalización y
                      conversión.
                    </span>
                  </td>
                  <td>
                    Qué frena que Google entienda y priorice tus páginas.
                  </td>
                  <td>Auditoría OpenSEO + revisión de Search Console.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Radiografía de visibilidad IA</strong>
                    <span>
                      Muestra de preguntas a ChatGPT y otros asistentes con
                      búsqueda web.
                    </span>
                  </td>
                  <td>
                    Si te mencionan o citan, quién aparece en tu lugar y qué
                    fuentes usan.
                  </td>
                  <td>OpenAI Help, consultas manuales y datos de OpenSEO.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Perfil de empresa local</strong>
                    <span>
                      Revisión básica de categorías, reseñas, publicaciones y
                      datos de contacto.
                    </span>
                  </td>
                  <td>
                    Qué señales locales puedes corregir sin rediseñar la web.
                  </td>
                  <td>OpenSEO / datos públicos de Google.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Plan de 3 acciones</strong>
                    <span>
                      Una victoria rápida, una de contenido y una de conversión
                      o medición.
                    </span>
                  </td>
                  <td>
                    Qué hacer esta semana, quién lo hace y cómo sabremos si
                    funcionó.
                  </td>
                  <td>Criterio del consultor.</td>
                </tr>
                <tr>
                  <td>
                    <strong>Sesión de 30 minutos</strong>
                    <span>
                      Vídeo o llamada para recorrer el informe y resolver dudas.
                    </span>
                  </td>
                  <td>Que el informe no acabe en una carpeta olvidada.</td>
                  <td>Acordada contigo.</td>
                </tr>
              </tbody>
            </table>
            <p className="small muted">
              La lista exacta de apartados se adapta al negocio y se confirma en
              la propuesta. Si un dato no está disponible, lo indicamos en el
              informe en lugar de rellenarlo con humo.
            </p>

            <h2>Para quién es (y para quién no)</h2>
            <div className="grid-2">
              <div className="card">
                <p className="kicker">Encaja si…</p>
                <ul className="checklist">
                  <li>
                    Tienes una web propia y al menos un servicio que ya vendes.
                  </li>
                  <li>
                    Dependes de que te encuentren gente de tu ciudad o de un
                    nicho concreto.
                  </li>
                  <li>
                    Ya inviertes en captación y no sabes qué parte funciona.
                  </li>
                  <li>
                    Puedes dedicar una hora a darnos contexto y accesos de solo
                    lectura.
                  </li>
                </ul>
              </div>
              <div className="card">
                <p className="kicker">No es para ti si…</p>
                <ul className="checklist checklist--no">
                  <li>Buscas el puesto #1 garantizado para mañana.</li>
                  <li>
                    Quieres contenido masivo generado sin revisión ni criterio.
                  </li>
                  <li>
                    No puedes darnos acceso a tu web ni a datos básicos de
                    medición.
                  </li>
                  <li>
                    Tu problema real es de producto, precio o modelo de negocio:
                    empieza por ahí.
                  </li>
                </ul>
              </div>
            </div>

            <h2>Cómo funciona</h2>
            <ol>
              <li>
                <strong>Mini-diagnóstico gratuito (15–20 min).</strong>{' '}
                Revisamos tu web por encima, entendemos el objetivo y
                confirmamos si la auditoría tiene sentido.
              </li>
              <li>
                <strong>Propuesta y accesos.</strong> Alcance, calendario y
                precio por escrito. Nos das acceso de solo lectura a Search
                Console y a la analítica que uses; nunca tu contraseña.
              </li>
              <li>
                <strong>Medición y análisis.</strong> Comprobamos indexación,
                rendimiento, contenido, competencia, consultas locales y
                muestras de visibilidad en IA.
              </li>
              <li>
                <strong>Entrega y sesión.</strong> Recibes el informe y lo
                recorremos juntos. Sales con tres prioridades, no con una lista
                de 200 tareas.
              </li>
            </ol>
            <div className="callout callout--lime">
              <strong>Plazo orientativo</strong>
              Cinco días laborables desde que tenemos accesos y contexto
              completo. Si la entrega puede retrasarse, te avisamos antes de la
              fecha, no después.
            </div>

            <h2>Precio y qué no incluye</h2>
            <div className="price-panel">
              <div className="price">
                499 € <small>pago único ($499 USD) · auditoría inicial</small>
              </div>
              <p>
                Sesión de 30 minutos incluida. Después puedes contratar el
                scorecard mensual de <strong>199 €/mes</strong> para volver a
                medir, comparar y revisar avances. Sin permanencia.
              </p>
            </div>
            <ul className="checklist checklist--no">
              <li>
                <strong>No incluye</strong> la ejecución continuada de
                contenidos, campañas de anuncios, compra de enlaces ni
                desarrollo web.
              </li>
              <li>
                <strong>No incluye</strong> cuentas o consumo de OpenSEO,
                DataForSEO, modelos de IA o herramientas de terceros. OpenSEO
                tiene planes desde $10/mes más consumo variable según su web
                oficial.
              </li>
              <li>
                <strong>No incluye</strong> garantía de posiciones, clics,
                llamadas ni clientes. Incluye método, entregables y
                transparencia sobre lo medido.
              </li>
              <li>
                <strong>No incluye</strong> trabajo sobre perfiles de Google
                Business Profile que no gestiones o no puedas autorizar.
              </li>
            </ul>

            <h2>Por qué OpenSEO y por qué ahora</h2>
            <p>
              OpenSEO es una alternativa open source a suites SEO de pago:
              investigación de keywords, seguimiento de rankings, backlinks,
              auditorías y visibilidad en IA. Su repositorio MIT tiene{' '}
              <a
                href={SA_FACTS.openseoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                más de 31.000 estrellas en GitHub
              </a>{' '}
              (consultado el 21-12-2026). Nos permite trabajar con datos reales
              sin atarte a una licencia enorme.
            </p>
            <p>
              Y el momento importa: cada vez más personas preguntan directamente
              a un asistente por «el mejor dentista cerca de mí» o «qué software
              me conviene». Aparecer en Google sigue siendo la base; ser una
              fuente fiable y citable para los asistentes es la capa siguiente.
              Puedes leer nuestra{' '}
              <a href="/como-aparecer-en-chatgpt/">
                guía práctica sobre cómo aparecer en las búsquedas de ChatGPT
              </a>{' '}
              antes de contratar nada.
            </p>

            <h2>Preguntas frecuentes</h2>
            <FaqAccordion items={AUDIT_FAQ} />
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow" style={{ color: 'var(--teal)' }}>
              Empieza por la foto
            </p>
            <h2>
              ¿Quieres saber qué tres cosas están frenando tu visibilidad?
            </h2>
            <p>
              Cuéntanos tu web y tu objetivo. Revisamos si la auditoría encaja y
              te decimos cómo seguiría.
            </p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href={ctaMail}>
              Solicitar mi auditoría <span aria-hidden="true">↗</span>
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

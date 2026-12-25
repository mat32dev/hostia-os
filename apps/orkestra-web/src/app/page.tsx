import type { Metadata } from 'next';
import {
  SuperagentShell,
  FaqAccordion,
} from '@/components/SuperagentShell';
import {
  SA_DOMAIN,
  SA_EMAIL,
  SA_ISSUE,
  SA_FACTS,
  HOME_FAQ,
  saMailto,
  saWhatsApp,
  buildFaqJsonLd,
} from '@/data/superagent';

export const metadata: Metadata = {
  title: {
    absolute:
      'Auditoría SEO + visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
  },
  description:
    'Auditorías SEO con visibilidad en ChatGPT y automatizaciones open source para pymes de servicios. Precios claros, método medible y sin promesas de puesto uno.',
  alternates: {
    canonical: 'https://hostia.solutions/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://hostia.solutions/',
    siteName: 'HosT.ia · Superagent Solutions',
    title:
      'Auditoría SEO + visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
    description:
      'Auditorías SEO con visibilidad en ChatGPT y automatizaciones open source para pymes de servicios. Precios claros, método medible y sin promesas de puesto uno.',
    images: [
      {
        url: 'https://hostia.solutions/assets/og.png',
        width: 1200,
        height: 630,
        alt: 'HosT.ia · Superagent Solutions. Auditorías SEO con visibilidad en IA.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Auditoría SEO + visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
    description:
      'Auditorías SEO con visibilidad en ChatGPT y automatizaciones open source para pymes de servicios. Precios claros, método medible y sin promesas de puesto uno.',
    images: ['https://hostia.solutions/assets/og.png'],
  },
};

const professionalServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SA_DOMAIN}/#professional-service`,
  name: 'HosT.ia · Superagent Solutions',
  url: `${SA_DOMAIN}/`,
  image: `${SA_DOMAIN}/assets/og.png`,
  email: SA_EMAIL,
  telephone: '+34677659820',
  description:
    'Auditorías SEO con visibilidad en IA y automatizaciones open source para pymes de servicios.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Calle Matías Perelló, 32',
    addressLocality: 'Valencia',
    postalCode: '46005',
    addressCountry: 'ES',
  },
  areaServed: [
    { '@type': 'Country', name: 'España' },
    { '@type': 'Place', name: 'Hispanoamérica' },
  ],
  priceRange: '499€–1500€',
  knowsLanguage: ['es', 'en'],
  makesOffer: [
    {
      '@type': 'Offer',
      name: 'Auditoría SEO con visibilidad en IA',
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
      name: 'Informe de precios y stock con Scrapling',
      price: '500',
      priceCurrency: 'EUR',
      url: `${SA_DOMAIN}/scrapling-informe-precios/`,
    },
  ],
};

const faqJsonLd = buildFaqJsonLd(HOME_FAQ);

export default function HomePage() {
  const diagMail = saMailto(
    'Solicitud de mini-diagnóstico gratuito — HosT.ia Solutions',
    'Hola,\n\nWeb a revisar: \nSector y ciudad: \nServicio que me interesa (Auditoría SEO+IA / Bot SOP Dify / Precios Scrapling / No lo sé aún): \nObjetivo a 90 días: \n'
  );
  const diagWa = saWhatsApp(
    'Hola, quiero solicitar el mini-diagnóstico gratuito de visibilidad SEO + IA para mi web.'
  );

  return (
    <SuperagentShell active="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">SEO · visibilidad en IA · automatización</p>
            <h1>
              Que te encuentren{' '}
              <span className="highlight">cuando te buscan.</span> En Google y
              en ChatGPT.
            </h1>
            <p className="lead">
              Auditorías y automatizaciones para pymes de servicios que quieren
              más clientes sin sumar más horas ni más anuncios. Primero medimos.
              Después priorizamos. Sin humo y sin promesas de puesto uno.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={diagMail}>
                Solicitar mini-diagnóstico gratuito{' '}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-secondary" href="/precios/">
                Ver servicios y precios
              </a>
            </div>
            <p className="hero-note">
              <strong>Sin pago online.</strong> El mini-diagnóstico es una
              revisión inicial gratuita por email ({SA_EMAIL}),{' '}
              <a href={diagWa} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>{' '}
              o{' '}
              <a href={SA_ISSUE} target="_blank" rel="noopener noreferrer">
                GitHub Issues
              </a>
              . Si encajamos, acordamos alcance y precio por escrito antes de
              cobrar.
            </p>
          </div>

          <div
            className="hero-art"
            aria-label="Ejemplo ilustrativo de diagnóstico de visibilidad"
          >
            <div className="signal-card">
              <div className="signal-window">
                <div className="signal-top">
                  <span>Diagnóstico de muestra</span>
                  <span className="signal-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="signal-query">
                  <small>Búsqueda simulada · Valencia</small>
                  <p>«Mejor clínica dental cerca de mí»</p>
                </div>
                <div className="signal-rows">
                  <div className="signal-row">
                    <div>
                      <strong>Google · tu web</strong>
                      <small>Posición media en 30 consultas</small>
                    </div>
                    <span className="status status--warn">18,4</span>
                  </div>
                  <div className="signal-row">
                    <div>
                      <strong>ChatGPT · recomendación</strong>
                      <small>Menciones en 12 respuestas comparadas</small>
                    </div>
                    <span className="status status--bad">0 / 12</span>
                  </div>
                  <div className="signal-row">
                    <div>
                      <strong>Tus 3 rivales</strong>
                      <small>Aparecen donde tú no apareces</small>
                    </div>
                    <span className="status status--bad">3 / 3</span>
                  </div>
                  <div className="signal-row">
                    <div>
                      <strong>Primera acción</strong>
                      <small>Página de servicio + datos locales + reseñas</small>
                    </div>
                    <span className="status status--good">PRIORIDAD</span>
                  </div>
                </div>
                <div className="signal-foot">
                  Muestra ilustrativa, no es un resultado real ni una previsión.
                  El diagnóstico parte de tus datos.
                </div>
              </div>
            </div>
            <span className="hero-stamp" aria-hidden="true">
              medir · priorizar · revisar
            </span>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Datos verificables">
        <div className="wrap stats-grid">
          <div className="stat">
            <b>3</b>
            <span>servicios enfocados. No veinte cosas a medias.</span>
          </div>
          <div className="stat">
            <b>
              {SA_FACTS.openseoStars}
              <em>★</em>
            </b>
            <span>OpenSEO en GitHub · dato verificado el 21-12-2026.</span>
          </div>
          <div className="stat">
            <b>0</b>
            <span>
              promesas de «puesto #1» ni de aparición garantizada en IA.
            </span>
          </div>
          <div className="stat">
            <b>100%</b>
            <span>
              del método y los hallazgos, explicados en lenguaje claro.
            </span>
          </div>
        </div>
      </section>

      <section className="section" id="servicios">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Tres formas de empezar</p>
              <h2>Un problema concreto. Un entregable con nombre y precio.</h2>
            </div>
            <p className="lead">
              Elige por dónde te duele más. Si no sabes cuál encaja, el
              mini-diagnóstico gratuito sirve para decidirlo antes de que pagues
              nada.
            </p>
          </div>
          <div className="grid-3">
            <article className="offer-card offer-card--featured">
              <div className="offer-kicker">
                <span>Oferta 01 · Recomendada</span>
                <span>SEO + IA</span>
              </div>
              <h3>Auditoría SEO con visibilidad en IA</h3>
              <p className="offer-desc">
                Descubre por qué tu web no aparece donde buscan tus clientes y
                qué tres cosas arreglar primero.
              </p>
              <div className="offer-price">
                499 € <small>pago único ($499 USD)</small>
              </div>
              <div className="small muted">
                Después, scorecard mensual opcional por{' '}
                <strong>199 €/mes</strong>.
              </div>
              <ul className="offer-list">
                <li>30 keywords priorizadas y 3 competidores</li>
                <li>Radiografía de visibilidad en IA y SEO técnico</li>
                <li>3 hallazgos con números + plan de acción</li>
              </ul>
              <a className="offer-link" href="/auditoria-seo-ia/">
                Ver qué incluye <span aria-hidden="true">→</span>
              </a>
            </article>

            <article className="offer-card">
              <div className="offer-kicker">
                <span>Oferta 02</span>
                <span>Conocimiento interno</span>
              </div>
              <h3>Bot de SOP con Dify</h3>
              <p className="offer-desc">
                Convierte tu manual de empresa en respuestas fiables para el
                equipo, con fuentes y escalado a una persona.
              </p>
              <div className="offer-price">
                1.500 € <small>setup ($1.500 USD)</small>
              </div>
              <div className="small muted">
                Después, <strong>250 €/mes</strong> de mantenimiento y mejora.
              </div>
              <ul className="offer-list">
                <li>Piloto privado sobre tus documentos aprobados</li>
                <li>Respuestas con cita a la fuente y derivación a humano</li>
                <li>Sesión de uso y ajustes durante el primer mes</li>
              </ul>
              <a className="offer-link" href="/dify-bot-sop/">
                Ver el servicio <span aria-hidden="true">→</span>
              </a>
            </article>

            <article className="offer-card">
              <div className="offer-kicker">
                <span>Oferta 03</span>
                <span>Inteligencia de mercado</span>
              </div>
              <h3>Informe de precios y stock</h3>
              <p className="offer-desc">
                Vigila las páginas públicas de tus competidores y entérate de
                sus cambios antes de perder la venta.
              </p>
              <div className="offer-price">
                500 € <small>setup ($500 USD)</small>
              </div>
              <div className="small muted">
                Después, <strong>300 €/mes</strong> por seguimiento y
                mantenimiento.
              </div>
              <ul className="offer-list">
                <li>Panel de precios, disponibilidad y cambios</li>
                <li>Alertas cuando se mueve un competidor clave</li>
                <li>Solo fuentes públicas y usos permitidos</li>
              </ul>
              <a className="offer-link" href="/scrapling-informe-precios/">
                Ver el servicio <span aria-hidden="true">→</span>
              </a>
            </article>
          </div>
          <p className="small muted mt-2">
            Precios de lanzamiento en EUR (o equivalente en USD para LatAm),
            impuestos no incluidos. No incluyen APIs de terceros, consumo de
            modelos ni hospedaje externo cuando aplique; se presupuestan por
            separado. Toda contratación requiere propuesta escrita y aceptación
            previa.{' '}
            <a href="/precios/">Ver condiciones y comparativa →</a> ·{' '}
            <a href="/neo-saas/">Ver categoría Neo-SaaS ad hoc →</a>
          </p>
        </div>
      </section>

      <section
        className="section section--paper2"
        aria-labelledby="problemas-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">El diagnóstico antes de la receta</p>
              <h2 id="problemas-title">
                El problema no suele ser falta de herramientas. Es falta de
                foco.
              </h2>
            </div>
            <p className="lead">
              Tres síntomas que se repiten en negocios de servicios. Si te suena
              uno, hay una forma sensata de empezar.
            </p>
          </div>
          <div className="grid-3">
            <article className="pain-card">
              <span className="num">01 / VISIBILIDAD</span>
              <h3>Te conocen, pero no te encuentran.</h3>
              <p>
                Tienes buena reputación y una web que funciona como folleto.
                Mientras tanto, tus competidores ocupan las búsquedas que
                importan y aparecen en las respuestas de la IA.
              </p>
            </article>
            <article className="pain-card">
              <span className="num">02 / CONOCIMIENTO</span>
              <h3>Tu equipo pregunta lo que ya está escrito.</h3>
              <p>
                El manual existe, pero nadie sabe dónde está la respuesta
                exacta. Los seniors repiten lo mismo y las incorporaciones
                avanzan más despacio de lo necesario.
              </p>
            </article>
            <article className="pain-card">
              <span className="num">03 / MERCADO</span>
              <h3>Te enteras del cambio de precio tarde.</h3>
              <p>
                Un competidor baja precios, cambia una promoción o se queda sin
                stock. Cuando lo detectas, la conversación con tu cliente ya
                está perdida.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Método de trabajo</p>
              <h2>Menos dashboard. Más decisiones bien tomadas.</h2>
            </div>
            <p className="lead">
              La tecnología open source hace el trabajo pesado. Nosotros lo
              convertimos en una decisión que puedes ejecutar esta semana.
            </p>
          </div>
          <div className="steps">
            <div className="step">
              <span className="step-num">01 / MEDIR</span>
              <h3>Traemos los datos.</h3>
              <p>
                Estado técnico, keywords, competidores, visibilidad en
                buscadores e IA y los cuellos de botella del negocio.
              </p>
            </div>
            <div className="step">
              <span className="step-num">02 / PRIORIZAR</span>
              <h3>Elegimos tres apuestas.</h3>
              <p>
                Qué atacar primero por impacto y esfuerzo. Una victoria rápida,
                una palanca de contenido y una de conversión o medición.
              </p>
            </div>
            <div className="step">
              <span className="step-num">03 / EJECUTAR</span>
              <h3>Lo hacemos comprensible.</h3>
              <p>
                Te damos el guion, las páginas o los flujos listos para que tu
                equipo —o nosotros— los ponga en marcha sin fricción.
              </p>
            </div>
            <div className="step">
              <span className="step-num">04 / REVISAR</span>
              <h3>Volvemos a medir.</h3>
              <p>
                Cada mes comparamos la foto con la anterior, quitamos lo que no
                funciona y decidimos la siguiente apuesta. Sin métricas de
                vanidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--ink"
        id="entregable"
        aria-labelledby="entregable-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Transparencia desde el minuto cero</p>
              <h2 id="entregable-title">
                Lo que sí te llevas. Lo que no te vamos a vender.
              </h2>
            </div>
            <p className="lead">
              Una buena relación empieza sabiendo qué no promete el proveedor.
              Este es nuestro contrato editorial.
            </p>
          </div>
          <div className="manifesto">
            <ul className="manifesto-list">
              <li>
                <span className="mark" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <b>Sí: un diagnóstico con evidencia.</b>
                  <span className="desc">
                    Hallazgos concretos con la cifra, la página y la fuente. Si
                    un dato no lo tenemos, lo decimos.
                  </span>
                </div>
              </li>
              <li>
                <span className="mark" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <b>Sí: prioridades que caben en el equipo.</b>
                  <span className="desc">
                    Tres acciones ordenadas por impacto y esfuerzo, no una lista
                    interminable para sentirse productivo.
                  </span>
                </div>
              </li>
              <li>
                <span className="mark" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <b>Sí: independencia y código abierto.</b>
                  <span className="desc">
                    Usamos herramientas auditables y documentamos sus límites.
                    El acceso y los datos son tuyos cuando proceda.
                  </span>
                </div>
              </li>
              <li>
                <span className="mark no" aria-hidden="true">
                  ×
                </span>
                <div>
                  <b>No: posiciones garantizadas.</b>
                  <span className="desc">
                    Nadie serio puede prometer el puesto #1 en Google o que
                    ChatGPT te cite siempre. El algoritmo cambia; el método, no.
                  </span>
                </div>
              </li>
              <li>
                <span className="mark no" aria-hidden="true">
                  ×
                </span>
                <div>
                  <b>No: reseñas, enlaces o datos comprados.</b>
                  <span className="desc">
                    Nada de granjas de enlaces, testimonios inventados, scraping
                    tras login ni contenido masivo sin valor.
                  </span>
                </div>
              </li>
            </ul>

            <div className="deliverable">
              <div className="deliverable-head">
                <span>Entregable de ejemplo</span>
                <span>Auditoría SEO + IA</span>
              </div>
              <div className="deliverable-body">
                <div className="deliverable-grid">
                  <div className="audit-mini">
                    <h4>Muestra de scorecard · «Clínica Ejemplo»</h4>
                    <div className="audit-bars">
                      <div className="audit-bar-row">
                        <span>Indexación</span>
                        <div className="bar-track">
                          <div
                            className="bar-fill lime"
                            style={{ width: '92%' }}
                          />
                        </div>
                        <strong>92%</strong>
                      </div>
                      <div className="audit-bar-row">
                        <span>SEO técnico</span>
                        <div className="bar-track">
                          <div className="bar-fill" style={{ width: '68%' }} />
                        </div>
                        <strong>68%</strong>
                      </div>
                      <div className="audit-bar-row">
                        <span>Contenido local</span>
                        <div className="bar-track">
                          <div
                            className="bar-fill warn"
                            style={{ width: '41%' }}
                          />
                        </div>
                        <strong>41%</strong>
                      </div>
                      <div className="audit-bar-row">
                        <span>Visibilidad IA</span>
                        <div className="bar-track">
                          <div
                            className="bar-fill warn"
                            style={{ width: '17%' }}
                          />
                        </div>
                        <strong>17%</strong>
                      </div>
                    </div>
                    <p className="note">
                      Captura ficticia para enseñar el formato. No representa a
                      ningún cliente. Tu informe saldrá de tus datos reales.
                    </p>
                  </div>
                  <ul className="finding-list">
                    <li>
                      <span className="priority">PRIORIDAD 1 · RÁPIDO</span>
                      <strong>
                        Tu página de implantes no responde la duda que más se
                        busca.
                      </strong>
                      <span>
                        Reescribir H1, primeras 120 palabras y FAQ con precios
                        orientativos.
                      </span>
                    </li>
                    <li>
                      <span className="priority">PRIORIDAD 2 · CONTENIDO</span>
                      <strong>
                        3 de tus 3 competidores tienen una guía que tú no
                        tienes.
                      </strong>
                      <span>
                        Publicar una comparativa útil y enlazarla desde la home
                        y las sedes.
                      </span>
                    </li>
                    <li>
                      <span className="priority">PRIORIDAD 3 · MEDICIÓN</span>
                      <strong>
                        No hay forma de saber qué consulta trae pacientes.
                      </strong>
                      <span>
                        Eventos de clic a teléfono y reserva, más un panel
                        mensual de 5 métricas.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section--tight"
        id="preguntas"
        aria-label="Preguntas frecuentes"
      >
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Sin letra pequeña</p>
              <h2>Lo que suelen preguntarnos antes de hablar.</h2>
            </div>
            <p className="lead">
              Si falta tu duda, escríbela en la solicitud de diagnóstico. La
              respondemos antes de cualquier compromiso.
            </p>
          </div>
          <FaqAccordion items={HOME_FAQ} />
        </div>
      </section>

      <section
        className="cta-band"
        id="contact"
        aria-labelledby="home-cta-title"
      >
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow" style={{ color: 'var(--teal)' }}>
              Siguiente paso
            </p>
            <h2 id="home-cta-title">
              ¿Te damos una segunda opinión antes de invertir?
            </h2>
            <p>
              Cuéntanos tu web y tu objetivo. Te responderemos con una primera
              lectura crítica y, si encaja, una propuesta con alcance y precio.
            </p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href={diagMail}>
              Solicitar mini-diagnóstico gratuito{' '}
              <span aria-hidden="true">↗</span>
            </a>
            <p className="small">
              Contacto directo por email (<strong>{SA_EMAIL}</strong>) o{' '}
              <a href={diagWa} target="_blank" rel="noopener noreferrer">
                <strong>WhatsApp</strong>
              </a>
              . Sin compromiso y sin pago online.
            </p>
          </div>
        </div>
      </section>
    </SuperagentShell>
  );
}

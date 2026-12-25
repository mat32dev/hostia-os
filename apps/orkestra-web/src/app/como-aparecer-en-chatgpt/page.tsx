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
  SA_DATE_LABEL,
  GUIDE_FAQ,
  saMailto,
  saWhatsApp,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/data/superagent';

const CANONICAL = `${SA_DOMAIN}/como-aparecer-en-chatgpt/`;

export const metadata: Metadata = {
  title: {
    absolute:
      'Cómo aparecer en las búsquedas de ChatGPT: guía práctica 2026 | HosT.ia Solutions',
  },
  description:
    'Guía práctica para aparecer en ChatGPT: rastreo, contenido que responde preguntas, autoridad, medición de citas y plan de 14 días. Sin promesas imposibles.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'article',
    locale: 'es_ES',
    url: CANONICAL,
    siteName: 'HosT.ia · Superagent Solutions',
    title:
      'Cómo aparecer en las búsquedas de ChatGPT: guía práctica 2026 | HosT.ia Solutions',
    description:
      'Guía práctica para aparecer en ChatGPT: rastreo, contenido que responde preguntas, autoridad, medición de citas y plan de 14 días.',
    images: [{ url: `${SA_DOMAIN}/assets/og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Cómo aparecer en las búsquedas de ChatGPT: guía práctica 2026 | HosT.ia Solutions',
    description:
      'Guía práctica para aparecer en ChatGPT: rastreo, contenido verificable y plan de 14 días.',
    images: [`${SA_DOMAIN}/assets/og.png`],
  },
};

const crumbs = [
  { name: 'Recursos', path: '/blog/' },
  { name: 'Cómo aparecer en las búsquedas de ChatGPT' },
];

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Cómo aparecer en las búsquedas de ChatGPT: guía práctica sin humo',
  description:
    'Guía práctica y actualizada para aumentar la probabilidad de que ChatGPT encuentre, cite y recomiende tu web sin promesas imposibles.',
  datePublished: '2026-12-21',
  dateModified: '2026-12-25',
  inLanguage: 'es-ES',
  mainEntityOfPage: CANONICAL,
  author: { '@id': `${SA_DOMAIN}/#organization` },
  publisher: { '@id': `${SA_DOMAIN}/#organization` },
  about: ['ChatGPT', 'visibilidad en IA', 'SEO', 'AEO', 'GEO'],
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd(crumbs);
const faqJsonLd = buildFaqJsonLd(GUIDE_FAQ);

export default function ComoAparecerEnChatgptPage() {
  const diagMail = saMailto(
    'Solicitud de mini-diagnóstico gratuito — Guía ChatGPT',
    'Hola,\n\nWeb a revisar: \nSector y ciudad: \nPreguntas en las que quiero medir presencia en IA: \n'
  );
  const diagWa = saWhatsApp(
    'Hola, vengo de la guía de ChatGPT y quiero solicitar el mini-diagnóstico gratuito.'
  );

  return (
    <SuperagentShell active="guide">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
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
          <p className="eyebrow">Guía práctica · Actualizada el {SA_DATE_LABEL}</p>
          <h1>
            Cómo aparecer en las búsquedas de ChatGPT: guía práctica sin humo.
          </h1>
          <p className="lead">
            No hay un botón mágico ni un formulario para apuntarse. Hay
            fundamentos de búsqueda, contenido que responde preguntas reales y
            una forma disciplinada de medir si te citan. Te explicamos cómo
            hacerlo.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="prose-wrap">
            <article className="prose">
              <p>
                <strong>Respuesta corta:</strong> para que un asistente como
                ChatGPT pueda mencionar tu negocio, tu web tiene que ser
                accesible para los rastreadores, estar indexada por los
                buscadores que alimentan la búsqueda web y contener información
                clara y fiable que responda a preguntas reales. Después hay que
                medirlo con constancia. Ningún paso aislado lo garantiza.
              </p>

              <h2 id="como-busca-chatgpt">Cómo busca ChatGPT, según OpenAI</h2>
              <p>
                La ayuda oficial de OpenAI,{' '}
                <a
                  href={SA_FACTS.openaiHelp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  «Searching the web with ChatGPT»
                </a>{' '}
                (consultada el {SA_DATE_LABEL}), explica que ChatGPT puede
                buscar en la web para responder con información actual y enlaces
                a fuentes relevantes. Cuando usa proveedores de búsqueda
                externos, a menudo reescribe tu pregunta en una o varias
                consultas más específicas. También puede usar ubicación
                aproximada para resultados locales.
              </p>
              <p>
                La misma página advierte de que{' '}
                <strong>
                  los resultados y las citas pueden ser incompletos, estar
                  desactualizados o ser incorrectos
                </strong>
                . Esa advertencia es importante: no estás optimizando para un
                ranking estable, sino para aumentar la probabilidad de que te
                encuentren y te elijan en un sistema probabilístico.
              </p>
              <blockquote>
                Tu objetivo no es «engañar a ChatGPT». Es ser la respuesta más
                clara, fiable y fácil de verificar para una pregunta concreta.
              </blockquote>

              <h2 id="rastreo-indexacion">
                1. Arregla primero lo básico de rastreo e indexación
              </h2>
              <p>
                Si un buscador no puede rastrear tu web, los asistentes que
                dependen de resultados de búsqueda tampoco van a encontrarla
                bien. Empieza por aquí:
              </p>
              <ul className="checklist">
                <li>
                  <strong>Comprueba que te indexan.</strong> Configura Google
                  Search Console y Bing Webmaster Tools. Ahí ves qué páginas
                  conoce cada buscador y qué errores hay.
                </li>
                <li>
                  <strong>Deja claro qué puede rastrearse.</strong> Revisa{' '}
                  <code>robots.txt</code>, etiquetas <code>noindex</code>{' '}
                  accidentales, canónicos y páginas huérfanas. No bloquees IA ni
                  buscadores por inercia.
                </li>
                <li>
                  <strong>Ten un sitemap XML actualizado</strong> y enlázalo
                  desde <code>robots.txt</code>. Envía las URLs nuevas cuando
                  publiques.
                </li>
                <li>
                  <strong>Sirve el contenido en HTML.</strong> Si tu texto
                  importante solo aparece después de ejecutar JavaScript,
                  comprueba cómo lo ven los rastreadores. El contenido clave
                  debe estar en el HTML inicial.
                </li>
                <li>
                  <strong>Mejora velocidad y experiencia móvil.</strong> No
                  necesitas una puntuación perfecta de Lighthouse; necesitas que
                  la página cargue y se pueda usar sin fricción.
                </li>
                <li>
                  <strong>Usa datos estructurados solo si son verdad.</strong>{' '}
                  <code>Organization</code>, <code>LocalBusiness</code>,{' '}
                  <code>FAQPage</code> o <code>Article</code> ayudan a describir
                  tu contenido. No son un truco de posicionamiento ni garantizan
                  nada.
                </li>
              </ul>
              <div className="callout callout--lime">
                <strong>IndexNow en una frase</strong>
                Es un protocolo para avisar a buscadores participantes (como
                Bing) cuando una URL se crea o cambia. Acelera la notificación;
                no es una varita mágica ni garantiza indexación o citas. Google
                no participa.
              </div>

              <h2 id="contenido-verificable">
                2. Convierte tu experiencia en respuestas verificables
              </h2>
              <p>
                Los asistentes suelen descomponer una pregunta amplia en
                subpreguntas: «mejor clínica dental en Valencia», «precio
                implantes dentales Valencia», «opiniones», «urgencias». Tu web
                debería tener una respuesta clara para cada una de esas
                intenciones.
              </p>
              <ol>
                <li>
                  <strong>
                    Escribe la respuesta en las primeras 100–150 palabras.
                  </strong>{' '}
                  Sin rodeos. Después desarrolla, matiza y demuestra.
                </li>
                <li>
                  <strong>Una intención por página.</strong> No mezcles en una
                  misma URL «urgencias», «implantes» y «ortodoncia invisible».
                  Cada servicio merece su propia página si el volumen de
                  preguntas lo justifica.
                </li>
                <li>
                  <strong>Incluye datos concretos y comprobables.</strong>{' '}
                  Precios orientativos o rangos, plazos, zonas de servicio,
                  proceso, perfiles del equipo, casos reales con permiso. Si no
                  puedes publicar un dato, explica por qué.
                </li>
                <li>
                  <strong>Cuenta quién lo dice.</strong> Autoría, titulación,
                  experiencia, fecha de revisión y forma de contacto. La
                  confianza se demuestra; no se autoproclama.
                </li>
                <li>
                  <strong>Cita tus fuentes.</strong> Si afirmas una cifra o una
                  norma, enlaza la fuente primaria. Así una persona —y un
                  asistente— puede verificar el contexto.
                </li>
                <li>
                  <strong>Usa tablas y preguntas frecuentes útiles.</strong>{' '}
                  Comparativas honestas, qué incluye y qué no, para quién es y
                  para quién no. Nada de FAQ inventadas para rellenar.
                </li>
              </ol>

              <h2 id="autoridad-externa">
                3. Gana menciones y autoridad fuera de tu web
              </h2>
              <p>
                Que otros hablen de ti de forma positiva y verificable ayuda
                tanto a la búsqueda clásica como a la generativa. No se compra
                con un paquete de enlaces baratos. Se construye:
              </p>
              <ul>
                <li>
                  Con tu ficha de Google Business Profile bien categorizada, con
                  reseñas reales y publicaciones útiles.
                </li>
                <li>
                  Con presencia coherente en directorios profesionales,
                  asociaciones, prensa local y colaboraciones reales.
                </li>
                <li>
                  Con contenido que otros quieran citar: estudios propios con
                  metodología, guías prácticas, datos locales útiles.
                </li>
                <li>
                  Con participación en comunidades donde ya están tus clientes,
                  aportando sin spamear.
                </li>
                <li>
                  Con opiniones de clientes auténticas, nunca compradas ni
                  inventadas.
                </li>
              </ul>
              <p>
                Google lo resume bien en sus{' '}
                <a
                  href={SA_FACTS.googleHelpful}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  orientaciones sobre contenido útil
                </a>
                : escribe para personas, demuestra experiencia y da valor real.
                Las{' '}
                <a
                  href={SA_FACTS.bingGuidelines}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  directrices para webmasters de Bing
                </a>{' '}
                también inciden en contenido relevante y una estructura clara.
              </p>

              <h2 id="medicion-ia">
                4. Mide tu visibilidad en IA sin engañarte
              </h2>
              <p>
                El resultado de una consulta cambia según el día, la ubicación,
                la memoria activada, el modelo y la formulación. Una captura
                aislada no es una estrategia. Usa una muestra repetible:
              </p>
              <table>
                <thead>
                  <tr>
                    <th>Pregunta de prueba</th>
                    <th>Qué registrar</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>«Mejor [servicio] en [ciudad]»</td>
                    <td>
                      Si apareces, en qué puesto aproximado y con qué enlace.
                    </td>
                  </tr>
                  <tr>
                    <td>«¿Qué [servicio] me recomiendas para [necesidad]?»</td>
                    <td>
                      Marcas mencionadas, fuentes citadas y si tu web está entre
                      ellas.
                    </td>
                  </tr>
                  <tr>
                    <td>«[Tu marca] vs [competidor]»</td>
                    <td>
                      Cómo describen tu propuesta, qué te atribuyen y qué
                      fuentes usan.
                    </td>
                  </tr>
                  <tr>
                    <td>«¿Cuánto cuesta [servicio] en [ciudad]?»</td>
                    <td>
                      Si citan tus precios o guías y si el dato es correcto.
                    </td>
                  </tr>
                </tbody>
              </table>
              <p>
                Registra 10–20 preguntas reales de clientes, repite cada dos
                semanas, guarda la fecha y la fuente. Mide por separado
                menciones de marca y citas de URLs. Si puedes, usa un panel como
                OpenSEO para reducir el trabajo manual y comparar prompts.
              </p>

              <h2 id="plan-14-dias">Plan de acción de 14 días</h2>
              <ol>
                <li>
                  <strong>Días 1–2.</strong> Verifica tu dominio en Search
                  Console y Bing Webmaster Tools; revisa indexación, robots y
                  sitemap.
                </li>
                <li>
                  <strong>Días 3–4.</strong> Lista 20 preguntas que hacen tus
                  clientes antes de comprar. Marca las que ya respondes bien y
                  las que no.
                </li>
                <li>
                  <strong>Días 5–7.</strong> Reescribe tu página de servicio
                  principal con respuesta directa, prueba, precio orientativo si
                  aplica y CTA claro.
                </li>
                <li>
                  <strong>Días 8–10.</strong> Crea o mejora dos páginas para las
                  subpreguntas más valiosas. Enlázalas entre sí con anchors
                  descriptivos.
                </li>
                <li>
                  <strong>Días 11–12.</strong> Revisa tu ficha local: categoría,
                  servicios, fotos recientes, horarios y respuesta a reseñas.
                </li>
                <li>
                  <strong>Días 13–14.</strong> Ejecuta la primera medición de
                  visibilidad en IA y guarda la línea base. Repite en dos
                  semanas.
                </li>
              </ol>

              <div className="callout">
                <strong>¿Quieres una lectura crítica de tu caso?</strong>
                La{' '}
                <a href="/auditoria-seo-ia/">
                  auditoría SEO + visibilidad en IA
                </a>{' '}
                convierte este checklist en un informe con tus datos, tus
                competidores y tres acciones priorizadas. Precio de lanzamiento:
                499 € ($499 USD).
              </div>

              <h2>Preguntas frecuentes</h2>
              <FaqAccordion items={GUIDE_FAQ} />
            </article>

            <aside className="side-note" aria-label="Resumen de la guía">
              <h4>En esta guía</h4>
              <ul>
                <li>
                  <a href="#como-busca-chatgpt">Cómo busca ChatGPT</a>
                </li>
                <li>
                  <a href="#rastreo-indexacion">Rastreo e indexación</a>
                </li>
                <li>
                  <a href="#contenido-verificable">Contenido verificable</a>
                </li>
                <li>
                  <a href="#autoridad-externa">Autoridad externa</a>
                </li>
                <li>
                  <a href="#medicion-ia">Medición en IA</a>
                </li>
                <li>
                  <a href="#plan-14-dias">Plan de 14 días</a>
                </li>
              </ul>
              <h4>Fuentes primarias</h4>
              <ul>
                <li>
                  <a
                    href={SA_FACTS.openaiHelp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    OpenAI Help · Searching the web with ChatGPT ↗
                  </a>
                </li>
                <li>
                  <a
                    href={SA_FACTS.googleHelpful}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google · Contenido útil ↗
                  </a>
                </li>
                <li>
                  <a
                    href={SA_FACTS.bingGuidelines}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Bing Webmaster Guidelines ↗
                  </a>
                </li>
                <li>
                  <a
                    href={SA_FACTS.indexnow}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    IndexNow ↗
                  </a>
                </li>
              </ul>
              <p className="small muted">
                Consultadas el {SA_DATE_LABEL}. Los buscadores y asistentes
                cambian; revisa siempre la documentación oficial.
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
            </aside>
          </div>
        </div>
      </section>
    </SuperagentShell>
  );
}

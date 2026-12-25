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
  DIFY_FAQ,
  saMailto,
  saWhatsApp,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from '@/data/superagent';

const CANONICAL = `${SA_DOMAIN}/dify-bot-sop/`;

export const metadata: Metadata = {
  title: {
    absolute:
      'Bot de SOP con Dify para equipos | HosT.ia · Superagent Solutions',
  },
  description:
    'Convierte tu manual de empresa en un asistente interno con Dify: respuestas con fuentes, piloto privado y escalado a personas. Setup 1.500 € + 250 €/mes.',
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: CANONICAL,
    siteName: 'HosT.ia · Superagent Solutions',
    title: 'Bot de SOP con Dify para equipos | HosT.ia · Superagent Solutions',
    description:
      'Convierte tu manual de empresa en un asistente interno con Dify: respuestas con fuentes, piloto privado y escalado a personas. Setup 1.500 € + 250 €/mes.',
    images: [{ url: `${SA_DOMAIN}/assets/og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bot de SOP con Dify para equipos | HosT.ia · Superagent Solutions',
    description:
      'Convierte tu manual de empresa en un asistente interno con Dify: respuestas con fuentes y piloto privado.',
    images: [`${SA_DOMAIN}/assets/og.png`],
  },
};

const crumbs = [
  { name: 'Servicios', path: '/#servicios' },
  { name: 'Bot de SOP con Dify' },
];

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Bot de SOP con Dify',
  serviceType: 'Asistente interno de conocimiento basado en documentos',
  description:
    'Piloto privado de asistente con Dify sobre documentos aprobados, con citas a la fuente, escalado a personas, formación y mantenimiento.',
  provider: { '@id': `${SA_DOMAIN}/#organization` },
  offers: {
    '@type': 'Offer',
    price: '1500',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    url: CANONICAL,
  },
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd(crumbs);
const faqJsonLd = buildFaqJsonLd(DIFY_FAQ);

export default function DifyBotSopPage() {
  const ctaMail = saMailto(
    'Piloto de Bot de SOP con Dify (1.500 € setup)',
    'Hola,\n\nTamaño del equipo que lo usaría: \nTipo de documentos (PDF, Notion, Markdown, procedimientos): \nPreguntas internas más repetidas: \n'
  );
  const ctaWa = saWhatsApp(
    'Hola, quiero consultar sobre el piloto de Bot de SOP con Dify.'
  );

  return (
    <SuperagentShell active="dify">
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
          <p className="eyebrow">Servicio 02 · Conocimiento interno</p>
          <h1>
            Tu manual de empresa, respondiendo preguntas. No un chatbot
            genérico.
          </h1>
          <p className="lead">
            Un asistente interno con Dify que responde dudas de procedimientos
            basándose en tus documentos aprobados, cita la fuente y deriva a una
            persona cuando no lo tiene claro.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={ctaMail}>
              Quiero un piloto de bot SOP <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-secondary" href="/precios/">
              Ver precios
            </a>
          </div>
          <p className="small muted cta-note">
            Contacto directo a {SA_EMAIL} o por{' '}
            <a href={ctaWa} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            . No adjuntes documentos confidenciales en el primer mensaje.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <div className="service-summary">
            <div>
              <small>Para quién</small>
              <strong>Equipos de 10–100</strong>
              <span>
                Empresas que repiten respuestas ya documentadas y tienen alta
                rotación o incorporación.
              </span>
            </div>
            <div>
              <small>Piloto</small>
              <strong>1.500 € setup ($1.500)</strong>
              <span>
                Un caso de uso, una base de conocimiento acotada y un piloto web
                privado.
              </span>
            </div>
            <div>
              <small>Después</small>
              <strong>250 €/mes ($250)</strong>
              <span>
                Mantenimiento, revisión de respuestas y mejoras acotadas.
              </span>
            </div>
          </div>

          <div className="prose">
            <h2>El problema cuesta más de lo que parece</h2>
            <p>
              «¿Dónde está la plantilla de incidencias?», «¿qué hago si un
              cliente pide una devolución fuera de plazo?», «¿quién aprueba este
              presupuesto?». Si tu equipo más experimentado responde estas
              preguntas cada semana, el manual existe pero no está funcionando
              como herramienta.
            </p>
            <p>
              La web del proyecto{' '}
              <a
                href={SA_FACTS.difyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Dify en GitHub
              </a>{' '}
              lo describe como una plataforma open source para construir flujos
              de IA generativa, pipelines RAG y agentes con múltiples modelos y
              herramientas. En este servicio lo usamos con un objetivo muy
              concreto:{' '}
              <strong>
                que encontrar una respuesta interna sea rápido, trazable y
                seguro.
              </strong>
            </p>

            <h2>Qué construimos</h2>
            <ul className="checklist">
              <li>
                <strong>Base de conocimiento acotada.</strong> Partimos de entre
                10 y 30 documentos críticos: las preguntas que más se repiten,
                no todo el disco duro.
              </li>
              <li>
                <strong>Asistente interno con citas.</strong> Cada respuesta
                muestra de qué documento procede y qué hacer si no hay cobertura
                suficiente.
              </li>
              <li>
                <strong>Escalado a una persona.</strong> Si la consulta es
                sensible, no está documentada o implica una excepción, el bot lo
                dice y ofrece el canal de contacto que definas.
              </li>
              <li>
                <strong>Piloto privado.</strong> Lo publicamos en un entorno
                controlado, con acceso limitado al equipo piloto. No lo abrimos
                a internet por defecto.
              </li>
              <li>
                <strong>Guía de uso y mantenimiento.</strong> Cómo actualizar
                documentos, revisar respuestas y detectar cuándo el manual
                necesita cambios.
              </li>
              <li>
                <strong>Sesión de formación grabada.</strong> Para que el equipo
                sepa qué puede pedir y qué no debe esperar del asistente.
              </li>
            </ul>

            <h2>Cómo lo montamos</h2>
            <ol>
              <li>
                <strong>Semana 1 · Descubrimiento.</strong> Inventario de
                preguntas frecuentes, responsables de cada documento y criterios
                de «respuesta correcta».
              </li>
              <li>
                <strong>Semana 2 · Construcción.</strong> Carga de fuentes
                aprobadas, configuración de recuperación y respuestas, pruebas
                con preguntas reales del equipo.
              </li>
              <li>
                <strong>Semana 3 · Pruebas y ajuste.</strong> Revisión conjunta
                de respuestas problemáticas, tono, citas y derivaciones;
                formación del equipo piloto.
              </li>
              <li>
                <strong>Semana 4 · Lanzamiento y traspaso.</strong> Entrega de
                accesos, guía de mantenimiento y plan de mejora. A partir de
                ahí, mantenimiento opcional.
              </li>
            </ol>
            <div className="callout">
              <strong>Qué no es</strong>
              No es un chatbot de cara al cliente ni un sustituto del manual.
              Tampoco promete acertar el 100 % de las preguntas: promete decir
              «no lo sé» con honestidad y citar de dónde sale lo que sí sabe.
            </div>

            <h2>Requisitos y límites que conviene saber</h2>
            <p>
              Para que el piloto tenga sentido, tu conocimiento debe estar en
              documentos de texto razonablemente actualizados (PDF, Markdown,
              documentos de ayuda, procedimientos). Si está todo en la cabeza de
              dos personas, primero hay que escribirlo. También necesitamos un
              canal privado donde alojar el piloto, idealmente con cuentas de tu
              dominio o acceso restringido por lista.
            </p>
            <p>
              El coste de los modelos de lenguaje, la infraestructura o las
              herramientas de terceros no está incluido en el precio del
              servicio. Lo dimensionamos juntos durante el descubrimiento y lo
              pagas directamente al proveedor o lo repercutimos con su coste
              separado.
            </p>

            <h2>Qué te llevas por 1.500 € + 250 €/mes</h2>
            <p>
              <strong>Setup de 1.500 € ($1.500 USD, pago único):</strong>{' '}
              descubrimiento del caso de uso, configuración del piloto privado
              con Dify, carga inicial de hasta 30 documentos, batería de
              pruebas, formación y guía de mantenimiento.
            </p>
            <p>
              <strong>Mantenimiento de 250 €/mes ($250/mes, opcional):</strong>{' '}
              revisión mensual de respuestas y preguntas sin cubrir, ajuste de
              instrucciones, incorporación de hasta cinco documentos nuevos o
              actualizados al mes y una sesión breve de seguimiento. Los
              documentos adicionales se presupuestan.
            </p>

            <h2>Preguntas frecuentes</h2>
            <FaqAccordion items={DIFY_FAQ} />
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <p className="eyebrow" style={{ color: 'var(--teal)' }}>
              Del manual al equipo
            </p>
            <h2>
              ¿Tu equipo pierde horas buscando respuestas que ya tenéis
              escritas?
            </h2>
            <p>
              Cuéntanos cuántas personas lo usarían y qué tipo de preguntas se
              repiten. Te diremos si el piloto con Dify tiene sentido.
            </p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-primary" href={ctaMail}>
              Quiero un piloto de bot SOP <span aria-hidden="true">↗</span>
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

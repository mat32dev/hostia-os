import type { Metadata } from 'next';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoEmbed from '@/components/VideoEmbed';
import { brand } from '@/data/content';

export const metadata: Metadata = {
  title: '¿Qué es un flujo de trabajo? Guía sencilla para pymes',
  description:
    'Explicación sencilla de qué es un flujo de trabajo, con ejemplos para bares, tiendas y pymes. Cómo diseñarlo en 5 pasos y cómo medirlo. Sin tecnicismos.',
  alternates: { canonical: '/que-es-un-flujo-de-trabajo/' },
};

const parts = [
  {
    title: 'El disparador',
    desc: 'Lo que pone el flujo de trabajo en marcha: una llamada, un WhatsApp, un pedido, una factura que vence o un formulario enviado.',
  },
  {
    title: 'Los pasos',
    desc: 'Lo que ocurre desde que empieza hasta que termina. Cuantos menos pasos, mejor.',
  },
  {
    title: 'El responsable',
    desc: 'Quién hace cada paso. Si todos son responsables, nadie lo es.',
  },
  {
    title: 'Las reglas',
    desc: 'Qué pasa si el cliente no contesta, si falta stock o si hay que pasar la conversación a una persona.',
  },
  {
    title: 'La medición',
    desc: 'Cómo sabes si funciona: tiempo de respuesta, conversión, errores, coste o satisfacción.',
  },
];

const examples = [
  {
    title: 'Reservas en un restaurante',
    before: 'El cliente llama, nadie coge, deja un WhatsApp y se pierde.',
    after: 'Entra la reserva, se comprueba la mesa, se confirma y se avisa al equipo.',
  },
  {
    title: 'Pedido por WhatsApp',
    before: 'Se apunta en un papel, se olvida y se prepara mal.',
    after: 'El pedido se registra, se envía a cocina, se cobra y se avisa al cliente.',
  },
  {
    title: 'Lead de una campaña',
    before: 'Llega el formulario y se responde dos días después.',
    after: 'Llega el lead, se cualifica, se agenda y se hace seguimiento.',
  },
  {
    title: 'Cobro pendiente',
    before: 'Se olvida la factura y se reclama tarde y mal.',
    after: 'Vence la factura, se avisa, se ofrece pago y se registra el resultado.',
  },
];

const steps = [
  {
    title: '1. Obsérvalo',
    desc: 'Durante una semana, apunta cómo se hace hoy. Sin cambiar nada. Verás dónde se pierde tiempo.',
  },
  {
    title: '2. Dibújalo',
    desc: 'Papel, post-its o una pizarra. Empieza, pasos y final. Si no cabe en una hoja, es demasiado largo.',
  },
  {
    title: '3. Simplifica',
    desc: 'Quita pasos, aprobaciones y herramientas que no aportan. La mitad de los problemas se van aquí.',
  },
  {
    title: '4. Asigna y decide',
    desc: 'Pon un responsable por paso y define qué pasa en los casos raros. Nada de “ya se verá”.',
  },
  {
    title: '5. Mide y ajusta',
    desc: 'Elige 2-3 números. Míralos cada semana. Si no mejoran, cambia el flujo de trabajo, no la herramienta.',
  },
];

const mistakes = [
  'Empezar por la herramienta y luego ver qué proceso encaja.',
  'Copiar el flujo de trabajo de otra empresa sin mirar el tuyo.',
  'No poner un responsable claro en cada paso.',
  'Automatizar un proceso que ya estaba mal diseñado.',
  'No medir nada y decidir por sensaciones.',
];

const faqs = [
  {
    q: '¿Necesito un software para tener un flujo de trabajo?',
    a: 'No. Un flujo de trabajo es una forma de organizar el trabajo. Puedes empezar con papel y WhatsApp. El software ayuda después, cuando el flujo de trabajo ya está claro.',
  },
  {
    q: '¿Qué diferencia hay entre proceso y flujo de trabajo?',
    a: 'Un proceso es el conjunto de actividades. Un flujo de trabajo es cómo se organizan, quién las hace y en qué orden. En la práctica, se usan casi como sinónimos.',
  },
  {
    q: '¿Cuánto tarda en diseñarse?',
    a: 'Un flujo de trabajo sencillo se puede mapear en una tarde. Implementarlo depende de si hay que integrar web, CRM, WhatsApp o pagos.',
  },
  {
    q: '¿Y si mi equipo no es técnico?',
    a: 'Mejor. Los flujos de trabajo se diseñan hablando con quien hace el trabajo, no con quien programa. La tecnología viene después.',
  },
  {
    q: '¿Por dónde empiezo?',
    a: 'Por el flujo de trabajo que más te duela: llamadas perdidas, pedidos mal apuntados o cobros tarde. Empieza por uno, no por cinco.',
  },
];

export default function QueEsUnFlujoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: '¿Qué es un flujo de trabajo? Guía sencilla para pymes',
        description:
          'Explicación sencilla de qué es un flujo de trabajo, con ejemplos y pasos para diseñarlo sin tecnicismos.',
        inLanguage: 'es-ES',
        datePublished: '2026-11-11',
        author: { '@type': 'Person', name: 'Jose Garcia' },
        publisher: {
          '@type': 'Organization',
          name: 'HosT.ia',
          url: 'https://hostia.solutions',
        },
        mainEntityOfPage:
          'https://hostia.solutions/que-es-un-flujo-de-trabajo/',
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: 'https://hostia.solutions/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '¿Qué es un flujo de trabajo?',
            item: 'https://hostia.solutions/que-es-un-flujo-de-trabajo/',
          },
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <section className="relative overflow-hidden pt-16 pb-12 sm:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-cyan-500/20 blur-3xl" />
          </div>
          <div className="container relative max-w-4xl">
            <a
              href="/"
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              ← Inicio
            </a>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              <Clock className="h-3.5 w-3.5" />
              Guía para pymes · 6 min de lectura
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              ¿Qué es un flujo de trabajo?
              <span className="block text-slate-400">
                Explicado sin tecnicismos.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
              Un flujo de trabajo es el camino que recorre algo desde que empieza
              hasta que termina: una reserva, un pedido, una factura o un cliente
              que pregunta. Si lo diseñas bien, tu negocio deja de depender de la
              memoria de quien está en la barra.
            </p>
          </div>
        </section>

        <section className="pb-12">
          <div className="container max-w-4xl">
            <div className="rounded-3xl border border-indigo-400/20 bg-indigo-500/10 p-7 sm:p-9">
              <div className="flex items-start gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-indigo-300" />
                <div>
                  <h2 className="font-display text-xl font-semibold text-white">
                    La definición corta
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Un flujo de trabajo es la secuencia de pasos, personas y
                    reglas que lleva una tarea desde que se pide hasta que se
                    entrega. No es una herramienta: es la forma en que se organiza
                    el trabajo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container max-w-4xl">
            <div className="eyebrow">Las 5 piezas</div>
            <h2 className="section-title">Todo flujo de trabajo tiene lo mismo</h2>
            <p className="section-subtitle">
              Si te falta una pieza, el flujo de trabajo se rompe o depende de alguien que
              lo recuerde.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {parts.map((part) => (
                <div
                  key={part.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {part.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {part.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/[0.02] py-12 sm:py-16">
          <div className="container max-w-4xl">
            <div className="eyebrow">Ejemplos</div>
            <h2 className="section-title">Así se ve en un negocio real</h2>
            <p className="section-subtitle">
              No hace falta ser una gran empresa. De hecho, cuanto más pequeño es
              el negocio, más se nota un flujo de trabajo mal diseñado.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {examples.map((ex) => (
                <div
                  key={ex.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-white">
                    {ex.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-500">
                    <span className="font-semibold text-slate-400">Antes:</span>{' '}
                    {ex.before}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    <span className="font-semibold text-emerald-400">
                      Con flujo de trabajo:
                    </span>{' '}
                    {ex.after}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container max-w-4xl">
            <div className="eyebrow">En vídeo</div>
            <h2 className="section-title">Un flujo de atención real</h2>
            <p className="section-subtitle">
              Así se ve un flujo de WhatsApp cuando el agente atiende, cualifica
              y pasa a una persona.
            </p>
            <div className="mt-8">
              <VideoEmbed
                videoId="540tfCP5-kU"
                caption="WhatsApp Business AI Agent: la guía 2026 · Get Hostia"
              />
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container max-w-4xl">
            <div className="eyebrow">Cómo diseñarlo</div>
            <h2 className="section-title">5 pasos, sin complicarte</h2>
            <div className="mt-8 space-y-4">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-indigo-400/20 bg-indigo-500/10 text-sm font-bold text-indigo-300">
                    {step.title.split('.')[0]}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {step.title.replace(/^\d+\.\s/, '')}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/[0.02] py-12 sm:py-16">
          <div className="container max-w-4xl">
            <div className="eyebrow">Errores comunes</div>
            <h2 className="section-title">Lo que suele salir mal</h2>
            <ul className="mt-8 space-y-3">
              {mistakes.map((mistake) => (
                <li
                  key={mistake}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container max-w-4xl">
            <div className="eyebrow">Cómo ayudamos</div>
            <h2 className="section-title">No empieces por la herramienta</h2>
            <p className="section-subtitle">
              En HosT.ia analizamos tu flujo de trabajo, lo simplificamos y después lo
              implementamos con web, CRM, campañas y agentes IA. Solo lo que se
              puede medir.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: 'Auditoría',
                  desc: 'Mapa del flujo de trabajo, puntos de fuga y KPIs.',
                  price: '490€',
                },
                {
                  title: 'Implementación',
                  desc: 'Web, CRM, campañas y automatización.',
                  price: 'desde 2.000€',
                },
                {
                  title: 'Optimización',
                  desc: 'Medición, ajustes y soporte continuo.',
                  price: 'desde 500€/mes',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
                  <p className="mt-3 text-sm font-semibold text-indigo-300">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/#contact" className="btn-primary">
                Analizar mi flujo de trabajo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/casos/" className="btn-secondary">
                Ver casos de éxito
              </a>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container max-w-4xl">
            <div className="eyebrow">Preguntas frecuentes</div>
            <h2 className="section-title">Dudas habituales</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="font-display text-base font-semibold text-white">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-slate-400">
              ¿Prefieres que lo veamos juntos? Escríbeme por{' '}
              <a
                href={brand.whatsappLink}
                className="text-emerald-400 hover:underline"
              >
                WhatsApp {brand.whatsapp}
              </a>{' '}
              o pide una llamada en{' '}
              <a href="/#contact" className="text-indigo-300 hover:underline">
                la página de contacto
              </a>
              .
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

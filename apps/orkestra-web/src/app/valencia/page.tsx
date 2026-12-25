import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Icon from '@/components/Icon';
import VideoEmbed from '@/components/VideoEmbed';
import { brand, capabilities, caseStudies } from '@/data/content';

export const metadata: Metadata = {
  title: 'Arquitectura de flujos de trabajo C2B y B2C en Valencia',
  alternates: { canonical: '/valencia/' },
  description:
    'Analizamos tu negocio y diseñamos flujos de trabajo medibles C2B/B2C en Valencia: captación, atención y operaciones con CRM, campañas y agentes IA. Sin herramientas de más.',
  keywords: [
    'arquitectura de flujos de trabajo Valencia',
    'flujos de trabajo C2B Valencia',
    'flujos de trabajo B2C Valencia',
    'automatización de procesos Valencia',
    'captación de leads Valencia',
    'atención al cliente Valencia',
    'CRM Valencia',
    'agentes IA Valencia',
    'pymes Valencia',
  ],
};

const localCases = caseStudies.filter((cs) => cs.location === 'Valencia');

const faqs = [
  {
    q: '¿Trabajáis solo con empresas de Valencia?',
    a: 'Tenemos la base en Valencia y trabajamos presencialmente con pymes de la ciudad y su área metropolitana. También atendemos proyectos en remoto en el resto de España.',
  },
  {
    q: '¿Qué incluye la auditoría de flujos de trabajo?',
    a: 'Mapeamos captación, atención y operaciones, detectamos puntos de fuga y definimos KPIs y roadmap. Sales con un plan claro para implementar o no.',
  },
  {
    q: '¿También os encargáis de la implementación?',
    a: 'Sí. Diseñamos y ejecutamos web, CRM, campañas, agentes IA e infraestructura. Todo conectado y medido.',
  },
  {
    q: '¿También montáis la infraestructura?',
    a: 'Sí. Nos encargamos del VPS, dominio, SSL, Nginx, base de datos, backups, monitorización y despliegues. Tu web o tienda queda en una infraestructura propia y mantenida.',
  },
];

const zones = [
  'Ruzafa',
  'El Carmen',
  'Eixample',
  'Malvarrosa',
  'Cabanyal',
  'Centro',
  'Extramurs',
  'Benimaclet',
  'Campanar',
  'Patraix',
  'Ciutat Vella',
];

export default function ValenciaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'HosT.ia — Arquitectura de flujos de trabajo C2B y B2C en Valencia',
    description:
      'Arquitectura de flujos de trabajo C2B/B2C en Valencia: auditoría, captación, atención y operaciones con CRM, campañas y agentes IA.',
    url: 'https://hostia.solutions/valencia/',
    image: 'https://hostia.solutions/og-image.png',
    telephone: '+34677659820',
    email: brand.email,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle Matías Perelló, 32',
      addressLocality: 'Valencia',
      postalCode: '46005',
      addressCountry: 'ES',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 39.4699,
      longitude: -0.3763,
    },
    areaServed: [
      { '@type': 'City', name: 'Valencia' },
      { '@type': 'AdministrativeArea', name: 'Comunitat Valenciana' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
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

        <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600/20 via-violet-600/20 to-cyan-500/20 blur-3xl" />
          </div>
          <div className="container relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              <MapPin className="h-3.5 w-3.5" />
              Valencia · Comunitat Valenciana
            </div>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Arquitectura de flujos de trabajo C2B y B2C en Valencia.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
              Analizamos tu negocio, diseñamos el flujo de trabajo y medimos cada paso.
              Captación, atención y operaciones para pymes de Valencia, con CRM,
              campañas y agentes IA. Sin herramientas de más.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/#contact" className="btn-primary">
                Analizar mis flujos de trabajo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/casos/" className="btn-secondary">
                Ver casos de éxito
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-500">
              <span>{brand.address}</span>
              <a href={brand.whatsappLink} className="text-emerald-400 hover:underline">
                {brand.whatsapp}
              </a>
              <a href={`mailto:${brand.email}`} className="hover:text-slate-300">
                {brand.email}
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="container">
            <div className="eyebrow">Servicios</div>
            <h2 className="section-title">
              Auditoría, captación, atención y operaciones
            </h2>
            <p className="section-subtitle max-w-2xl">
              Cuatro piezas conectadas. Un mismo flujo de trabajo, medido de punta a punta.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((cap) => (
                <div
                  key={cap.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                      <Icon name={cap.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {cap.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {cap.items.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="container max-w-4xl">
            <div className="eyebrow">En vídeo</div>
            <h2 className="section-title">Mira cómo funciona</h2>
            <p className="section-subtitle">
              Un ejemplo real de flujo de atención por WhatsApp, con contexto y
              escalado a persona.
            </p>
            <div className="mt-8">
              <VideoEmbed
                videoId="540tfCP5-kU"
                caption="WhatsApp Business AI Agent: la guía 2026 · Get Hostia"
              />
            </div>
          </div>
        </section>

        <section className="bg-white/[0.02] py-16 sm:py-20">
          <div className="container">
            <div className="eyebrow">Casos en Valencia</div>
            <h2 className="section-title">Proyectos que ya están en producción</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {localCases.map((cs) => (
                <a
                  key={cs.slug}
                  href={`/casos/${cs.slug}/`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-indigo-400/40"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {cs.sector}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">
                    {cs.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {cs.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300">
                    Ver caso <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="container grid gap-10 lg:grid-cols-2">
            <div>
              <div className="eyebrow">Zonas</div>
              <h2 className="section-title">Estamos cerca de tu negocio</h2>
              <p className="section-subtitle">
                Valencia capital y área metropolitana. Si tu pyme está en estas
                zonas, podemos vernos en persona.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {zones.map((zone) => (
                  <span
                    key={zone}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300"
                  >
                    {zone}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="eyebrow">FAQ local</div>
              <h2 className="section-title">Lo que nos preguntan en Valencia</h2>
              <div className="mt-6 space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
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
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="container">
            <div className="rounded-3xl border border-indigo-400/20 bg-indigo-500/10 p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                ¿Empezamos con tu pyme de Valencia?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                Cuéntanos qué necesitas y te proponemos estrategia, alcance y
                presupuesto en euros. Sin compromiso.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/#contact" className="btn-primary">
                  Pedir propuesta
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={brand.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  WhatsApp {brand.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

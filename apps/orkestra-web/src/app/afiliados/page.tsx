import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AffiliateForm from '@/components/AffiliateForm';
import { brand } from '@/data/content';
import { Check, BarChart3, Repeat, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Programa de Afiliados — Gana comisiones con HosT.ia',
  description:
    'Conviértete en afiliado de HosT.ia y gana hasta 20% de comisión recurrente por cada negocio que automatice con agentes de IA para WhatsApp, voz y soporte. Sin coste, sin riesgo.',
  alternates: { canonical: 'https://hostia.solutions/afiliados/' },
  openGraph: {
    title: 'Programa de Afiliados HosT.ia — gana 20% recurrente',
    description:
      'Recomienda agentes de IA para negocios y gana hasta 20% recurrente por cada cliente que se active. Sin coste y con dashboard en vivo.',
  },
};

const steps = [
  { n: '01', t: 'Solicita el acceso', d: 'Rellena el formulario con tu web/canal y cómo piensas promocionar HosT.ia. Revisamos tu solicitud en menos de 48h.' },
  { n: '02', t: 'Consigue tu enlace único', d: 'Al aprobarte te damos tu enlace de afiliado y un panel para seguir tus clicks, clientes y comisiones en tiempo real.' },
  { n: '03', t: 'Recomienda y gana', d: 'Comparte tu enlace. Cuando un negocio se activa con HosT.ia, cobras tu comisión — y la sigues cobrando cada mes mientras el cliente siga con nosotros.' },
];

const tiers = [
  { pct: '15%', name: 'Afiliado', req: 'Cualquier alta', desc: 'Comisión recurrente del 15% sobre agentes gestionados durante 12 meses, más 5% de la implementación inicial.' },
  { pct: '20%', name: 'Partner avanzado', req: '3+ clientes primeros', desc: 'Comisión recurrente del 20% + 7% de implementación + soporte prioritario y material de marca co-branding.' },
];

export default function Afiliados() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container">
          {/* Hero */}
          <div className="max-w-3xl">
            <p className="eyebrow">Programa de afiliados</p>
            <h1 className="section-title">
              Gana hasta <span className="gradient-text">20% recurrente</span> por recomendar agentes de IA
            </h1>
            <p className="section-subtitle">
              Cada negocio en tu red usa WhatsApp, tiene clientes que llaman y pierde dinero por no responder.
              Recomiéndale un agente de HosT.ia y gana comisiones <strong>cada mes</strong> — no solo una vez.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#formulario" className="btn-primary">Solicitar acceso →</a>
              <a href="/#services" className="btn-secondary">Ver qué ofrecemos</a>
            </div>
          </div>

          {/* Métricas */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { v: '20%', l: 'comisión recurrente máxima' },
              { v: '12 meses', l: 'de comisiones por cada cliente' },
              { v: '2.000€–50.000€', l: 'de ticket medio de implementación' },
            ].map((m) => (
              <div key={m.l} className="glass rounded-2xl p-8">
                <div className="font-display text-5xl font-black gradient-text">{m.v}</div>
                <div className="mt-3 text-sm text-slate-400">{m.l}</div>
              </div>
            ))}
          </div>

          {/* Cómo funciona */}
          <div className="mt-20">
            <h2 className="section-title">Cómo funciona</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="glass rounded-2xl p-8">
                  <div className="font-display text-3xl font-black text-indigo-400">{s.n}</div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Comisiones */}
          <div className="mt-20">
            <h2 className="section-title">Estructura de comisiones</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {tiers.map((t) => (
                <div key={t.name} className="glass rounded-2xl p-8">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-6xl font-black gradient-text">{t.pct}</span>
                    <span className="font-display text-xl font-bold text-white">{t.name}</span>
                  </div>
                  <div className="mt-2 inline-block rounded-full border border-indigo-400/40 px-3 py-0.5 text-xs text-indigo-300">{t.req}</div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{t.desc}</p>
                </div>
              ))}
            </div>

            {/* Ventajas */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { i: Repeat, t: 'Comisión recurrente', d: 'Cobras cada mes mientras el cliente siga con HosT.ia.' },
                { i: BarChart3, t: 'Panel en vivo', d: 'Sigue clicks, conversiones y comisiones en tiempo real.' },
                { i: Zap, t: 'Fácil de vender', d: 'El demo muestra el agente trabajando en 5 minutos.' },
                { i: Check, t: 'Sin coste ni riesgo', d: 'Entras gratis. Solo ganas cuando tu cliente se activa.' },
              ].map((v) => (
                <div key={v.t} className="glass rounded-2xl p-6">
                  <v.i className="h-8 w-8 text-indigo-400" />
                  <h4 className="mt-4 font-display text-lg font-bold text-white">{v.t}</h4>
                  <p className="mt-2 text-sm text-slate-400">{v.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario */}
          <div id="formulario" className="mt-20 glass rounded-3xl p-10">
            <h2 className="section-title">Solicita tu acceso de afiliado</h2>
            <p className="section-subtitle">
              Cuéntanos a quién vas a recombar HosT.ia. Te respondemos en menos de 48h con tu enlace y tu panel.
            </p>
                        <AffiliateForm />
            <p className="mt-4 text-center text-xs text-slate-500">
              ¿Dudas? Escríbenos a <a href={`mailto:${brand.email}`} className="text-indigo-400 hover:underline">{brand.email}</a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
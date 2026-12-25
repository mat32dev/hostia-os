import { ArrowRight, BarChart3, MessageCircle, Search, Target } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: '1. Analizamos',
    desc: 'Canales, datos y procesos. Dónde se pierde y qué se puede medir.',
  },
  {
    icon: Target,
    title: '2. Diseñamos',
    desc: 'Arquitectura del flujo de trabajo C2B/B2C: captación, cualificación y conversión.',
  },
  {
    icon: MessageCircle,
    title: '3. Ejecutamos',
    desc: 'Web, CRM, campañas y agentes IA conectados en un mismo flujo de trabajo.',
  },
  {
    icon: BarChart3,
    title: '4. Medimos',
    desc: 'KPIs por paso, atribución e informes. Iteramos con datos.',
  },
];

export default function FlowArchitecture() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow">Arquitectura de flujos de trabajo</div>
          <h2 className="section-title">
            C2B y B2C: del primer contacto a la medición
          </h2>
          <p className="section-subtitle mx-auto">
            No montamos piezas sueltas. Diseñamos el recorrido completo y lo
            conectamos con datos.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {step.desc}
                </p>
                {i < steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 text-slate-600 md:block" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            C2B
          </span>
          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
            B2C
          </span>
        </div>
        <div className="mt-6 text-center">
          <a
            href="/que-es-un-flujo-de-trabajo/"
            className="text-sm font-medium text-indigo-300 transition-colors hover:text-indigo-200"
          >
            ¿Qué es un flujo de trabajo? Guía para pymes →
          </a>
        </div>
      </div>
    </section>
  );
}

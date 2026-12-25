import { ArrowRight, MapPin } from 'lucide-react';

export default function LocalValencia() {
  return (
    <section className="py-10 sm:py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                <MapPin className="h-3.5 w-3.5" />
                Valencia
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                Arquitectura de flujos de trabajo C2B / B2C en Valencia
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Analizamos tu captación y atención, diseñamos el flujo de trabajo y lo
                medimos con CRM, campañas y agentes IA. Si estás en Ruzafa, El
                Carmen, Malvarrosa o el centro, hablamos.
              </p>
            </div>
            <a
              href="/valencia/"
              className="btn-secondary shrink-0 self-start lg:self-center"
            >
              Ver flujos de trabajo en Valencia
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

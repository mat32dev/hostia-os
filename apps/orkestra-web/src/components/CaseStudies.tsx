import { ArrowUpRight } from 'lucide-react';
import { caseStudies } from '@/data/content';

export default function CaseStudies() {
  return (
    <section id="casos" className="py-20 sm:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="eyebrow">Casos de éxito</div>
          <h2 className="section-title">
            Proyectos reales, con estrategia y medición
          </h2>
          <p className="section-subtitle mx-auto">
            E-commerce, marketplaces, SaaS y webs de eventos. El flujo de trabajo, el stack
            y la infraestructura detrás de cada uno.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {caseStudies.map((cs) => (
            <a
              key={cs.slug}
              href={`/casos/${cs.slug}/`}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all hover:border-indigo-400/40 hover:bg-white/[0.05]"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${cs.accent}`} />
              <div className="p-7">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <span>{cs.sector}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 tracking-normal">
                    {cs.model}
                  </span>
                  <span className="ml-auto font-normal tracking-normal">
                    {cs.location}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                  {cs.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {cs.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cs.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 transition-colors group-hover:text-indigo-200">
                  Ver caso
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

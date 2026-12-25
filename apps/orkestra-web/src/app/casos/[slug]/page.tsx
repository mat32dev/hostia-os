import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VideoEmbed from '@/components/VideoEmbed';
import { caseStudies } from '@/data/content';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const cs = caseStudies.find((c) => c.slug === params.slug);
  if (!cs) return {};
  return {
    title: `${cs.name} · Caso de éxito`,
    description: cs.summary,
  };
}

export default function CasoPage({ params }: Props) {
  const cs = caseStudies.find((c) => c.slug === params.slug);
  if (!cs) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="relative overflow-hidden pt-16 pb-12 sm:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <div className={`absolute left-1/2 top-0 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r ${cs.accent} opacity-10 blur-3xl`} />
          </div>
          <div className="container relative">
            <a
              href="/casos/"
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              ← Casos de éxito
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-slate-500">
              <span>{cs.sector}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 tracking-normal">
                {cs.model}
              </span>
              <span>·</span>
              <span>{cs.location}</span>
            </div>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
              {cs.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
              {cs.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={cs.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Ver {cs.domain}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="/#contact" className="btn-secondary">
                Quiero algo así
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <h2 className="font-display text-xl font-semibold text-white">
                El reto
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {cs.challenge}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <h2 className="font-display text-xl font-semibold text-white">
                La estrategia
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {cs.strategy}
              </p>
            </div>
          </div>
        </section>

        <section className="pb-12 sm:pb-16">
          <div className="container grid gap-10 lg:grid-cols-2">
            <div>
              <div className="eyebrow">Stack e infraestructura</div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                Con qué está construido
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {cs.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="eyebrow">Resultados</div>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                Qué conseguimos
              </h2>
              <ul className="mt-5 space-y-3">
                {cs.results.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {result}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {cs.slug === 'gethostia' && (
          <section className="pb-12 sm:pb-16">
            <div className="container max-w-4xl">
              <div className="eyebrow">En vídeo</div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                La infraestructura detrás
              </h2>
              <div className="mt-6">
                <VideoEmbed
                  videoId="G0IMWhQDyEY"
                  caption="Por qué tener tu propio VPS · Caso HosT.ia"
                />
              </div>
            </div>
          </section>
        )}

        <section className="pb-20">
          <div className="container">
            <div className="rounded-3xl border border-indigo-400/20 bg-indigo-500/10 p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                ¿Tienes un proyecto parecido?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                Cuéntanos qué necesitas y te decimos cómo lo abordaríamos:
                estrategia, stack, plazos y presupuesto en euros.
              </p>
              <a href="/#contact" className="btn-primary mt-6">
                Hablar con HosT.ia
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

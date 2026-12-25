import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudies from '@/components/CaseStudies';

export const metadata: Metadata = {
  title: 'Casos de éxito',
  description:
    'Proyectos reales de HosT.ia: e-commerce, marketplaces, SaaS y webs de eventos. Estrategia, stack e infraestructura de cada caso.',
  alternates: { canonical: 'https://hostia.solutions/casos/' },
};

export default function CasosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="pt-16 pb-2 sm:pt-24">
          <div className="container">
            <div className="eyebrow">Casos de éxito</div>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Proyectos reales, con estrategia y medición.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
              No hacemos presentaciones: construimos y mantenemos productos en
              producción. Estos son algunos de los proyectos en los que hemos
              trabajado, con la estrategia y el stack que hay detrás.
            </p>
          </div>
        </section>
        <CaseStudies />
      </main>
      <Footer />
    </>
  );
}

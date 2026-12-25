import type { Metadata } from 'next';
import { SuperagentShell } from '@/components/SuperagentShell';

export const metadata: Metadata = {
  title: {
    absolute:
      'Página no encontrada (404) | HosT.ia · Superagent Solutions',
  },
  description:
    'La página solicitada no existe. Vuelve al inicio de HosT.ia · Superagent Solutions.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SuperagentShell>
      <section className="page-hero">
        <div className="wrap narrow">
          <p className="eyebrow">Error 404</p>
          <h1>
            Esta página no existe. La buena noticia: el camino de vuelta sí.
          </h1>
          <p className="lead">
            Puede que el enlace sea antiguo o que hayamos movido algo. Desde
            aquí puedes ir al inicio, ver los servicios o escribirnos.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/">
              Volver al inicio
            </a>
            <a className="btn btn-secondary" href="/precios/">
              Ver servicios y precios
            </a>
          </div>
        </div>
      </section>
    </SuperagentShell>
  );
}

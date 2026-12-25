'use client';

import { useState } from 'react';
import '@/styles/superagent.css';
import {
  SA_EMAIL,
  SA_WA,
  SA_REPO,
  SA_ISSUE,
  saMailto,
} from '@/data/superagent';

export type ActiveNav = 'home' | 'audit' | 'dify' | 'pricing' | 'guide' | '';

const NAV_ITEMS: { label: string; href: string; key: ActiveNav }[] = [
  { label: 'Inicio', href: '/', key: 'home' },
  { label: 'Auditoría SEO + IA', href: '/auditoria-seo-ia/', key: 'audit' },
  { label: 'Bot SOP', href: '/dify-bot-sop/', key: 'dify' },
  { label: 'Precios', href: '/precios/', key: 'pricing' },
  { label: 'Guía ChatGPT', href: '/como-aparecer-en-chatgpt/', key: 'guide' },
  { label: 'Casos', href: '/casos/', key: '' },
  { label: 'Blog', href: '/blog/', key: '' },
];

export function SuperagentShell({
  active = '',
  children,
}: {
  active?: ActiveNav;
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const diagMail = saMailto(
    'Solicitud de mini-diagnóstico gratuito — HosT.ia Solutions',
    'Hola,\n\nWeb a revisar: \nSector y ciudad: \nServicio que me interesa (Auditoría SEO+IA / Bot SOP Dify / Precios Scrapling / No lo sé aún): \nObjetivo a 90 días: \n'
  );

  return (
    <div className="sa-shell">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div className="topbar" aria-label="Información del sitio">
        <div className="wrap">
          <span>
            <i className="pulse-dot" aria-hidden="true" />
            Ofertas de lanzamiento · sin pago online · Valencia / remoto
          </span>
          <span>Open source por dentro · criterio humano por fuera</span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap header-inner">
          <a
            className="brand"
            href="/"
            aria-label="HosT.ia · Superagent Solutions, inicio"
          >
            <span className="brand-mark" aria-hidden="true">
              SA/
            </span>
            <span className="brand-name">
              host.ia <span>/ superagent solutions</span>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>
          <nav
            className={`site-nav${menuOpen ? ' is-open' : ''}`}
            id="site-nav"
            aria-label="Navegación principal"
            onClick={() => setMenuOpen(false)}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={
                  active && item.key === active ? 'page' : undefined
                }
              >
                {item.label}
              </a>
            ))}
            <span className="header-cta">
              <a className="btn btn-primary btn-sm" href={diagMail}>
                Solicitar diagnóstico <span aria-hidden="true">↗</span>
              </a>
            </span>
          </nav>
        </div>
      </header>

      <main id="contenido">{children}</main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <a
                className="brand"
                href="/"
                aria-label="HosT.ia · Superagent Solutions, inicio"
              >
                <span className="brand-mark" aria-hidden="true">
                  SA/
                </span>
                <span className="brand-name">
                  host.ia <span>/ superagent solutions</span>
                </span>
              </a>
              <p>
                Auditorías SEO con visibilidad en IA y automatizaciones
                prácticas para pymes de servicios. Menos dashboard; más
                decisiones.
              </p>
              <p className="small">
                HosT.ia Solutions · Valencia, España (
                <a href={`mailto:${SA_EMAIL}`}>{SA_EMAIL}</a> ·{' '}
                <a href={SA_WA} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                ). No estamos afiliados a Corey Ganim, OpenSEO, Dify, Scrapling
                ni a las marcas citadas.
              </p>
            </div>

            <div className="footer-col">
              <h4>Servicios</h4>
              <ul>
                <li>
                  <a href="/auditoria-seo-ia/">Auditoría SEO + IA</a>
                </li>
                <li>
                  <a href="/dify-bot-sop/">Bot de SOP con Dify</a>
                </li>
                <li>
                  <a href="/scrapling-informe-precios/">Informe de precios</a>
                </li>
                <li>
                  <a href="/precios/">Precios de lanzamiento</a>
                </li>
                <li>
                  <a href="/neo-saas/">Neo-SaaS ad hoc</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Recursos y Ecosistema</h4>
              <ul>
                <li>
                  <a href="/como-aparecer-en-chatgpt/">
                    Cómo aparecer en ChatGPT
                  </a>
                </li>
                <li>
                  <a href="/#entregable">Entregable de ejemplo</a>
                </li>
                <li>
                  <a href="/#preguntas">Preguntas frecuentes</a>
                </li>
                <li>
                  <a href="/casos/">Casos en producción</a>
                </li>
                <li>
                  <a href="/blog/">Blog</a>
                </li>
                <li>
                  <a href="/ecosistema/">Mapa del ecosistema</a>
                </li>
                <li>
                  <a
                    href="https://gethostia.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    gethostia.com (Hostelería) ↗
                  </a>
                </li>
                <li>
                  <a href="/llms.txt">Resumen para agentes (llms.txt)</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Transparencia</h4>
              <ul>
                <li>
                  <a href="/privacidad/">Privacidad</a>
                </li>
                <li>
                  <a href="/terminos/">Términos</a>
                </li>
                <li>
                  <a href="/aviso-legal/">Aviso legal</a>
                </li>
                <li>
                  <a href={diagMail}>Solicitar diagnóstico ↗</a>
                </li>
                <li>
                  <a
                    href={SA_ISSUE}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir solicitud en GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={SA_REPO}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Archivo open-source ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © 2026 HosT.ia Solutions (Superagent Solutions) · Hecho en
              Valencia, España para negocios hispanohablantes.
            </span>
            <span>
              Precios de lanzamiento · Sin garantía de posiciones · Analítica
              sin cookies (Umami)
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { name: string; path?: string }[];
}) {
  return (
    <nav className="breadcrumb" aria-label="Migas de pan">
      <a href="/">Inicio</a>
      {items.map((item, idx) => (
        <span key={idx}>
          {' '}
          <span aria-hidden="true">/</span>{' '}
          {item.path ? (
            <a href={item.path}>{item.name}</a>
          ) : (
            <span aria-current="page">{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function FaqAccordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  return (
    <div className="faq">
      {items.map((item, idx) => (
        <details key={idx} open={idx === 0}>
          <summary>{item.q}</summary>
          <div className="faq-answer">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

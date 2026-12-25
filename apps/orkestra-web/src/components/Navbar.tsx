import { nav } from '@/data/content';

export default function Navbar() {
  return (
    <header className="v-nav">
      <div className="v-nav-inner">
        <a href="/" className="v-logo" aria-label="hostia.solutions">
          host<b>.</b>ia
          <span className="v-badge">web &amp; app dev</span>
        </a>
        <nav className="v-links" aria-label="Navegación">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a href="/#contact" className="v-cta">
          Hablemos
        </a>
      </div>
    </header>
  );
}

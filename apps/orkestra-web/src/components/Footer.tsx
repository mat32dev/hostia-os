import { brand, footer, productLinks } from '@/data/content';

export default function Footer() {
  return (
    <footer className="v-footer">
      <div className="v-footer-inner">
        <div className="v-footer-brand">
          <a href="/" className="v-logo">
            host<b>.</b>ia
          </a>
          <p>{brand.tagline}.</p>
          <p>{brand.address}</p>
          <p>
            <a href={brand.whatsappLink} target="_blank" rel="noopener noreferrer">
              WhatsApp {brand.whatsapp}
            </a>
          </p>
          <p>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </p>
        </div>

        {footer.columns.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4>Productos</h4>
          <ul>
            {productLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="v-footer-bottom">
        <span>
          © {new Date().getFullYear()} {brand.name}
        </span>
        <span>html a mano · sin florituras</span>
      </div>
    </footer>
  );
}

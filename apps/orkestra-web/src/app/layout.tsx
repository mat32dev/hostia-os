import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { brand, faq } from '@/data/content';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const space = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://hostia.solutions/#organization',
      name: 'HosT.ia',
      url: 'https://hostia.solutions',
      email: brand.email,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+34677659820',
        contactType: 'ventas',
        areaServed: 'España y LATAM',
        availableLanguage: ['Spanish', 'English'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://hostia.solutions/#website',
      url: 'https://hostia.solutions',
      name: 'HosT.ia — Agentes de IA autónomos para tu negocio',
      publisher: { '@id': 'https://hostia.solutions/#organization' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://hostia.solutions/#faq',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hostia.solutions'),
  title: {
    default: 'HosT.ia — Agentes de IA autónomos para tu negocio',
    template: '%s · HosT.ia',
  },
  description:
    'HosT.ia es la primera agencia de servicios de IA totalmente autónomos. Despliega agentes de ventas, soporte, voz y WhatsApp que gestionan las operaciones de tu negocio 24/7 — en menos de 30 días.',
  keywords: [
    'agentes de IA',
    'WhatsApp Business API',
    'agentes de voz IA',
    'atención al cliente con IA',
    'agencia de IA autónoma',
    'automatización con IA para negocio',
    'IA conversacional',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'HosT.ia',
    title: 'HosT.ia — Agentes de IA autónomos para tu negocio',
    description:
      'Agentes de IA de ventas, soporte, voz y WhatsApp que gestionan las operaciones de tu negocio 24/7 — desplegados en menos de 30 días.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HosT.ia — Agentes de IA autónomos para tu negocio',
    description: 'Agentes de IA de ventas, soporte, voz y WhatsApp que gestionan tu negocio 24/7.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${space.variable}`}>
      <body className="font-sans">
        <script
          async
          src="https://stats.mat32.com/script.js"
          data-website-id="1488c53f-f94a-49b4-94c1-9177cdd34268"
          data-domains="hostia.solutions"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

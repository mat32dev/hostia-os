import type { Metadata } from 'next';
import { DM_Sans, Syne } from 'next/font/google';
import { brand } from '@/data/content';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '600', '700', '800'],
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://hostia.solutions/#organization',
      name: 'HosT.ia Solutions',
      alternateName: [
        'Superagent Solutions',
        'hostia.solutions',
        'HosT.ia Studio',
      ],
      legalName: 'Raretraxxx Beat, S.L.',
      url: 'https://hostia.solutions/',
      logo: 'https://hostia.solutions/assets/favicon.svg',
      image: 'https://hostia.solutions/assets/og.png',
      email: brand.email,
      telephone: '+34677659820',
      description:
        'Auditorías SEO con visibilidad en IA (ChatGPT y buscadores), bot de SOP con Dify, seguimiento de precios con Scrapling y software Neo-SaaS ad hoc para pymes de servicios.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Calle Matías Perelló, 32',
        addressLocality: 'Valencia',
        postalCode: '46005',
        addressCountry: 'ES',
      },
      areaServed: [
        { '@type': 'City', name: 'Valencia' },
        { '@type': 'AdministrativeArea', name: 'Comunitat Valenciana' },
        { '@type': 'Country', name: 'España' },
        { '@type': 'Place', name: 'Hispanoamérica' },
      ],
      sameAs: [
        'https://gethostia.com/',
        'https://lab.hostia.solutions/',
        'https://mat32dev.github.io/',
        'https://github.com/mat32dev/mat32dev.github.io',
        'https://www.youtube.com/@hostia-solutions',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+34677659820',
        email: brand.email,
        contactType: 'sales',
        areaServed: 'España y LATAM',
        availableLanguage: ['es', 'en'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://hostia.solutions/#website',
      url: 'https://hostia.solutions/',
      name: 'HosT.ia · Superagent Solutions',
      inLanguage: 'es-ES',
      publisher: { '@id': 'https://hostia.solutions/#organization' },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://hostia.solutions'),
  title: {
    default:
      'Auditoría SEO + visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
    template: '%s · HosT.ia Solutions',
  },
  description:
    'Auditorías SEO con visibilidad en ChatGPT y automatizaciones open source para pymes de servicios. Precios claros, método medible y sin promesas de puesto uno.',
  keywords: [
    'auditoría SEO',
    'auditoría SEO local',
    'visibilidad en IA',
    'cómo aparecer en ChatGPT',
    'AEO',
    'GEO',
    'bot de SOP con Dify',
    'chatbot interno para empresas',
    'seguimiento de precios competencia',
    'Scrapling',
    'OpenSEO',
    'Neo-SaaS ad hoc',
    'Valencia',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/assets/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://hostia.solutions/',
    siteName: 'HosT.ia · Superagent Solutions',
    title:
      'Auditoría SEO + visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
    description:
      'Auditorías SEO con visibilidad en ChatGPT y automatizaciones open source para pymes de servicios. Precios claros, método medible y sin promesas de puesto uno.',
    images: [
      {
        url: 'https://hostia.solutions/assets/og.png',
        width: 1200,
        height: 630,
        alt: 'HosT.ia · Superagent Solutions. Auditorías SEO con visibilidad en IA.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Auditoría SEO + visibilidad en IA para pymes | HosT.ia · Superagent Solutions',
    description:
      'Auditorías SEO con visibilidad en ChatGPT y automatizaciones open source para pymes de servicios. Precios claros y método medible.',
    images: ['https://hostia.solutions/assets/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${syne.variable}`}>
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
        <WhatsAppFloat />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog de SEO, visibilidad en IA y agentes autónomos',
  description:
    'Guías prácticas sobre cómo aparecer en ChatGPT, auditoría SEO, agentes de WhatsApp y voz, DeepSeek Harness y software Neo-SaaS ad hoc — escritas por el equipo de HosT.ia Solutions.',
  alternates: { canonical: 'https://hostia.solutions/blog/' },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://hostia.solutions/blog/',
    siteName: 'HosT.ia · Superagent Solutions',
    title: 'Blog de SEO, visibilidad en IA y agentes autónomos | HosT.ia Solutions',
    description:
      'Guías prácticas sobre cómo aparecer en ChatGPT, auditoría SEO, agentes de WhatsApp y voz y Neo-SaaS ad hoc.',
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

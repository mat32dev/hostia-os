import type { MetadataRoute } from 'next';
import { posts } from '@/data/posts';
import { caseStudies } from '@/data/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://hostia.solutions';
  const today = new Date();
  const neoDate = new Date('2026-12-21T17:20:00.000Z');
  const legalDate = new Date('2026-08-16T00:00:00.000Z');

  return [
    {
      url: `${base}/`,
      lastModified: today,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${base}/auditoria-seo-ia/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${base}/dify-bot-sop/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${base}/scrapling-informe-precios/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${base}/precios/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${base}/como-aparecer-en-chatgpt/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/neo-saas/`,
      lastModified: neoDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/neo-saas/lens/`,
      lastModified: neoDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/neo-saas/memory/`,
      lastModified: neoDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/neo-saas/watch/`,
      lastModified: neoDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/ecosistema/`,
      lastModified: neoDate,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/casos/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/valencia/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/que-es-un-flujo-de-trabajo/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/blog/`,
      lastModified: today,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${base}/blog/neo-saas-adhoc-que-es/`,
      lastModified: neoDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/blog/como-aparecer-en-chatgpt/`,
      lastModified: neoDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${base}/afiliados/`,
      lastModified: today,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...caseStudies.map((cs) => ({
      url: `${base}/casos/${cs.slug}/`,
      lastModified: today,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${base}/privacidad/`,
      lastModified: legalDate,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${base}/terminos/`,
      lastModified: legalDate,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${base}/aviso-legal/`,
      lastModified: legalDate,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}

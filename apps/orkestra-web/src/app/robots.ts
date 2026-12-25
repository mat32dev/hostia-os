import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: [
      'https://hostia.solutions/sitemap.xml',
      'https://hostia.solutions/video-sitemap.xml',
    ],
  };
}

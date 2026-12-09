import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://kamal-portfolio-one-beta.vercel.app/',
      lastModified: new Date('2026-12-09'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}

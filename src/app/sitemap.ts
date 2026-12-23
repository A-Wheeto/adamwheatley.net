import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://adamwheatley.net',
      lastModified: new Date('2026-05-08'),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://adamwheatley.net/about',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://adamwheatley.net/projects/clipdin',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://adamwheatley.net/projects/teachcomputing',
      lastModified: new Date('2026-12-23'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://adamwheatley.net/projects',
      lastModified: new Date('2026-05-08'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}

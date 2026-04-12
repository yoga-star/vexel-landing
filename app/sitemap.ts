import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.vexelmedia.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/work', '/services', '/about', '/contact'];
  const now = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}

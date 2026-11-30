import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site-config';

const routes = ['', '/menu', '/gallery', '/mobile-bar', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}

import type { MetadataRoute } from 'next';
import { navItems, siteConfig } from '@/content/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, '');

  return navItems.map((item) => ({
    url: `${base}${item.href === '/' ? '' : item.href}`,
    lastModified: new Date('2026-11-22'),
    changeFrequency: 'monthly',
    priority: item.href === '/' ? 1 : 0.7,
  }));
}

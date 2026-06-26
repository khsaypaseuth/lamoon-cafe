import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { locales } from '@/i18n/routing';

const paths = ['', '/about', '/menu', '/branches', '/gallery', '/promotions', '/reservation', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const path of paths) {
      entries.push({
        url: `${site.url}/${locale}${path}`,
        changeFrequency: 'weekly',
        priority: path === '' ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${site.url}/${l}${path}`])
          ),
        },
      });
    }
  }
  return entries;
}

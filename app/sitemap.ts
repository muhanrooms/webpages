import type { MetadataRoute } from 'next';
import { areas, locales, spots } from '@/lib/content';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({ url: `${SITE_URL}/${locale}`, changeFrequency: 'weekly', priority: 1 });

    for (const area of areas) {
      entries.push({
        url: `${SITE_URL}/${locale}/areas/${area.id}`,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }

    for (const spot of spots) {
      entries.push({
        url: `${SITE_URL}/${locale}/spots/${spot.slug}`,
        lastModified: new Date(spot.asOf),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  return entries;
}

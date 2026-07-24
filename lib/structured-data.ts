import type { Locale, Spot } from './content';
import { formatPrice } from './format';
import { SITE_URL } from './seo';

// address and structured openingHours are intentionally omitted: Spot has no
// structured street address or day-by-day hours field. Adding these requires
// real content data entry, not invented values (see PRD.md), so full
// rich-result eligibility stays blocked on that until it's done. `image` is
// included when present since spots may now carry hosted photos.
export function buildSpotJsonLd(spot: Spot, locale: Locale): Record<string, unknown> {
  const base = {
    '@context': 'https://schema.org',
    name: spot.title[locale],
    description: spot.excerpt[locale],
    url: `${SITE_URL}/${locale}/spots/${spot.slug}`,
    hasMap: spot.googleMapsUrl,
    priceRange: formatPrice(spot.priceRange),
    ...(spot.images?.[0] ? { image: `${SITE_URL}${spot.images[0]}` } : {}),
  };

  return spot.type === 'food'
    ? { ...base, '@type': 'Restaurant', servesCuisine: spot.category }
    : { ...base, '@type': 'TouristAttraction' };
}

import type { Locale, Spot } from './content';
import { formatPrice } from './format';
import { SITE_URL } from './seo';

// address, openingHours, and image are intentionally omitted: Spot has no
// structured address or day-by-day hours, and photos are link-out only
// (see PRD.md). Adding these requires real content data entry, not invented
// values, so full rich-result eligibility stays blocked until that's done.
export function buildSpotJsonLd(spot: Spot, locale: Locale): Record<string, unknown> {
  const base = {
    '@context': 'https://schema.org',
    name: spot.title[locale],
    description: spot.excerpt[locale],
    url: `${SITE_URL}/${locale}/spots/${spot.slug}`,
    hasMap: spot.googleMapsUrl,
    priceRange: formatPrice(spot.priceRange),
  };

  return spot.type === 'food'
    ? { ...base, '@type': 'Restaurant', servesCuisine: spot.category }
    : { ...base, '@type': 'TouristAttraction' };
}

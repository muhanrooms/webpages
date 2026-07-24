import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SpotInfoBox from '@/components/SpotInfoBox';
import { getAreaById, getSpotBySlug, isLocale, spots } from '@/lib/content';
import { localizedAlternates, ogLocaleMap } from '@/lib/seo';
import { buildSpotJsonLd } from '@/lib/structured-data';

export function generateStaticParams() {
  return spots.map((spot) => ({ slug: spot.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const spot = getSpotBySlug(slug);
  if (!spot) return {};

  const pathSuffix = `/spots/${slug}`;

  return {
    title: spot.title[locale],
    description: spot.excerpt[locale],
    alternates: localizedAlternates(locale, pathSuffix),
    openGraph: {
      title: spot.title[locale],
      description: spot.excerpt[locale],
      type: 'website',
      locale: ogLocaleMap[locale],
      siteName: 'Seoul Bites & Sights',
      url: pathSuffix,
      ...(spot.images?.[0] ? { images: [spot.images[0]] } : {}),
    },
  };
}

export default async function SpotDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const spot = getSpotBySlug(slug);
  if (!spot) notFound();

  const area = getAreaById(spot.area);

  return (
    <main className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSpotJsonLd(spot, locale)) }}
      />
      <Link href={`/${locale}/areas/${spot.area}`}>← Back to {area?.name[locale] ?? spot.area}</Link>

      {spot.images?.[0] && (
        <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: 12, overflow: 'hidden', margin: '16px 0' }}>
          <Image
            src={spot.images[0]}
            alt={spot.title[locale]}
            fill
            sizes="(max-width: 960px) 100vw, 960px"
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
      )}

      <h1>{spot.title[locale]}</h1>
      <p style={{ color: 'var(--color-muted)' }}>
        {spot.type === 'food' ? 'Food' : 'Attraction'} · {area?.name[locale] ?? spot.area}
      </p>
      <p>{spot.excerpt[locale]}</p>

      <SpotInfoBox spot={spot} />
    </main>
  );
}

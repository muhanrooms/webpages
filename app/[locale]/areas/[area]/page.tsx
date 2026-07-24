import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SpotCard from '@/components/SpotCard';
import SpotTypeFilter from '@/components/SpotTypeFilter';
import { areas, getAreaById, getSpotsByArea, isLocale, type SpotType } from '@/lib/content';
import { localizedAlternates, ogLocaleMap } from '@/lib/seo';

export function generateStaticParams() {
  return areas.map((area) => ({ area: area.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; area: string }>;
}): Promise<Metadata> {
  const { locale, area: areaId } = await params;
  if (!isLocale(locale)) return {};

  const area = getAreaById(areaId);
  if (!area) return {};

  const pathSuffix = `/areas/${areaId}`;

  return {
    title: area.name[locale],
    description: area.description[locale],
    alternates: localizedAlternates(locale, pathSuffix),
    openGraph: {
      title: area.name[locale],
      description: area.description[locale],
      type: 'website',
      locale: ogLocaleMap[locale],
      siteName: 'Seoul Bites & Sights',
      url: pathSuffix,
    },
  };
}

export default async function AreaFeedPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; area: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  const { locale, area: areaId } = await params;
  const { type } = await searchParams;

  if (!isLocale(locale)) notFound();

  const area = getAreaById(areaId);
  if (!area) notFound();

  const activeType: SpotType | 'all' = type === 'food' || type === 'attraction' ? type : 'all';
  const allSpots = getSpotsByArea(areaId);
  const spots = activeType === 'all' ? allSpots : allSpots.filter((spot) => spot.type === activeType);

  return (
    <main className="container">
      <Link href={`/${locale}`}>← Back to areas</Link>
      <h1>{area.name[locale]}</h1>
      <p>{area.description[locale]}</p>

      <SpotTypeFilter basePath={`/${locale}/areas/${areaId}`} activeType={activeType} />

      <div className="grid-cards">
        {spots.map((spot) => (
          <SpotCard key={spot.slug} spot={spot} locale={locale} />
        ))}
      </div>
    </main>
  );
}

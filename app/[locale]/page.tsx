import { notFound } from 'next/navigation';
import AreaCard from '@/components/AreaCard';
import { areas, isLocale } from '@/lib/content';

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main className="container">
      <h1>Seoul Bites &amp; Sights</h1>
      <p>Pick an area to see its food and sightseeing hot spots.</p>

      <section style={{ marginTop: 32 }}>
        <div className="grid-cards">
          {areas.map((area) => (
            <AreaCard key={area.id} area={area} locale={locale} />
          ))}
        </div>
      </section>
    </main>
  );
}

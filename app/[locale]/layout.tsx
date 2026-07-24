import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BottomTabBar from '@/components/BottomTabBar';
import Header from '@/components/Header';
import { isLocale, locales } from '@/lib/content';
import { localizedAlternates, ogLocaleMap } from '@/lib/seo';
import '../globals.css';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const title = 'Seoul Bites & Sights';
  const description = 'A multilingual Seoul guide for international visitors.';

  return {
    title,
    description,
    alternates: localizedAlternates(locale),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: ogLocaleMap[locale],
      siteName: title,
      url: `/${locale}`,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div lang={locale}>
      <Header locale={locale} />
      {children}
      <BottomTabBar locale={locale} />
    </div>
  );
}

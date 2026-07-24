import type { Metadata } from 'next';
import { locales, type Locale } from './content';

// TODO: replace with the real production domain before launch.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://seoul-bites-and-sights.example.com';

export const ogLocaleMap: Record<Locale, string> = {
  en: 'en_US',
  ja: 'ja_JP',
  zh: 'zh_CN',
};

export function localizedAlternates(locale: Locale, pathSuffix = ''): Metadata['alternates'] {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = `/${l}${pathSuffix}`;
  }
  languages['x-default'] = `/en${pathSuffix}`;

  return {
    canonical: `/${locale}${pathSuffix}`,
    languages,
  };
}

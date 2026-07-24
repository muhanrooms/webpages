import type { Locale } from './content';

export const localeLabels: Record<Locale, string> = {
  en: 'EN',
  ja: '日本語',
  zh: '中文',
};

export function buildLocalePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split('/');
  segments[1] = targetLocale;
  return segments.join('/') || `/${targetLocale}`;
}

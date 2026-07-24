'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/lib/content';
import { buildLocalePath, localeLabels } from '@/lib/i18n';

export default function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();

  return (
    <nav style={{ display: 'flex', gap: 12 }}>
      {locales.map((code) => {
        const isActive = code === currentLocale;

        return (
          <Link
            key={code}
            href={buildLocalePath(pathname, code)}
            style={{ fontWeight: isActive ? 700 : 400, textDecoration: isActive ? 'underline' : 'none' }}
          >
            {localeLabels[code]}
          </Link>
        );
      })}
    </nav>
  );
}

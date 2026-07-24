'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, type Locale } from '@/lib/content';
import { buildLocalePath, localeLabels } from '@/lib/i18n';
import styles from './BottomTabBar.module.css';

function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 11l9-8 9 8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18" />
    </svg>
  );
}

export default function BottomTabBar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    setLangOpen(false);
  }, [pathname]);

  return (
    <nav className={styles.bar} aria-label="Mobile navigation">
      <Link href={`/${locale}`} className={styles.tab}>
        <HomeIcon />
        Home
      </Link>

      <div className={styles.sheetWrapper}>
        {langOpen && (
          <>
            <div className={styles.backdrop} onClick={() => setLangOpen(false)} />
            <div className={styles.sheet} role="menu">
              {locales.map((code) => (
                <Link
                  key={code}
                  href={buildLocalePath(pathname, code)}
                  role="menuitem"
                  className={`${styles.sheetOption} ${code === locale ? styles.sheetOptionActive : ''}`}
                >
                  {localeLabels[code]}
                </Link>
              ))}
            </div>
          </>
        )}
        <button
          type="button"
          className={styles.tab}
          aria-haspopup="menu"
          aria-expanded={langOpen}
          onClick={() => setLangOpen((open) => !open)}
        >
          <GlobeIcon />
          {localeLabels[locale]}
        </button>
      </div>
    </nav>
  );
}

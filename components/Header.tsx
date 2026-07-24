import Link from 'next/link';
import type { Locale } from '@/lib/content';
import LocaleSwitcher from './LocaleSwitcher';
import styles from './Header.module.css';

export default function Header({ locale }: { locale: Locale }) {
  return (
    <header className={styles.header}>
      <Link href={`/${locale}`} className={styles.title}>
        Seoul Bites &amp; Sights
      </Link>
      <LocaleSwitcher currentLocale={locale} />
    </header>
  );
}

import Link from 'next/link';
import type { Area, Locale } from '@/lib/content';
import styles from './AreaCard.module.css';

export default function AreaCard({ area, locale }: { area: Area; locale: Locale }) {
  return (
    <Link href={`/${locale}/areas/${area.id}`} className={styles.card}>
      <h3 className={styles.name}>{area.name[locale]}</h3>
      <p className={styles.description}>{area.description[locale]}</p>
    </Link>
  );
}

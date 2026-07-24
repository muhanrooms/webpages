import Image from 'next/image';
import Link from 'next/link';
import type { Locale, Spot } from '@/lib/content';
import { formatPrice } from '@/lib/format';
import styles from './SpotCard.module.css';

export default function SpotCard({ spot, locale }: { spot: Spot; locale: Locale }) {
  return (
    <Link href={`/${locale}/spots/${spot.slug}`} className={styles.card}>
      {spot.images?.[0] && (
        <div className={styles.imageWrap}>
          <Image
            src={spot.images[0]}
            alt={spot.title[locale]}
            fill
            sizes="(max-width: 640px) 100vw, 300px"
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.badge}>{spot.type}</div>
        <h3 className={styles.title}>{spot.title[locale]}</h3>
        <p className={styles.excerpt}>{spot.excerpt[locale]}</p>
        <div className={styles.price}>{formatPrice(spot.priceRange)}</div>
      </div>
    </Link>
  );
}

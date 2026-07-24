import type { Spot } from '@/lib/content';
import { formatPrice } from '@/lib/format';
import styles from './SpotInfoBox.module.css';

export default function SpotInfoBox({ spot }: { spot: Spot }) {
  return (
    <div className={styles.box}>
      <div className={styles.row}>
        <span className={styles.label}>Hours</span>
        <span>{spot.hours}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>Price</span>
        <span>{formatPrice(spot.priceRange)}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>Reservation required</span>
        <span>{spot.reservationRequired ? 'Yes' : 'No'}</span>
      </div>
      {spot.type === 'food' && (
        <div className={styles.row}>
          <span className={styles.label}>English menu</span>
          <span>{spot.englishMenu === undefined ? 'Unconfirmed' : spot.englishMenu ? 'Yes' : 'No'}</span>
        </div>
      )}

      <a href={spot.googleMapsUrl} target="_blank" rel="noreferrer" className={styles.mapsLink}>
        Open in Google Maps
      </a>
      <div className={styles.asOf}>Info as of {spot.asOf}</div>
    </div>
  );
}

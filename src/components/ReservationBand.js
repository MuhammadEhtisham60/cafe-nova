import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './ReservationBand.module.css';

export default function ReservationBand({
  heading = 'Your Table Awaits.',
  text = 'Make your next dining experience truly memorable.',
  tone = 'burgundy',
}) {
  return (
    <section
      className={`${styles.band} ${tone === 'dark' ? styles.dark : styles.burgundy}`}
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow eyebrow--cream eyebrow--center">
          Table Reservations
        </span>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.text}>{text}</p>
        <div className={styles.actions}>
          <Link href="/reservations" className="btn btn--cream">
            <span>Reserve Your Table</span>
            <ArrowRight size={14} strokeWidth={1.6} />
          </Link>
          <Link href="/menu" className="btn btn--outline-cream">
            <span>Explore Full Menu</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

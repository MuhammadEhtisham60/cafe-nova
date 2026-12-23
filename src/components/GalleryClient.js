'use client';

import { useMemo, useState } from 'react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '@/data/galleryData';
import EditorialImage from './EditorialImage';
import GalleryLightbox from './GalleryLightbox';
import ReservationBand from './ReservationBand';
import styles from './GalleryClient.module.css';

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <section className="page-hero-band">
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow eyebrow--cream eyebrow--center">
            Visual Journal
          </span>
          <h1 className={styles.heroTitle}>
            Inside <em>Café Nova.</em>
          </h1>
          <p className={styles.heroSubtitle}>
            Interiors, culinary craft, cold bar pours, and candlelit moments framed
            with editorial stillness.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className={styles.filterBar} role="tablist" aria-label="Gallery categories">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIdx(null);
                }}
                className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.active : ''}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className={styles.masonry}>
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`${styles.item} ${item.aspect === 'wide' ? styles.wide : ''}`}
                aria-label={`Open ${item.title}`}
              >
                <EditorialImage
                  src={item.image}
                  alt={item.title}
                  label={item.title}
                  hint={item.caption}
                  aspect={item.aspect === 'wide' ? '16/10' : '4/5'}
                  tone={idx % 2 === 0 ? 'dark' : 'cream'}
                  imgClassName={styles.zoom}
                />
                <div className={styles.caption}>
                  <span className={styles.captionTitle}>{item.title}</span>
                  <span className={styles.captionSub}>{item.caption}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ReservationBand tone="dark" />

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}

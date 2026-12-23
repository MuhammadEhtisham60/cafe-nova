'use client';

import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import EditorialImage from './EditorialImage';
import styles from './GalleryLightbox.module.css';

export default function GalleryLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen) return null;
  const item = items[activeIndex];

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={20} strokeWidth={1.6} />
        </button>

        <div className={styles.mediaWrap}>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.prev}`}
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} strokeWidth={1.5} />
          </button>

          <div className={styles.frame}>
            <EditorialImage
              src={item.image}
              alt={item.title}
              label={item.title}
              hint={item.caption}
              aspect={item.aspect === 'wide' ? '16/9' : '4/5'}
              tone="dark"
              priority
            />
          </div>

          <button
            type="button"
            className={`${styles.navBtn} ${styles.next}`}
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next image"
          >
            <ChevronRight size={22} strokeWidth={1.5} />
          </button>
        </div>

        <div className={styles.meta}>
          <div>
            <span className={styles.counter}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <h3 className={styles.title}>{item.title}</h3>
            {item.caption && <p className={styles.caption}>{item.caption}</p>}
          </div>
          <span className={styles.category}>{item.category}</span>
        </div>
      </div>
    </div>
  );
}

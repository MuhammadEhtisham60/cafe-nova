'use client';

import { useState } from 'react';
import styles from './EditorialImage.module.css';

/**
 * Renders optimized photography with graceful archival luxury placeholder
 * ONLY if an asset file is not yet available (e.g., Bisma's original portrait
 * or ungenerated menu plates). Prevents broken image icons across every page.
 */
export default function EditorialImage({
  src,
  fallbackSrc,
  alt,
  label,
  hint,
  aspect = '4/5',
  tone = 'cream',
  className = '',
  imgClassName = '',
  priority = false,
  onClick,
}) {
  const [stage, setStage] = useState(0); // 0 = src, 1 = fallbackSrc, 2 = archival placeholder
  const [trackedSrc, setTrackedSrc] = useState(src);

  if (trackedSrc !== src) {
    setTrackedSrc(src);
    setStage(0);
  }

  const activeSrc =
    stage === 0 ? src : stage === 1 && fallbackSrc ? fallbackSrc : null;

  const handleError = () => {
    if (stage === 0 && fallbackSrc && fallbackSrc !== src) {
      setStage(1);
    } else {
      setStage(2);
    }
  };

  return (
    <div
      className={`${styles.frame} ${tone === 'dark' ? styles.dark : styles.cream} ${className}`}
      style={{ aspectRatio: aspect }}
      onClick={onClick}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          className={`${styles.img} ${imgClassName}`}
          onError={handleError}
        />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt}>
          <div className={styles.innerBorder}>
            <span className={styles.monogram} aria-hidden="true">
              CN
            </span>
            <span className={styles.divider} aria-hidden="true" />
            <span className={styles.title}>{label || alt}</span>
            {hint && <span className={styles.hint}>{hint}</span>}
          </div>
        </div>
      )}
    </div>
  );
}

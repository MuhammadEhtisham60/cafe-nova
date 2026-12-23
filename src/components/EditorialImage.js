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
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${styles.frame} ${tone === 'dark' ? styles.dark : styles.cream} ${className}`}
      style={{ aspectRatio: aspect }}
      onClick={onClick}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          className={`${styles.img} ${imgClassName}`}
          onError={() => setFailed(true)}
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

'use client';

import { useState } from 'react';
import { siteConfig } from '@/data/siteConfig';
import styles from './BrandLogo.module.css';

/**
 * Displays the official uploaded CAFÉ NOVA logo when placed at
 * /public/images/brand/cafe-nova-logo*.png.
 * Preserves original aspect ratio and never distorts the Phoenix emblem.
 * Falls back gracefully to a refined editorial serif wordmark until the
 * official logo file is supplied.
 */
export default function BrandLogo({ variant = 'light', size = 'md', showTagline = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  const src =
    variant === 'light'
      ? siteConfig.brand.logoLight
      : variant === 'dark'
        ? siteConfig.brand.logoDark
        : siteConfig.brand.logoPrimary;

  return (
    <span
      className={`${styles.logo} ${styles[size]} ${variant === 'light' ? styles.light : styles.dark}`}
    >
      {!imgFailed ? (
        <img
          src={src}
          alt={siteConfig.brand.name}
          className={styles.img}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className={styles.wordmark}>
          <span className={styles.ornament} aria-hidden="true">
            <span className={styles.rule} />
            <span className={styles.diamond} />
            <span className={styles.rule} />
          </span>
          <span className={styles.name}>{siteConfig.brand.name}</span>
          {showTagline && (
            <span className={styles.sub}>Fine Dining &amp; Hospitality</span>
          )}
        </span>
      )}
    </span>
  );
}

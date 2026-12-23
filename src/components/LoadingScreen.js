'use client';

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import BrandLogo from './BrandLogo';
import styles from './LoadingScreen.module.css';

/**
 * Refined branded loading curtain.
 * Plays quickly once per session so repeat navigation stays instantaneous.
 */
export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyShown = sessionStorage.getItem('cafe-nova-intro-played') === '1';

    if (prefersReduced || alreadyShown) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    sessionStorage.setItem('cafe-nova-intro-played', '1');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.fromTo(
        '[data-loader-ring]',
        { scale: 0.72, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.75, ease: 'power3.out' }
      )
        .fromTo(
          '[data-loader-logo]',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.45'
        )
        .fromTo(
          '[data-loader-bar]',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.95, ease: 'power2.inOut' },
          '-=0.35'
        )
        .to('[data-loader-content]', {
          y: -16,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
        })
        .to(
          '[data-loader-screen]',
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '-=0.1'
        );
    });

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.screen} data-loader-screen aria-hidden="true">
      <div className={styles.content} data-loader-content>
        <div className={styles.emblemWrap}>
          {/* Subtle Phoenix-inspired rising arc */}
          <svg
            className={styles.arc}
            data-loader-ring
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="90"
              cy="90"
              r="76"
              stroke="rgba(120,0,0,0.22)"
              strokeWidth="1"
            />
            <path
              d="M36 116 C56 68, 90 36, 90 22 C90 36, 124 68, 144 116"
              stroke="#780000"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M52 126 C72 86, 90 60, 90 48 C90 60, 108 86, 128 126"
              stroke="#C1121F"
              strokeWidth="0.75"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
          <div className={styles.logoBox} data-loader-logo>
            <BrandLogo variant="dark" size="lg" showTagline />
          </div>
        </div>

        <div className={styles.track}>
          <div className={styles.bar} data-loader-bar />
        </div>
        <span className={styles.caption}>Preparing your experience</span>
      </div>
    </div>
  );
}

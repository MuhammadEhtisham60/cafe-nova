'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useLenis } from './SmoothScrollProvider';
import BrandLogo from './BrandLogo';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { stop, start } = useLenis();

  // Solid cream navbar once scrolled (and light ink contrast on cream surfaces)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pause Lenis scroll while mobile overlay is open
  useEffect(() => {
    if (mobileOpen) {
      stop();
      document.body.style.overflow = 'hidden';
    } else {
      start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, stop, start]);

  const isLightHeader = scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`${styles.header} ${isLightHeader ? styles.scrolled : ''} ${mobileOpen ? styles.menuOpen : ''}`}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.brandLink} aria-label="Café Nova Home">
            <BrandLogo variant={isLightHeader ? 'dark' : 'light'} size="md" />
          </Link>

          <nav className={styles.nav} aria-label="Primary Navigation">
            {siteConfig.navigation.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${active ? styles.active : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <Link
              href={siteConfig.reservationCta.href}
              className={styles.reserveBtn}
            >
              <span>{siteConfig.reservationCta.label}</span>
              <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className={styles.hamburger}
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Luxury Mobile Navigation */}
      <div
        className={`${styles.mobileOverlay} ${mobileOpen ? styles.mobileOverlayOpen : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className={styles.mobileInner}>
          <span className={styles.mobileEyebrow}>Navigate Café Nova</span>

          <nav className={styles.mobileNav} aria-label="Mobile Navigation">
            {siteConfig.navigation.map((item, idx) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`${styles.mobileLink} ${active ? styles.mobileActive : ''}`}
                  style={{ transitionDelay: `${mobileOpen ? idx * 55 : 0}ms` }}
                >
                  <span className={styles.mobileIdx}>0{idx + 1}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className={styles.mobileFooter}>
            <Link
              href={siteConfig.reservationCta.href}
              className="btn btn--primary"
              onClick={() => setMobileOpen(false)}
            >
              <span>{siteConfig.reservationCta.fullLabel}</span>
              <ArrowRight size={14} strokeWidth={1.6} />
            </Link>
            <p className={styles.mobileSignature}>{siteConfig.brand.signatureStatement}</p>
          </div>
        </div>
      </div>
    </>
  );
}

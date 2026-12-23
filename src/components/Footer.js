import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import BrandLogo from './BrandLogo';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topBorder} aria-hidden="true" />
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/" aria-label="Café Nova Home">
              <BrandLogo variant="light" size="md" showTagline />
            </Link>
            <p className={styles.brandDesc}>{siteConfig.brand.shortDescription}</p>
            <p className={styles.signature}>{siteConfig.brand.signatureStatement}</p>

            <div className={styles.socials}>
              {siteConfig.contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className={styles.socialLink}
                  aria-label={s.label}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Explore</h3>
            <ul className={styles.list}>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/reservations" className={styles.link}>
                  Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Menu Categories Column */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Menu Highlights</h3>
            <ul className={styles.list}>
              {siteConfig.footerMenuLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Visit &amp; Contact</h3>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={15} strokeWidth={1.5} className={styles.icon} />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li>
                <Phone size={15} strokeWidth={1.5} className={styles.icon} />
                <a href={siteConfig.contact.phoneHref} className={styles.link}>
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <Mail size={15} strokeWidth={1.5} className={styles.icon} />
                <a href={`mailto:${siteConfig.contact.email}`} className={styles.link}>
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <Clock size={15} strokeWidth={1.5} className={styles.icon} />
                <div className={styles.hours}>
                  {siteConfig.contact.openingHours.map((slot) => (
                    <div key={slot.days}>
                      <span className={styles.hoursDay}>{slot.days}:</span> {slot.hours}
                    </div>
                  ))}
                </div>
              </li>
            </ul>

            <a
              href={siteConfig.contact.mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapLink}
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={12} strokeWidth={1.6} />
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} {siteConfig.brand.name}. All rights reserved.</p>
          <p className={styles.bottomNote}>
            Prices listed in PKR ({siteConfig.brand.currencyPrefix}). Editable official menu source.
          </p>
        </div>
      </div>
    </footer>
  );
}

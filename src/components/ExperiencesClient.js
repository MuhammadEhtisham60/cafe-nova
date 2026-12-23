'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { dedicatedExperiences } from '@/data/experiencesData';
import EditorialImage from './EditorialImage';
import ReservationBand from './ReservationBand';
import styles from './ExperiencesClient.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function ExperiencesClient() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-exp-block]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <section className="page-hero-band">
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow eyebrow--cream eyebrow--center">
            Hospitality &amp; Gatherings
          </span>
          <h1 className={styles.heroTitle}>
            Designed for Every <em>Occasion.</em>
          </h1>
          <p className={styles.heroSubtitle}>
            From quiet candlelit dinners to joyful family tables and milestone
            celebrations, discover how Café Nova frames every gathering with warmth.
          </p>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className={styles.list}>
            {dedicatedExperiences.map((exp, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={exp.id}
                  id={exp.id}
                  className={`${styles.row} ${reversed ? styles.reversed : ''}`}
                  data-exp-block
                >
                  <div className={styles.media}>
                    <EditorialImage
                      src={exp.image}
                      alt={exp.title}
                      label={exp.title}
                      hint={exp.subtitle}
                      aspect="4/5"
                      tone={idx % 2 === 0 ? 'dark' : 'cream'}
                    />
                  </div>

                  <div className={styles.body}>
                    <span className="eyebrow">{exp.eyebrow}</span>
                    <h2 className={styles.title}>{exp.title}</h2>
                    <p className={styles.subtitle}>{exp.subtitle}</p>
                    <div className="divider" />
                    <p className={styles.description}>{exp.description}</p>
                    <ul className={styles.highlights}>
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <div className={styles.ctaWrap}>
                      <Link href={exp.ctaHref} className="btn btn--primary">
                        <span>{exp.ctaLabel}</span>
                        <ArrowRight size={14} strokeWidth={1.6} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ReservationBand
        heading="Planning a Special Gathering?"
        text="Share your preferred date, guest count, and occasion with our hospitality team."
      />
    </div>
  );
}

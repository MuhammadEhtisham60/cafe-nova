'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';
import { aboutData } from '@/data/aboutData';
import EditorialImage from './EditorialImage';
import ReservationBand from './ReservationBand';
import styles from './AboutClient.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function AboutClient() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-about-hero]',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' }
      );

      gsap.fromTo(
        '[data-founder-frame]',
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.45 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-founder-frame]',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-signature-anim]',
        { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.2 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-signature-anim]',
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.utils.toArray('[data-about-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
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
      {/* ==================== PAGE HERO ==================== */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow eyebrow--cream eyebrow--center" data-about-hero>
            {aboutData.hero.eyebrow}
          </span>
          <h1 className={styles.heroTitle} data-about-hero>
            {aboutData.hero.title}{' '}
            <em>{aboutData.hero.titleItalic}</em>
          </h1>
          <p className={styles.heroSubtitle} data-about-hero>
            {aboutData.hero.subtitle}
          </p>
        </div>
      </section>

      {/* ==================== MEET THE FOUNDER – BISMA ==================== */}
      <section className="section section--cream">
        <div className="container">
          <div className={styles.founderGrid}>
            <div className={styles.portraitCol} data-founder-frame>
              <div className={styles.portraitOffset} aria-hidden="true" />
              <div className={styles.portraitFrame}>
                <EditorialImage
                  src={aboutData.founder.portraitSrc}
                  alt={aboutData.founder.portraitAlt}
                  label={aboutData.founder.name}
                  hint="Original founder portrait slot — place photo at /public/images/founder/bisma-portrait.jpg"
                  aspect="4/5"
                  tone="cream"
                  priority
                />
              </div>
              <div className={styles.portraitCaption}>
                <strong>{aboutData.founder.name}</strong>
                <span>{aboutData.founder.designation}</span>
              </div>
            </div>

            <div className={styles.founderText} data-about-reveal>
              <span className={styles.founderEyebrow}>
                {aboutData.founder.eyebrow}
              </span>
              <h2 className={styles.founderHeading}>
                {aboutData.founder.heading}
              </h2>
              <div className={styles.accentRule} aria-hidden="true" />

              <div className={styles.founderBody}>
                {aboutData.founder.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className={styles.signatureWrap}>
                <p className={styles.signature} data-signature-anim>
                  {aboutData.founder.signature}
                </p>
                <span className={styles.signatureRole}>
                  {aboutData.founder.designation}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== OUR STORY ==================== */}
      <section className="section section--cream-light">
        <div className="container container--narrow">
          <div className={styles.storyWrap} data-about-reveal>
            <span className="eyebrow eyebrow--center">
              {aboutData.story.eyebrow}
            </span>
            <h2 className={`section-heading ${styles.storyTitle}`}>
              {aboutData.story.heading}
            </h2>
            <div className={styles.storyBody}>
              {aboutData.story.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== OUR PHILOSOPHY (3 PILLARS) ==================== */}
      <section className="section section--dark">
        <div className="container">
          <div className={styles.philHead} data-about-reveal>
            <span className="eyebrow eyebrow--cream eyebrow--center">
              Our Philosophy
            </span>
            <h2 className="section-heading">
              Three Quiet <em>Convictions</em>
            </h2>
          </div>

          <div className={styles.philGrid}>
            {aboutData.philosophy.map((item) => (
              <div key={item.index} className={styles.philCard} data-about-reveal>
                <span className={styles.philIdx}>{item.index}</span>
                <h3 className={styles.philTitle}>{item.title}</h3>
                <p className={styles.philBody}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PASSION / HOSPITALITY / AMBIENCE ==================== */}
      <section className="section section--cream">
        <div className="container">
          <div className={styles.pillarsGrid}>
            {aboutData.pillars.map((pillar, idx) => (
              <article key={pillar.title} className={styles.pillarCard} data-about-reveal>
                <EditorialImage
                  src={pillar.image}
                  alt={pillar.title}
                  label={pillar.title}
                  hint={`Café Nova · 0${idx + 1}`}
                  aspect="4/5"
                  tone={idx === 2 ? 'dark' : 'cream'}
                />
                <div className={styles.pillarBody}>
                  <span className={styles.pillarNum}>0{idx + 1}</span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDesc}>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY CAFÉ NOVA ==================== */}
      <section className="section section--cream-light">
        <div className="container">
          <div className={styles.whyGrid}>
            <div data-about-reveal>
              <span className="eyebrow">The Distinction</span>
              <h2 className="section-heading">
                Why <em>Café Nova</em>
              </h2>
              <p className={styles.whyLead}>
                Crafted for guests who appreciate unhurried pace, refined surroundings,
                and genuine hospitality from first welcome to last sip.
              </p>
              <div style={{ marginTop: '1.75rem' }}>
                <Link href="/menu" className="editorial-link">
                  <span>Browse Our Official Menu</span>
                  <ArrowRight size={13} strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            <ul className={styles.whyList} data-about-reveal>
              {aboutData.whyCafeNova.map((line, i) => (
                <li key={i} className={styles.whyItem}>
                  <span className={styles.checkIcon}>
                    <Check size={15} strokeWidth={1.7} />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==================== CLOSING FOUNDER STATEMENT (BURGUNDY) ==================== */}
      <section className={styles.closingBand}>
        <div className={styles.closingGlow} aria-hidden="true" />
        <div className={`container container--narrow ${styles.closingInner}`} data-about-reveal>
          <span className="eyebrow eyebrow--cream eyebrow--center">
            Founder’s Note
          </span>
          <blockquote className={styles.closingQuote}>
            “{aboutData.closingQuote.statement}”
          </blockquote>
          <div className={styles.closingAttr}>
            <span className={styles.closingName}>{aboutData.closingQuote.attribution}</span>
            <span className={styles.closingRole}>{aboutData.closingQuote.role}</span>
          </div>
        </div>
      </section>

      <ReservationBand
        heading="Experience Café Nova in Person."
        text="We look forward to welcoming you and creating moments worth remembering."
        tone="dark"
      />
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { getFeaturedMenuItems, formatPKR, getCategoryById } from '@/data/menuData';
import { signatureCategories, specialMoments } from '@/data/experiencesData';
import { GALLERY_ITEMS } from '@/data/galleryData';
import { SAMPLE_TESTIMONIALS } from '@/data/testimonialsData';
import EditorialImage from './EditorialImage';
import GalleryLightbox from './GalleryLightbox';
import ReservationBand from './ReservationBand';
import styles from './HomeClient.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function HomeClient() {
  const rootRef = useRef(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const featuredDishes = getFeaturedMenuItems().slice(0, 6);
  const previewGallery = GALLERY_ITEMS.slice(0, 6);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const heroTl = gsap.timeline({ delay: 0.15 });
      heroTl
        .fromTo(
          '[data-hero-img]',
          { scale: 1.09, opacity: 0.6 },
          { scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out' }
        )
        .fromTo(
          '[data-hero-eyebrow]',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          '-=1.1'
        )
        .fromTo(
          '[data-hero-char]',
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.018,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        .fromTo(
          '[data-hero-fade]',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' },
          '-=0.45'
        );

      // Subtle hero parallax on scroll
      gsap.to('[data-hero-parallax]', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-hero-section]',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Scroll-triggered fade-up sections
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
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
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Clip-path editorial image reveals
      gsap.utils.toArray('[data-clip-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Ambience parallax
      gsap.fromTo(
        '[data-ambience-bg]',
        { yPercent: -6, scale: 1.06 },
        {
          yPercent: 6,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-ambience-section]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Stagger cards
      gsap.utils.toArray('[data-stagger-grid]').forEach((grid) => {
        const children = grid.querySelectorAll('[data-stagger-item]');
        if (!children.length) return;
        gsap.fromTo(
          children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const renderAnimatedWords = (text, italic = false) =>
    text.split(' ').map((word, wIdx) => (
      <span key={`${word}-${wIdx}`} className={styles.wordMask}>
        <span className={`${styles.wordInner} ${italic ? styles.italicWord : ''}`}>
          {word.split('').map((ch, cIdx) => (
            <span key={`${ch}-${cIdx}`} data-hero-char className={styles.char}>
              {ch}
            </span>
          ))}
        </span>
      </span>
    ));

  const currentTestimonial = SAMPLE_TESTIMONIALS[testimonialIdx];

  return (
    <div ref={rootRef}>
      {/* ==================== C. HERO SECTION ==================== */}
      <section className={styles.hero} data-hero-section>
        <div className={styles.heroMedia} data-hero-parallax>
          <Image
            src="/images/hero/hero-dining.webp"
            alt="Café Nova luxury evening dining salon"
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
            data-hero-img
          />
          <div className={styles.heroOverlay} />
        </div>

        <div className={`container ${styles.heroContent}`}>
          <span className={styles.heroEyebrow} data-hero-eyebrow>
            AN EXTRAORDINARY DINING EXPERIENCE
          </span>

          <h1 className={styles.heroTitle}>
            <span className={styles.titleLine}>
              {renderAnimatedWords('Where Elegance Meets')}
            </span>
            <span className={styles.titleLine}>
              {renderAnimatedWords('Exceptional Taste.', true)}
            </span>
          </h1>

          <p className={styles.heroSubtitle} data-hero-fade>
            Discover a world of exquisite flavours, timeless elegance, and unforgettable
            moments at Café Nova.
          </p>

          <div className={styles.heroActions} data-hero-fade>
            <Link href="/menu" className="btn btn--primary">
              <span>Explore Our Menu</span>
              <ArrowRight size={14} strokeWidth={1.6} />
            </Link>
            <Link href="/reservations" className="btn btn--outline-cream">
              <span>Reserve Your Table</span>
            </Link>
          </div>

          <p className={styles.heroSignature} data-hero-fade>
            {siteConfig.brand.signatureStatement}
          </p>
        </div>

        <div className={styles.scrollCue} aria-hidden="true">
          <span className={styles.scrollCueText}>Scroll</span>
          <span className={styles.scrollCueLine} />
        </div>
      </section>

      {/* ==================== D. BRAND INTRODUCTION ==================== */}
      <section className="section section--cream">
        <div className="container">
          <div className={styles.introGrid}>
            <div className={styles.introText} data-reveal>
              <span className="eyebrow">The House of Hospitality</span>
              <h2 className="section-heading">
                More Than Dining. <em>A Feeling.</em>
              </h2>
              <p className="section-lead">
                At Café Nova, every detail is composed to slow time down—the hush of warm
                evening light, the grace of thoughtful service, and a dining catalogue
                crafted to bring people together across every occasion.
              </p>
              <p className={styles.introBody}>
                Whether arriving for a quiet morning espresso, an unhurried family dinner,
                or a milestone evening around the table, our spaces are conceived as a
                destination where elegance feels effortless and every guest feels genuinely
                welcomed.
              </p>
              <div className={styles.introFooter}>
                <Link href="/about" className="editorial-link">
                  <span>Discover Our Story</span>
                  <ArrowRight size={13} strokeWidth={1.6} />
                </Link>
                <span className="script-accent">Timeless Hospitality</span>
              </div>
            </div>

            <div className={styles.introMedia}>
              <div className={styles.introPrimary} data-clip-reveal>
                <EditorialImage
                  src="/images/editorial/brand-intro-table.webp"
                  alt="Finely set dining table at Café Nova"
                  label="The Dining Table"
                  hint="Warm cream linen, deep burgundy & antique brass"
                  aspect="4/5"
                  tone="dark"
                />
              </div>
              <div className={styles.introSecondary} data-clip-reveal>
                <EditorialImage
                  src="/images/editorial/brand-intro-coffee.webp"
                  alt="Espresso service on marble counter"
                  label="Espresso & Craft"
                  hint="Morning pours & evening coffee rituals"
                  aspect="4/5"
                  tone="cream"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== E. SIGNATURE EXPERIENCES ==================== */}
      <section className="section section--cream-light">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <span className="eyebrow">Curated Moments</span>
              <h2 className="section-heading">
                Signature <em>Experiences</em>
              </h2>
            </div>
            <Link href="/experiences" className="editorial-link">
              <span>View All Experiences</span>
              <ArrowRight size={13} strokeWidth={1.6} />
            </Link>
          </div>

          <div className={styles.expGrid} data-stagger-grid>
            {signatureCategories.map((cat, idx) => {
              const isWide = idx === 0 || idx === 3 || idx === 5;
              return (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className={`${styles.expCard} ${isWide ? styles.expWide : ''}`}
                  data-stagger-item
                >
                  <div className={styles.expImageWrap}>
                    <EditorialImage
                      src={cat.image}
                      alt={cat.title}
                      label={cat.title}
                      hint={cat.description}
                      aspect={isWide ? '16/10' : '4/5'}
                      tone={idx % 2 === 0 ? 'dark' : 'cream'}
                      imgClassName={styles.zoomTarget}
                    />
                    <span className={styles.expIndex}>{cat.label}</span>
                  </div>
                  <div className={styles.expBody}>
                    <h3 className={styles.expTitle}>{cat.title}</h3>
                    <p className={styles.expDesc}>{cat.description}</p>
                    <span className={styles.expLink}>
                      Explore <ArrowRight size={12} strokeWidth={1.6} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== F. FEATURED DISHES (OFFICIAL MENU) ==================== */}
      <section className="section section--cream">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <span className="eyebrow">From The Official Menu</span>
              <h2 className="section-heading">
                Selected <em>Offerings</em>
              </h2>
            </div>
            <p className={styles.sectionAside}>
              Featuring verified dishes and official PKR pricing from the Café Nova
              dining catalogue.
            </p>
          </div>

          <div className={styles.dishesGrid} data-stagger-grid>
            {featuredDishes.map((dish) => {
              const cat = getCategoryById(dish.category);
              return (
                <Link
                  key={dish.id}
                  href={`/menu?category=${dish.category}&dish=${dish.id}`}
                  className={styles.dishCard}
                  data-stagger-item
                >
                  <div className={styles.dishImageWrap}>
                    <EditorialImage
                      src={dish.image}
                      alt={dish.name}
                      label={dish.name}
                      hint={cat.name}
                      aspect="4/5"
                      tone="cream"
                      imgClassName={styles.zoomTarget}
                    />
                  </div>
                  <div className={styles.dishMeta}>
                    <span className={styles.dishCat}>{cat.shortName}</span>
                    <span className={styles.dishPrice}>{formatPKR(dish.price)}</span>
                  </div>
                  <h3 className={styles.dishTitle}>{dish.name}</h3>
                  <p className={styles.dishDesc}>{dish.description}</p>
                </Link>
              );
            })}
          </div>

          <div className={styles.centerCta} data-reveal>
            <Link href="/menu" className="btn btn--primary">
              <span>Explore Full Menu (94 Items)</span>
              <ArrowRight size={14} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== G. THE AMBIENCE SECTION ==================== */}
      <section className={styles.ambience} data-ambience-section>
        <div className={styles.ambienceMedia} data-ambience-bg>
          <Image
            src="/images/ambience/ambience-hall.webp"
            alt="Warm evening atmosphere inside Café Nova"
            fill
            sizes="100vw"
            className={styles.ambienceImg}
          />
          <div className={styles.ambienceOverlay} />
        </div>
        <div className={`container ${styles.ambienceContent}`} data-reveal>
          <span className="eyebrow eyebrow--cream eyebrow--center">
            The Ambience
          </span>
          <h2 className={styles.ambienceTitle}>
            An Atmosphere <em>Beyond Ordinary.</em>
          </h2>
          <p className={styles.ambienceText}>
            Deep midnight paneling, velvet textures, warm candlelight, and quiet
            architectural poise—spaces tailored for lingering conversations and memorable
            evenings.
          </p>
          <Link href="/gallery" className="btn btn--outline-cream">
            <span>Step Inside the Gallery</span>
            <ArrowRight size={14} strokeWidth={1.6} />
          </Link>
        </div>
      </section>

      {/* ==================== H. SPECIAL MOMENTS ==================== */}
      <section className="section section--cream">
        <div className="container">
          <div className={styles.momentsLayout}>
            <div className={styles.momentsText} data-reveal>
              <span className="eyebrow">Gather &amp; Celebrate</span>
              <h2 className="section-heading">
                Special Moments, <em>Framed With Grace.</em>
              </h2>
              <ul className={styles.momentsList}>
                {specialMoments.map((m, idx) => (
                  <li key={m.title} className={styles.momentRow}>
                    <span className={styles.momentNum}>0{idx + 1}</span>
                    <div>
                      <h3 className={styles.momentTitle}>{m.title}</h3>
                      <p className={styles.momentCaption}>{m.caption}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/reservations" className="editorial-link">
                <span>Inquire About Your Gathering</span>
                <ArrowRight size={13} strokeWidth={1.6} />
              </Link>
            </div>

            <div className={styles.momentsMedia} data-clip-reveal>
              <EditorialImage
                src="/images/experiences/exp-celebrations.webp"
                alt="Candlelit private dining celebration at Café Nova"
                label="Private Celebrations"
                hint="Birthdays, anniversaries & intimate dinners"
                aspect="4/5"
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== I. GALLERY PREVIEW ==================== */}
      <section className="section section--dark">
        <div className="container">
          <div className={styles.sectionHead} data-reveal>
            <div>
              <span className="eyebrow eyebrow--cream">Visual Journal</span>
              <h2 className="section-heading">
                A Glimpse of <em>Café Nova</em>
              </h2>
            </div>
            <Link href="/gallery" className="editorial-link editorial-link--cream">
              <span>Full Gallery</span>
              <ArrowRight size={13} strokeWidth={1.6} />
            </Link>
          </div>

          <div className={styles.masonry} data-stagger-grid>
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.masonryItem} ${idx === 0 || idx === 3 || idx === 5 ? styles.masonryWide : ''}`}
                onClick={() => setLightboxIdx(idx)}
                data-stagger-item
                aria-label={`View ${item.title} in lightbox`}
              >
                <EditorialImage
                  src={item.image}
                  alt={item.title}
                  label={item.title}
                  hint={item.caption}
                  aspect={idx === 0 || idx === 3 ? '16/10' : '4/5'}
                  tone="dark"
                  imgClassName={styles.zoomTarget}
                />
                <div className={styles.masonryCaption}>
                  <span>{item.title}</span>
                  <small>{item.category}</small>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== K. TESTIMONIALS (SAMPLE PLACEHOLDERS) ==================== */}
      <section className="section section--cream-light">
        <div className="container container--narrow">
          <div className={styles.testimonialWrap} data-reveal>
            <span className="eyebrow eyebrow--center">Guest Reflections</span>

            <div className={styles.sampleNotice}>
              <Sparkles size={13} strokeWidth={1.6} />
              <span>Sample placeholder content — replace with verified guest reviews</span>
            </div>

            <span className={styles.quoteMark} aria-hidden="true">
              “
            </span>

            <blockquote className={styles.quoteText}>
              {currentTestimonial.quote}
            </blockquote>

            <div className={styles.quoteMeta}>
              <span className={styles.guestName}>{currentTestimonial.guestName}</span>
              <span className={styles.guestOccasion}>{currentTestimonial.occasion}</span>
            </div>

            <div className={styles.carouselControls}>
              <button
                type="button"
                className={styles.carouselBtn}
                onClick={() =>
                  setTestimonialIdx(
                    (testimonialIdx - 1 + SAMPLE_TESTIMONIALS.length) %
                      SAMPLE_TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <div className={styles.dots}>
                {SAMPLE_TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`${styles.dot} ${i === testimonialIdx ? styles.dotActive : ''}`}
                    onClick={() => setTestimonialIdx(i)}
                    aria-label={`View testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                className={styles.carouselBtn}
                onClick={() =>
                  setTestimonialIdx((testimonialIdx + 1) % SAMPLE_TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== J. RESERVATION CTA BAND ==================== */}
      <ReservationBand />

      {/* Lightbox */}
      <GalleryLightbox
        items={previewGallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}

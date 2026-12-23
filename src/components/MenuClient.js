'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search,
  X,
  RotateCcw,
  ArrowUpDown,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatPKR,
  getCategoryById,
  getCategoryFallbackImage,
  getItemDisplayPrice,
} from '@/data/menuData';
import EditorialImage from './EditorialImage';
import ReservationBand from './ReservationBand';
import styles from './MenuClient.module.css';

gsap.registerPlugin(ScrollTrigger);

function getSortPrice(item) {
  if (item.variations && item.variations.length > 0) {
    const valid = item.variations
      .filter((v) => v.available && typeof v.price === 'number')
      .map((v) => v.price);
    return valid.length ? Math.min(...valid) : Number.MAX_SAFE_INTEGER;
  }
  return typeof item.price === 'number' ? item.price : Number.MAX_SAFE_INTEGER;
}

export default function MenuClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialDish = searchParams.get('dish') || null;

  const [activeCategory, setActiveCategory] = useState(
    MENU_CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [selectedDish, setSelectedDish] = useState(
    initialDish ? MENU_ITEMS.find((i) => i.id === initialDish) || null : null
  );
  const [selectedVariationMap, setSelectedVariationMap] = useState({});
  const [prevQuery, setPrevQuery] = useState(searchParams.toString());
  const rootRef = useRef(null);

  // Sync state when query params change via navigation links without triggering an effect cascade
  const currentQuery = searchParams.toString();
  if (currentQuery !== prevQuery) {
    setPrevQuery(currentQuery);
    const catParam = searchParams.get('category');
    if (catParam && MENU_CATEGORIES.some((c) => c.id === catParam)) {
      setActiveCategory(catParam);
    }
    const dishParam = searchParams.get('dish');
    if (dishParam) {
      const found = MENU_ITEMS.find((i) => i.id === dishParam);
      if (found) setSelectedDish(found);
    }
  }

  // Subtle hero reveal
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-menu-hero-item]',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: 'power3.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  // Close modal on Escape
  useEffect(() => {
    if (!selectedDish) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedDish(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedDish]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = MENU_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        getCategoryById(item.category).name.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => getSortPrice(a) - getSortPrice(b));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => getSortPrice(b) - getSortPrice(a));
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const groupedByCategory = useMemo(() => {
    if (activeCategory !== 'all' || sortBy !== 'default') {
      return null;
    }
    const groups = [];
    MENU_CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
      const items = filteredItems.filter((item) => item.category === cat.id);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    });
    return groups;
  }, [filteredItems, activeCategory, sortBy]);

  const activeCategoryObj = getCategoryById(activeCategory);

  const handleReset = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('default');
  };

  const getActiveVariation = (item) => {
    if (!item.variations) return null;
    const chosen = selectedVariationMap[item.id];
    if (chosen) {
      const match = item.variations.find((v) => v.label === chosen && v.available);
      if (match) return match;
    }
    return item.variations.find((v) => v.available) || null;
  };

  const renderCard = (item) => {
    const cat = getCategoryById(item.category);
    const activeVar = getActiveVariation(item);

    return (
      <article key={item.id} className={styles.card}>
        <button
          type="button"
          className={styles.cardMediaBtn}
          onClick={() => setSelectedDish(item)}
          aria-label={`View details for ${item.name}`}
        >
          <EditorialImage
            src={item.image}
            fallbackSrc={getCategoryFallbackImage(item.category)}
            alt={item.name}
            label={item.name}
            hint={`${cat.shortName} · Official Menu`}
            aspect="4/5"
            tone="cream"
            imgClassName={styles.cardZoom}
          />
          {item.featured && <span className={styles.badge}>Selected</span>}
        </button>

        <div className={styles.cardBody}>
          <div className={styles.cardMeta}>
            <span className={styles.cardCat}>{cat.shortName}</span>
            <span className={styles.cardPrice}>
              {activeVar ? formatPKR(activeVar.price) : getItemDisplayPrice(item)}
            </span>
          </div>

          <button
            type="button"
            className={styles.cardTitleBtn}
            onClick={() => setSelectedDish(item)}
          >
            <h3 className={styles.cardTitle}>{item.name}</h3>
          </button>

          <p className={styles.cardDesc}>{item.description}</p>

          {/* Chinese Protein Variation Selector */}
          {item.variations && item.variations.length > 0 && (
            <div className={styles.variations} aria-label={`${item.name} protein options`}>
              {item.variations.map((v) => {
                const isSelected = activeVar?.label === v.label;
                return (
                  <button
                    key={v.label}
                    type="button"
                    disabled={!v.available}
                    onClick={() =>
                      setSelectedVariationMap((prev) => ({
                        ...prev,
                        [item.id]: v.label,
                      }))
                    }
                    className={`${styles.varChip} ${isSelected ? styles.varActive : ''} ${!v.available ? styles.varDisabled : ''}`}
                    title={v.available ? `${v.label}: ${formatPKR(v.price)}` : `${v.label}: Not available`}
                  >
                    <span>{v.label}</span>
                    <strong>{v.available ? formatPKR(v.price) : 'N/A'}</strong>
                  </button>
                );
              })}
            </div>
          )}

          {/* Available Flavours */}
          {item.flavours && item.flavours.length > 0 && (
            <div className={styles.flavours}>
              <span className={styles.flavoursLabel}>Flavours:</span>
              {item.flavours.map((fl) => (
                <span key={fl} className={styles.flavourTag}>
                  {fl}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <div ref={rootRef}>
      {/* ==================== MENU HERO ==================== */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="/images/hero/hero-dining.webp"
            alt="Café Nova fine dining table setting"
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <span className="eyebrow eyebrow--cream eyebrow--center" data-menu-hero-item>
            Official Dining Catalogue · Prices in PKR
          </span>
          <h1 className={styles.heroTitle} data-menu-hero-item>
            A Taste of <em>Excellence.</em>
          </h1>
          <p className={styles.heroSubtitle} data-menu-hero-item>
            Discover the art of exceptional dining. Explore all{' '}
            {MENU_ITEMS.length} official dishes and beverages across 14 curated categories.
          </p>
        </div>
      </section>

      {/* ==================== STICKY CONTROLS & CATEGORY NAV ==================== */}
      <section className="section section--cream">
        <div className="container">
          <div className={styles.controlsBar}>
            <div className={styles.searchWrap}>
              <Search size={16} strokeWidth={1.6} className={styles.searchIcon} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, drinks, or categories…"
                className={styles.searchInput}
                aria-label="Search menu items"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={styles.clearBtn}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className={styles.rightControls}>
              <label className={styles.sortWrap}>
                <ArrowUpDown size={14} strokeWidth={1.6} />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={styles.sortSelect}
                  aria-label="Sort menu items"
                >
                  <option value="default">Menu Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>

              {(activeCategory !== 'all' || searchQuery || sortBy !== 'default') && (
                <button type="button" onClick={handleReset} className={styles.resetBtn}>
                  <RotateCcw size={13} strokeWidth={1.6} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Category Navigation */}
          <div className={styles.catNav} role="tablist" aria-label="Menu categories">
            {MENU_CATEGORIES.map((cat) => {
              const count =
                cat.id === 'all'
                  ? MENU_ITEMS.length
                  : MENU_ITEMS.filter((i) => i.category === cat.id).length;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`${styles.catBtn} ${isActive ? styles.catActive : ''}`}
                >
                  <span>{cat.shortName}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>

          {/* Active Category Note / Heading */}
          {activeCategory !== 'all' && (
            <div className={styles.activeHeader}>
              <div>
                <h2 className={styles.activeTitle}>{activeCategoryObj.name}</h2>
                <p className={styles.activeDesc}>{activeCategoryObj.description}</p>
              </div>
              {activeCategoryObj.note && (
                <div className={styles.noteBox}>
                  <Info size={14} strokeWidth={1.6} />
                  <span>{activeCategoryObj.note}</span>
                </div>
              )}
            </div>
          )}

          {/* Results Summary */}
          <div className={styles.resultsBar}>
            <span>
              Showing <strong>{filteredItems.length}</strong>{' '}
              {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
            <span className={styles.currencyNote}>
              All prices listed in Pakistani Rupees (PKR / Rs.)
            </span>
          </div>

          {/* Menu Listing */}
          {filteredItems.length === 0 ? (
            <div className={styles.emptyState}>
              <h3 className={styles.emptyTitle}>No matching dishes found</h3>
              <p>Try another keyword or reset filters to browse the full Café Nova menu.</p>
              <button type="button" onClick={handleReset} className="btn btn--primary">
                <span>View All Menu Items</span>
              </button>
            </div>
          ) : groupedByCategory ? (
            <div className={styles.groupedSections}>
              {groupedByCategory.map(({ category, items }) => (
                <div key={category.id} className={styles.catGroup}>
                  <div className={styles.groupHead}>
                    <div>
                      <span className="eyebrow">
                        {String(category.displayOrder).padStart(2, '0')} · {items.length}{' '}
                        {items.length === 1 ? 'Item' : 'Items'}
                      </span>
                      <h2 className={styles.groupTitle}>{category.name}</h2>
                      <p className={styles.groupDesc}>{category.description}</p>
                    </div>
                    {category.note && (
                      <div className={styles.noteBox}>
                        <Info size={14} strokeWidth={1.6} />
                        <span>{category.note}</span>
                      </div>
                    )}
                  </div>
                  <div className={styles.grid}>{items.map(renderCard)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.grid}>{filteredItems.map(renderCard)}</div>
          )}

          <p className={styles.footerDisclaimer}>
            Menu spellings and prices mirror the official printed Café Nova menu cards.
            Please inform your server of any dietary requirements. Extra flavours on
            hot beverages are charged at Rs. 200, and extra cheese on burgers/sandwiches
            is charged separately.
          </p>
        </div>
      </section>

      <ReservationBand
        heading="Ready to Dine With Us?"
        text="Reserve your table to enjoy Café Nova’s full dining and beverage catalogue."
        tone="dark"
      />

      {/* ==================== DISH DETAIL MODAL ==================== */}
      {selectedDish && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={selectedDish.name}
          onClick={() => setSelectedDish(null)}
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setSelectedDish(null)}
              aria-label="Close dish details"
            >
              <X size={20} strokeWidth={1.6} />
            </button>

            <div className={styles.modalGrid}>
              <EditorialImage
                src={selectedDish.image}
                fallbackSrc={getCategoryFallbackImage(selectedDish.category)}
                alt={selectedDish.name}
                label={selectedDish.name}
                hint={getCategoryById(selectedDish.category).name}
                aspect="4/5"
                tone="cream"
                priority
              />

              <div className={styles.modalBody}>
                <span className="eyebrow">
                  {getCategoryById(selectedDish.category).name}
                </span>
                <h2 className={styles.modalTitle}>{selectedDish.name}</h2>
                <p className={styles.modalPrice}>
                  {getItemDisplayPrice(selectedDish)}
                </p>
                <div className="divider" />
                <p className={styles.modalDesc}>{selectedDish.description}</p>

                {selectedDish.variations && (
                  <div className={styles.modalSection}>
                    <span className={styles.modalLabel}>Available Variations</span>
                    <ul className={styles.modalVarList}>
                      {selectedDish.variations.map((v) => (
                        <li
                          key={v.label}
                          className={!v.available ? styles.modalVarNA : ''}
                        >
                          <span>{v.label}</span>
                          <strong>{v.available ? formatPKR(v.price) : 'N/A'}</strong>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedDish.flavours && (
                  <div className={styles.modalSection}>
                    <span className={styles.modalLabel}>Available Flavours</span>
                    <div className={styles.flavours}>
                      {selectedDish.flavours.map((fl) => (
                        <span key={fl} className={styles.flavourTag}>
                          {fl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {getCategoryById(selectedDish.category).note && (
                  <p className={styles.modalNote}>
                    {getCategoryById(selectedDish.category).note}
                  </p>
                )}

                <div className={styles.modalActions}>
                  <Link
                    href="/reservations"
                    className="btn btn--primary"
                    onClick={() => setSelectedDish(null)}
                  >
                    <span>Reserve Your Table</span>
                    <ArrowRight size={14} strokeWidth={1.6} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FileCheck2, Maximize2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getLocalizedText } from '../utils/isSectionEmpty';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { SectionTitle } from '../components/common/SectionTitle';
import { Lightbox } from '../components/gallery/Lightbox';

const OFFICIAL_LETTERS = [
  {
    id: 'letter-amharic',
    featured: true,
    thumbnailUrl: '/letters/amharic.jpg',
    largeUrl: '/letters/amharic.jpg',
    languageTag: {
      en: 'Amharic',
      am: 'አማርኛ',
    },
    pillLabel: {
      en: 'Amharic Letter',
      am: 'የአማርኛ ደብዳቤ',
    },
    issuer: {
      en: "AMU Main Campus Muslim Students' Jeme'a",
      am: 'የአርባ ምንጭ ዩኒቨርሲቲ ዋና ግቢ ሙስሊም ተማሪዎች ጀመዓ',
    },
    title: {
      en: 'Official Mosque Construction Support Request',
      am: 'መስጂድን ለመገንባት የቀረበ ኦፊሴላዊ የእገዛ ጥያቄ ደብዳቤ',
    },
    caption: {
      en: "Stamped appeal letter signed by AMU MSJ Main Campus leadership (Ref: 001/19).",
      am: 'በአርባ ምንጭ ዩኒቨርሲቲ ዋና ግቢ ሙስሊም ተማሪዎች ጀመዓ ማህተምና ፊርማ የተረጋገጠ የድጋፍ ጥሪ ደብዳቤ (ቁጥር 001/19)።',
    },
    alt: {
      en: 'Stamped Amharic official support request letter from AMU MSJ Main Campus',
      am: 'ከአርባ ምንጭ ዩኒቨርሲቲ ዋና ግቢ ሙስሊም ተማሪዎች ጀመዓ የተላከ ማህተም ያለበት የአማርኛ ደብዳቤ',
    },
  },
  {
    id: 'letter-arabic-1',
    featured: false,
    thumbnailUrl: '/letters/IMG_7049.jpg',
    largeUrl: '/letters/IMG_7049.jpg',
    languageTag: {
      en: 'Arabic · 1/2',
      am: 'ዓረብኛ · 1/2',
    },
    pillLabel: {
      en: 'Council Letter (1)',
      am: 'ምክር ቤት (1)',
    },
    issuer: {
      en: 'Arba Minch Town Islamic Affairs Council',
      am: 'የአርባ ምንጭ ከተማ እስልምና ጉዳዮች ምክር ቤት',
    },
    title: {
      en: 'Islamic Affairs Council Endorsement (Page 1)',
      am: 'የእስልምና ጉዳዮች ምክር ቤት የድጋፍ ደብዳቤ (ገጽ 1)',
    },
    caption: {
      en: 'Official endorsement letter from the Southern Ethiopia Region — Arba Minch Town Islamic Affairs Council.',
      am: 'በደቡብ ኢትዮጵያ ክልል የአርባ ምንጭ ከተማ እስልምና ጉዳዮች ምክር ቤት የተሰጠ የድጋፍ ደብዳቤ።',
    },
    alt: {
      en: 'Stamped Arabic endorsement letter page 1 from Arba Minch Town Islamic Affairs Council',
      am: 'የአርባ ምንጭ ከተማ እስልምና ጉዳዮች ምክር ቤት የዓረብኛ ደብዳቤ ገጽ 1',
    },
  },
  {
    id: 'letter-arabic-2',
    featured: false,
    thumbnailUrl: '/letters/IMG_7050.jpg',
    largeUrl: '/letters/IMG_7050.jpg',
    languageTag: {
      en: 'Arabic · 2/2',
      am: 'ዓረብኛ · 2/2',
    },
    pillLabel: {
      en: 'Council Letter (2)',
      am: 'ምክር ቤት (2)',
    },
    issuer: {
      en: 'Arba Minch Town Islamic Affairs Council',
      am: 'የአርባ ምንጭ ከተማ እስልምና ጉዳዮች ምክር ቤት',
    },
    title: {
      en: 'Islamic Affairs Council Endorsement (Page 2)',
      am: 'የእስልምና ጉዳዮች ምክር ቤት የድጋፍ ደብዳቤ (ገጽ 2)',
    },
    caption: {
      en: 'Continuation with official council stamp, signature, and closing supplication.',
      am: 'የምክር ቤቱ ማህተም፣ ፊርማ እና የመዝጊያ ዱዓ ያለበት ቀጣይ ገጽ።',
    },
    alt: {
      en: 'Stamped Arabic endorsement letter page 2 with official signature and seal',
      am: 'የአርባ ምንጭ ከተማ እስልምና ጉዳዮች ምክር ቤት የዓረብኛ ደብዳቤ ገጽ 2',
    },
  },
  {
    id: 'letter-cost-summary',
    featured: false,
    thumbnailUrl: '/letters/IMG_7051.jpg',
    largeUrl: '/letters/IMG_7051.jpg',
    languageTag: {
      en: 'Arabic · BoQ',
      am: 'ዓረብኛ · ወጪ',
    },
    pillLabel: {
      en: 'Cost Summary',
      am: 'የወጪ ማጠቃለያ',
    },
    issuer: {
      en: 'Arba Minch Town Islamic Affairs Council',
      am: 'የአርባ ምንጭ ከተማ እስልምና ጉዳዮች ምክር ቤት',
    },
    title: {
      en: 'Stamped Total Construction Cost Summary (9,186,500 ETB)',
      am: 'ማህተም ያለበት ጠቅላላ የግንባታ ወጪ ማጠቃለያ (9,186,500 ብር)',
    },
    caption: {
      en: 'Approved summary of the 5 construction components totaling 9,186,500 ETB.',
      am: 'የአምስቱን የግንባታ ክፍሎች 9,186,500 ብር ጠቅላላ ወጪ የሚያሳይ ማህተም ያለበት ሰነድ።',
    },
    alt: {
      en: 'Stamped construction cost summary sheet totaling 9,186,500 ETB',
      am: '9,186,500 ብር ጠቅላላ የግንባታ ወጪ ማጠቃለያ ማህተም ያለበት ሰነድ',
    },
  },
];

export function OfficialLetters() {
  const { language, t } = useLanguage();
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const scrollToIndex = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(OFFICIAL_LETTERS.length - 1, idx));
    const card = cardRefs.current[clamped];
    const track = trackRef.current;
    if (card && track) {
      const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const trackCenter = track.scrollLeft + track.clientWidth / 2;
        let closestIdx = 0;
        let closestDist = Infinity;

        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const elCenter = el.offsetLeft + el.clientWidth / 2;
          const dist = Math.abs(elCenter - trackCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });

        setActiveIndex(closestIdx);
        ticking = false;
      });
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < OFFICIAL_LETTERS.length - 1;

  return (
    <section
      id="letters"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-white to-emerald-tint/55 border-b border-emerald-border py-10 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow={t('letters.eyebrow')}
            title={t('letters.title')}
            highlight={t('letters.highlight')}
            subtitle={t('letters.subtitle')}
          />

          <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-emerald-brand/25 bg-emerald-tint px-3.5 py-2 text-xs font-semibold text-emerald-brand shadow-sm shrink-0">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('letters.verifiedBadge')}</span>
          </div>
        </div>

        {/* Quick-jump document pills (Amharic first) */}
        <div className="mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 touch-pan-x">
          {OFFICIAL_LETTERS.map((letter, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={letter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToIndex(idx)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] ${
                  isActive
                    ? letter.featured
                      ? 'border-gold-brand bg-gold-brand text-emerald-night shadow-sm'
                      : 'border-emerald-brand bg-emerald-brand text-white shadow-sm'
                    : 'border-emerald-border bg-white text-charcoal-ink hover:bg-emerald-tint'
                }`}
              >
                {letter.featured && (
                  <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{getLocalizedText(letter.pillLabel, language)}</span>
              </button>
            );
          })}
        </div>

        {/* Swipeable Letters Deck */}
        <div className="relative mt-6">
          {/* Desktop/Tablet floating side arrows */}
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={!canGoPrev}
            aria-label={t('letters.previous')}
            className="hidden sm:inline-flex absolute -left-3 lg:-left-5 top-1/2 z-10 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-emerald-border bg-white text-emerald-brand shadow-elevated transition-all hover:bg-emerald-brand hover:text-white disabled:opacity-35 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={!canGoNext}
            aria-label={t('letters.next')}
            className="hidden sm:inline-flex absolute -right-3 lg:-right-5 top-1/2 z-10 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-emerald-border bg-white text-emerald-brand shadow-elevated transition-all hover:bg-emerald-brand hover:text-white disabled:opacity-35 disabled:pointer-events-none"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            style={{ WebkitOverflowScrolling: 'touch' }}
            className="-mx-4 px-4 sm:mx-0 sm:px-2 flex snap-x snap-mandatory gap-3.5 sm:gap-6 overflow-x-auto no-scrollbar pb-3 pt-1 scroll-smooth overscroll-x-contain touch-pan-x"
          >
            {OFFICIAL_LETTERS.map((letter, idx) => {
              const isActive = activeIndex === idx;
              return (
                <article
                  key={letter.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`group relative flex w-[80vw] max-w-[340px] sm:w-[370px] lg:w-[410px] shrink-0 snap-center flex-col overflow-hidden rounded-[22px] border bg-white transition-all duration-300 ${
                    letter.featured
                      ? 'border-gold-brand/70 ring-1 ring-gold-brand/30 shadow-elevated'
                      : isActive
                      ? 'border-emerald-brand/45 shadow-elevated'
                      : 'border-emerald-border shadow-card opacity-95 hover:opacity-100'
                  }`}
                >
                  {/* Gold / Emerald top accent bar */}
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full ${
                      letter.featured
                        ? 'bg-gradient-to-r from-gold-brand via-gold-light to-emerald-brand'
                        : 'bg-gradient-to-r from-emerald-brand to-emerald-secondary'
                    }`}
                  />

                  {/* Clickable document preview */}
                  <button
                    type="button"
                    onClick={() => setLightbox({ open: true, index: idx })}
                    aria-label={`${getLocalizedText(letter.title, language)} — ${t('letters.tapToZoom')}`}
                    className="relative aspect-[4/5] sm:aspect-[3/4] max-h-[56dvh] sm:max-h-none w-full overflow-hidden bg-emerald-night/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-brand"
                  >
                    <img
                      src={letter.thumbnailUrl}
                      alt={getLocalizedText(letter.alt, language)}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />

                    {/* Subtle vignette at bottom for crisp zoom button */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-emerald-night/65 via-emerald-night/15 to-transparent"
                    />

                    {/* Top badges */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm backdrop-blur-sm ${
                          letter.featured
                            ? 'border border-gold-light/70 bg-gold-brand text-emerald-night'
                            : 'border border-white/25 bg-emerald-night/80 text-white'
                        }`}
                      >
                        {letter.featured && <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{getLocalizedText(letter.languageTag, language)}</span>
                      </span>

                      <span className="tabular-nums rounded-full border border-white/20 bg-emerald-night/75 px-2.5 py-0.5 text-[11px] font-semibold text-gold-light backdrop-blur-sm">
                        {idx + 1} / {OFFICIAL_LETTERS.length}
                      </span>
                    </div>

                    {/* Zoom prompt */}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-emerald-night/85 px-3 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-sm transition-colors group-hover:bg-emerald-brand">
                      <Maximize2 className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                      <span>{t('letters.tapToZoom')}</span>
                    </span>
                  </button>

                  {/* Document metadata */}
                  <div className="flex flex-1 flex-col gap-1 p-3.5 sm:p-5">
                    <p className="truncate text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-emerald-brand">
                      {getLocalizedText(letter.issuer, language)}
                    </p>
                    <h3 className="line-clamp-2 font-display text-sm sm:text-lg font-bold text-charcoal-ink leading-snug">
                      {getLocalizedText(letter.title, language)}
                    </h3>
                    <p className="line-clamp-2 sm:line-clamp-none text-xs sm:text-sm leading-relaxed text-muted-slate">
                      {getLocalizedText(letter.caption, language)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom controls: easy thumb dots + mobile prev/next */}
        <div className="mt-2 flex flex-col items-center gap-2 sm:flex-row sm:justify-between sm:gap-3">
          <div className="flex items-center justify-center gap-3 sm:order-2">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={!canGoPrev}
              aria-label={t('letters.previous')}
              className="inline-flex sm:hidden h-11 w-11 items-center justify-center rounded-full border border-emerald-border bg-white text-emerald-brand shadow-sm active:scale-95 disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-0.5">
              {OFFICIAL_LETTERS.map((letter, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={letter.id}
                    type="button"
                    onClick={() => scrollToIndex(idx)}
                    aria-label={getLocalizedText(letter.pillLabel, language)}
                    aria-current={isActive ? 'true' : undefined}
                    className="inline-flex h-10 min-w-[28px] items-center justify-center px-1"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all ${
                        isActive
                          ? letter.featured
                            ? 'w-7 bg-gold-brand'
                            : 'w-7 bg-emerald-brand'
                          : 'w-2.5 bg-emerald-border hover:bg-emerald-brand/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={!canGoNext}
              aria-label={t('letters.next')}
              className="inline-flex sm:hidden h-11 w-11 items-center justify-center rounded-full border border-emerald-border bg-white text-emerald-brand shadow-sm active:scale-95 disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs font-medium text-muted-slate sm:order-1">
            {t('letters.swipeHint')}
          </p>
        </div>
      </div>

      <Lightbox
        isOpen={lightbox.open}
        photos={OFFICIAL_LETTERS}
        initialIndex={lightbox.index}
        onClose={() => setLightbox((prev) => ({ ...prev, open: false }))}
      />
    </section>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText } from '../../utils/isSectionEmpty';
import { optimizeCloudinaryUrl } from '../../utils/cloudinary';

export function Lightbox({ photos = [], initialIndex = 0, isOpen, onClose }) {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setImgFailed(false);
    setZoomed(false);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && photos.length > 1) {
        setImgFailed(false);
        setCurrentIndex((prev) => (prev + 1) % photos.length);
      } else if (event.key === 'ArrowLeft' && photos.length > 1) {
        setImgFailed(false);
        setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, photos.length, onClose]);

  if (!isOpen || !photos.length) return null;

  const photo = photos[currentIndex] || photos[0];
  const rawSrc = photo.largeUrl || photo.thumbnailUrl || photo.url || '';
  const src = optimizeCloudinaryUrl(rawSrc, 1400);
  const alt = getLocalizedText(photo.alt, language) || getLocalizedText(photo.caption, language) || 'Mosque construction photo';
  const caption = getLocalizedText(photo.caption, language);

  const goPrev = () => {
    if (photos.length <= 1) return;
    setImgFailed(false);
    setZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (photos.length <= 1) return;
    setImgFailed(false);
    setZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const handleTouchStart = (e) => {
    if (zoomed) return;
    touchStartX.current = e.changedTouches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (zoomed || touchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
    touchStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-night/95 p-2 sm:p-4 backdrop-blur-sm overscroll-contain touch-pan-y"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-gold-brand/40 bg-emerald-forest text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-emerald-secondary px-4 py-2.5 sm:px-6 sm:py-3">
          <span className="tabular-nums text-xs sm:text-sm font-semibold text-gold-light">
            {t('lightbox.counter', { current: currentIndex + 1, total: photos.length })}
          </span>
          <div className="flex items-center gap-2">
            {src && !imgFailed && (
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-gold-brand/40 bg-emerald-night/50 px-3 text-xs font-semibold text-gold-light hover:bg-gold-brand hover:text-emerald-night"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" aria-hidden="true" /> : <ZoomIn className="h-4 w-4" aria-hidden="true" />}
                <span>{zoomed ? '1×' : '2×'}</span>
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t('lightbox.close')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`relative flex min-h-[220px] flex-1 max-h-[68dvh] sm:max-h-[72dvh] bg-emerald-night ${
            zoomed ? 'overflow-auto items-start justify-start touch-auto' : 'items-center justify-center overflow-hidden'
          }`}
        >
          {src && !imgFailed ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              onClick={() => setZoomed((prev) => !prev)}
              onError={() => setImgFailed(true)}
              className={
                zoomed
                  ? 'w-[185%] sm:w-[155%] max-w-none h-auto cursor-zoom-out'
                  : 'max-h-[68dvh] sm:max-h-[72dvh] w-full object-contain cursor-zoom-in'
              }
            />
          ) : (
            <div className="flex flex-col items-center gap-2 p-10 text-center text-emerald-tint">
              <ImageOff className="h-8 w-8 text-gold-light" aria-hidden="true" />
              <p className="text-sm">{t('lightbox.imageUnavailable')}</p>
            </div>
          )}

          {photos.length > 1 && !zoomed && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label={t('lightbox.previous')}
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-brand/50 bg-emerald-night/80 text-white hover:bg-gold-brand hover:text-emerald-forest"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={t('lightbox.next')}
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-brand/50 bg-emerald-night/80 text-white hover:bg-gold-brand hover:text-emerald-forest"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {(caption || photo.date) && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-secondary bg-emerald-forest px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-3.5 text-xs sm:text-sm">
            {caption && <p className="text-emerald-tint leading-relaxed">{caption}</p>}
            {photo.date && <span className="tabular-nums text-xs font-semibold text-gold-light">{photo.date}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

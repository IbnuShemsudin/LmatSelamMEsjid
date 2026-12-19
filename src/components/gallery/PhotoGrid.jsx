import React, { useState } from 'react';
import { Calendar, Expand, ImageOff } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText } from '../../utils/isSectionEmpty';
import { optimizeCloudinaryUrl } from '../../utils/cloudinary';

function PhotoCard({ photo, albumName, onOpen }) {
  const { language, t } = useLanguage();
  const [failed, setFailed] = useState(false);

  const captionEn = getLocalizedText(photo.caption, 'en');
  const captionAm = getLocalizedText(photo.caption, 'am');
  const primaryCaption = language === 'am' ? captionAm || captionEn : captionEn || captionAm;
  const secondaryCaption =
    language === 'am'
      ? captionEn && captionEn !== primaryCaption
        ? captionEn
        : ''
      : captionAm && captionAm !== primaryCaption
      ? captionAm
      : '';
  const alt =
    getLocalizedText(photo.alt, language) || primaryCaption || albumName || 'Construction photo';
  const thumbSrc = optimizeCloudinaryUrl(photo.thumbnailUrl || photo.largeUrl, 400);

  return (
    <figure className="group flex flex-col overflow-hidden rounded-[20px] border border-white/15 bg-emerald-forest/90 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold-brand/60 hover:shadow-elevated">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${alt}${photo.date ? ` (${photo.date})` : ''} — ${t('gallery.openLightboxHint')}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-emerald-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-light"
      >
        {thumbSrc && !failed ? (
          <>
            <img
              src={thumbSrc}
              alt={alt}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-night/85 via-emerald-night/15 to-transparent"
            />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 p-4 text-center text-emerald-tint/80">
            <ImageOff className="h-6 w-6 text-gold-light" aria-hidden="true" />
            <span className="text-xs">{t('lightbox.imageUnavailable')}</span>
          </div>
        )}

        {/* Top-left Architect's impression tag for Design renders */}
        {photo.isDesign && (
          <span className="absolute left-2 top-2 sm:left-3 sm:top-3 inline-flex max-w-[calc(100%-1rem)] items-center truncate rounded-full border border-gold-light/60 bg-gold-brand px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-emerald-night shadow-sm">
            {t('gallery.architectImpressionBadge')}
          </span>
        )}

        {/* Top-right expand cue on hover/focus */}
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-emerald-night/75 text-gold-light opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>

        {/* Bottom-left date stamp */}
        {photo.date && (
          <span className="tabular-nums absolute bottom-2 left-2 sm:bottom-3 sm:left-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-emerald-night/80 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-ivory-warm">
            <Calendar className="h-3 w-3 text-gold-light shrink-0" aria-hidden="true" />
            <span>{photo.date}</span>
          </span>
        )}
      </button>

      <figcaption className="flex flex-1 flex-col gap-1 sm:gap-1.5 p-2.5 sm:p-4">
        {albumName && (
          <span className="inline-flex max-w-full self-start truncate rounded-full border border-gold-brand/30 bg-white/5 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.1em] text-gold-light">
            {albumName}
          </span>
        )}

        {primaryCaption && (
          <p className="line-clamp-2 sm:line-clamp-none text-xs sm:text-sm font-medium leading-snug sm:leading-relaxed text-ivory-warm">{primaryCaption}</p>
        )}

        {secondaryCaption && (
          <p className="hidden sm:block text-xs leading-relaxed text-muted-sage">{secondaryCaption}</p>
        )}
      </figcaption>
    </figure>
  );
}

export function PhotoGrid({ photos = [], albumMap = {}, onOpenLightbox }) {
  if (!photos.length) return null;

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {photos.map((photo, index) => {
        const primaryAlbumId =
          photo.albumId || (Array.isArray(photo.albumIds) ? photo.albumIds[0] : '');
        return (
          <PhotoCard
            key={photo.id || `photo-${index}`}
            photo={photo}
            albumName={albumMap[primaryAlbumId] || ''}
            onOpen={() => onOpenLightbox(index)}
          />
        );
      })}
    </div>
  );
}

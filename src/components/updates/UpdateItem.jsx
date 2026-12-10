import React, { useState } from 'react';
import { Calendar, Expand, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../../utils/isSectionEmpty';
import { optimizeCloudinaryUrl } from '../../utils/cloudinary';
import { YouTubeFacade } from '../gallery/YouTubeFacade';

export function UpdateItem({ update, projectMap, isLatest = false, onViewPhotos }) {
  const { language, t } = useLanguage();
  const [failedImages, setFailedImages] = useState({});

  const title = getLocalizedText(update.title, language);
  const caption = getLocalizedText(update.caption, language);
  const images = Array.isArray(update.images) ? update.images : [];
  const projectName =
    update.projectId && projectMap[update.projectId]
      ? getLocalizedText(projectMap[update.projectId], language)
      : '';
  const hasVideo = !isPlaceholderValue(update.youtubeId);

  return (
    <li className="relative pl-9 pb-10 last:pb-0">
      <span
        aria-hidden="true"
        className={`absolute left-0 top-2 h-5 w-5 rounded-full border-2 border-white shadow-sm ${
          isLatest
            ? 'bg-gold-brand ring-4 ring-gold-soft'
            : 'bg-emerald-brand ring-4 ring-emerald-tint'
        }`}
      />

      <article className="relative overflow-hidden rounded-[20px] border border-emerald-border bg-white p-5 sm:p-6 shadow-card transition-shadow hover:shadow-md">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-brand via-emerald-secondary to-gold-brand"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-border bg-emerald-tint px-3 py-1 text-xs font-semibold text-emerald-brand tabular-nums">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <time dateTime={update.date}>{update.date}</time>
            </div>

            {isLatest && (
              <span className="rounded-full border border-gold-brand/40 bg-gold-soft px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-gold-text">
                {t('status.latestUpdateLabel')}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {images.length > 0 && (
              <span className="tabular-nums rounded-full border border-emerald-border bg-ivory px-2.5 py-0.5 text-xs font-medium text-muted-slate">
                {t('status.photoCountBadge', { count: images.length })}
              </span>
            )}

            {projectName && (
              <span className="rounded-full border border-emerald-border bg-emerald-tint px-3 py-0.5 text-xs font-semibold text-emerald-brand">
                {projectName}
              </span>
            )}
          </div>
        </div>

        {title && (
          <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-charcoal-ink">
            {title}
          </h3>
        )}
        {caption && (
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-muted-slate">{caption}</p>
        )}

        {images.length > 0 && (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {images.map((img, idx) => {
              const src = optimizeCloudinaryUrl(img.thumbnailUrl || img.largeUrl || img.url, 400);
              const alt = getLocalizedText(img.alt, language) || `${title} ${idx + 1}`;
              const failed = failedImages[idx];

              if (!src || failed) {
                return (
                  <div
                    key={idx}
                    className="flex aspect-[4/3] items-center justify-center rounded-xl border border-emerald-border bg-emerald-tint text-emerald-secondary"
                  >
                    <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                );
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onViewPhotos(images, idx)}
                  aria-label={alt}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-emerald-border bg-emerald-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-brand"
                >
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailedImages((prev) => ({ ...prev, [idx]: true }))}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-night/75 text-gold-light opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {hasVideo && (
          <div className="mt-4 rounded-2xl border border-emerald-border bg-ivory/50 p-1.5">
            <YouTubeFacade
              videoId={update.youtubeId}
              title={title || t('status.updateVideoTitle')}
              date={update.date}
            />
          </div>
        )}
      </article>
    </li>
  );
}

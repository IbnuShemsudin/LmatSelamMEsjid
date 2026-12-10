import React, { useState } from 'react';
import { ArrowUpRight, Camera, HeartHandshake, Image as ImageIcon, ZoomIn } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { calculateProgress } from '../../utils/calculations';
import { formatCurrency, formatPercentage } from '../../utils/formatCurrency';
import { getLocalizedText } from '../../utils/isSectionEmpty';
import { optimizeCloudinaryUrl } from '../../utils/cloudinary';
import { ProgressBar } from '../common/ProgressBar';
import { StatusBadge } from './StatusBadge';

const TOP_BORDER_BY_STATUS = {
  completed: 'border-t-emerald-brand',
  in_progress: 'border-t-gold-brand',
  not_started: 'border-t-emerald-border',
};

function PhotoThumb({ photo, alt, onClick }) {
  const [failed, setFailed] = useState(false);
  const rawSrc = photo?.thumbnailUrl || photo?.largeUrl || photo?.url;
  const src = optimizeCloudinaryUrl(rawSrc, 400);

  if (!src || failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-lg border border-emerald-border bg-emerald-tint text-emerald-secondary">
        <ImageIcon className="h-4 w-4 opacity-70" aria-hidden="true" />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={alt}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-emerald-border bg-emerald-tint focus-visible:ring-2 focus-visible:ring-gold-brand"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-105"
      />
    </button>
  );
}

export function ProjectCard({ project, currency = 'ETB', onViewPhotos, onSponsorProject }) {
  const { language, t } = useLanguage();
  const [coverFailed, setCoverFailed] = useState(false);

  const name = getLocalizedText(project.name, language);
  const description = getLocalizedText(project.description, language);
  const progress = calculateProgress(project.amountRaised, project.estimatedCost);
  const photos = Array.isArray(project.photos) ? project.photos : [];
  const coverPhoto = photos[0];
  const coverSrc = optimizeCloudinaryUrl(
    coverPhoto?.thumbnailUrl || coverPhoto?.largeUrl || coverPhoto?.url,
    720
  );
  const secondaryPhotos = photos.slice(1, 3);
  const topBorder = TOP_BORDER_BY_STATUS[project.status] || TOP_BORDER_BY_STATUS.not_started;

  return (
    <article
      className={`group/card flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-emerald-border border-t-4 ${topBorder} bg-white shadow-card motion-safe:transition-all motion-safe:duration-200 hover:-translate-y-0.5 hover:border-gold-brand/45 hover:shadow-elevated`}
    >
      <div>
        {/* Featured Cover Photo Header */}
        {coverPhoto && coverSrc && !coverFailed ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-forest">
            <button
              type="button"
              onClick={() => onViewPhotos(photos, 0)}
              aria-label={`${name} — ${t('projects.viewPhotos')}`}
              className="block h-full w-full text-left focus-visible:ring-2 focus-visible:ring-gold-brand"
            >
              <img
                src={coverSrc}
                alt={getLocalizedText(coverPhoto.alt, language) || name}
                loading="lazy"
                decoding="async"
                onError={() => setCoverFailed(true)}
                className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover/card:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-emerald-night/75 via-emerald-night/15 to-transparent"
              />
            </button>

            <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
              <StatusBadge status={project.status} />
              <span className="tabular-nums rounded-full bg-emerald-night/85 border border-gold-brand/40 px-3 py-1 text-xs font-bold text-gold-light backdrop-blur-sm">
                {formatPercentage(progress.clampedPercentage)} {t('projects.completedPct')}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onViewPhotos(photos, 0)}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-night/85 border border-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-emerald-brand"
            >
              <ZoomIn className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
              <span className="tabular-nums">
                {photos.length > 1 ? t('projects.photoCount', { count: photos.length }) : t('projects.viewPhotos')}
              </span>
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 border-b border-emerald-border/70 bg-ivory/60 px-5 py-3.5">
            <StatusBadge status={project.status} />
            <span className="tabular-nums inline-flex items-center rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-brand">
              {formatPercentage(progress.clampedPercentage)} {t('projects.completedPct')}
            </span>
          </div>
        )}

        <div className="p-5 sm:p-6 flex flex-col gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-charcoal-ink leading-snug group-hover/card:text-emerald-brand transition-colors">
              {name}
            </h3>
            {description && (
              <p className="mt-2 text-sm leading-relaxed text-muted-slate">{description}</p>
            )}
          </div>

          {secondaryPhotos.length > 0 ? (
            <div className="grid grid-cols-2 gap-2">
              {secondaryPhotos.map((photo, idx) => (
                <PhotoThumb
                  key={`${project.id}-photo-${idx + 1}`}
                  photo={photo}
                  alt={getLocalizedText(photo.alt, language) || `${name} photo ${idx + 2}`}
                  onClick={() => onViewPhotos(photos, idx + 1)}
                />
              ))}
            </div>
          ) : (
            photos.length === 0 && (
              <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-emerald-border bg-ivory/80 px-3.5 py-2.5 text-xs font-medium text-muted-slate">
                <Camera className="h-4 w-4 shrink-0 text-emerald-secondary" aria-hidden="true" />
                <span>{t('projects.photosPending')}</span>
              </div>
            )
          )}

          <div className="flex flex-col gap-3 rounded-xl border border-emerald-border/75 bg-ivory/75 p-3.5">
            <ProgressBar
              value={progress.clampedPercentage}
              label={`${name}: ${formatPercentage(progress.clampedPercentage)}`}
              heightClassName="h-2.5"
              fillClassName={
                project.status === 'completed'
                  ? 'bg-emerald-brand'
                  : 'bg-gradient-to-r from-emerald-brand to-gold-brand'
              }
            />

            <dl className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <dt className="text-muted-slate">{t('projects.estimatedCost')}</dt>
                <dd className="tabular-nums font-bold text-charcoal-ink mt-0.5">
                  {formatCurrency(progress.goal, currency)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-slate">{t('projects.amountRaised')}</dt>
                <dd className="tabular-nums font-bold text-emerald-brand mt-0.5">
                  {formatCurrency(progress.raised, currency)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-slate">{t('projects.remaining')}</dt>
                <dd className="tabular-nums font-bold text-gold-text mt-0.5">
                  {formatCurrency(progress.remaining, currency)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <div className="flex flex-wrap gap-2.5 border-t border-emerald-border/80 pt-4">
          {photos.length > 0 && (
            <button
              type="button"
              onClick={() => onViewPhotos(photos, 0)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-emerald-border bg-ivory px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-brand transition-colors hover:bg-emerald-tint"
            >
              <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t('projects.viewPhotos')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              onSponsorProject({
                type: 'project',
                id: project.id,
                title: project.name,
                amount: progress.remaining > 0 ? progress.remaining : progress.goal,
              })
            }
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-brand px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-deep"
          >
            <HeartHandshake className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
            <span>{t('projects.sponsorProject')}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

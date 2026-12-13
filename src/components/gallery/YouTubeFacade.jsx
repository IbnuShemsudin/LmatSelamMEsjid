import React, { useState } from 'react';
import { Play, VideoOff } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export function extractYouTubeId(input) {
  if (!input) return '';
  const trimmed = String(input).trim();
  if (!trimmed) return '';
  const urlMatch = trimmed.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?.*?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/
  );
  if (urlMatch) return urlMatch[1];
  return trimmed;
}

export function YouTubeFacade({
  videoId,
  title = 'Construction video walkthrough',
  date = '',
  eyebrow = '',
  className = '',
  aspectClass = 'aspect-video',
}) {
  const { t } = useLanguage();
  const [activated, setActivated] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const cleanId = extractYouTubeId(videoId);
  if (!cleanId) return null;

  const thumbnailUrl = `https://i.ytimg.com/vi/${encodeURIComponent(cleanId)}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(cleanId)}?rel=0`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-gold-brand/40 bg-emerald-night shadow-card ${aspectClass} ${className}`.trim()}
    >
      {activated ? (
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <div className="relative h-full w-full">
          {!thumbFailed ? (
            <img
              src={thumbnailUrl}
              alt={title}
              loading="lazy"
              decoding="async"
              onError={() => setThumbFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-emerald-secondary text-emerald-tint">
              <VideoOff className="h-8 w-8 text-gold-light" aria-hidden="true" />
              <span className="text-xs font-medium">{t('status.videoThumbPending')}</span>
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-emerald-night/90 via-emerald-night/30 to-transparent"
          />

          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-7">
            <div className="flex items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => setActivated(true)}
                aria-label={`${t('status.playVideo')}: ${title}`}
                className="inline-flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full bg-gold-brand text-emerald-forest shadow-lg transition-transform hover:scale-105 hover:bg-gold-light focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current ml-0.5" aria-hidden="true" />
              </button>

              <div className="min-w-0 text-left">
                {(eyebrow || date) && (
                  <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                    {[eyebrow, date].filter(Boolean).join(' · ')}
                  </p>
                )}
                <p className="mt-1 font-display text-lg sm:text-2xl font-bold text-white leading-snug line-clamp-2">
                  {title}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

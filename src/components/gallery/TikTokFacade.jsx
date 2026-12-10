import React, { useState } from 'react';
import { ExternalLink, Film, Play } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Extracts a numeric TikTok video ID from either a raw ID or a full tiktok.com/.../video/<id> URL.
 */
export function extractTikTokId(tiktokId, tiktokUrl) {
  if (tiktokId && /^\d+$/.test(String(tiktokId).trim())) {
    return String(tiktokId).trim();
  }
  if (typeof tiktokUrl === 'string') {
    const match = tiktokUrl.match(/\/video\/(\d+)/);
    if (match) return match[1];
  }
  return '';
}

export function TikTokFacade({
  tiktokId = '',
  tiktokUrl = '',
  thumbnailUrl = '',
  title = 'TikTok update',
  date = '',
  eyebrow = '',
  className = '',
}) {
  const { t } = useLanguage();
  const [activated, setActivated] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const cleanId = extractTikTokId(tiktokId, tiktokUrl);
  const resolvedUrl =
    tiktokUrl && /^https?:\/\//i.test(tiktokUrl.trim())
      ? tiktokUrl.trim()
      : cleanId
      ? `https://www.tiktok.com/video/${encodeURIComponent(cleanId)}`
      : '';

  if (!cleanId && !resolvedUrl) return null;

  const embedUrl = cleanId ? `https://www.tiktok.com/embed/v2/${encodeURIComponent(cleanId)}` : '';
  const hasThumb = Boolean(thumbnailUrl && !thumbFailed);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-gold-brand/40 bg-emerald-night shadow-card ${className}`.trim()}
    >
      {activated && embedUrl ? (
        <div className="flex flex-col items-center gap-3 bg-emerald-night/95 p-4">
          <div className="aspect-[9/16] w-full max-w-[325px] overflow-hidden rounded-xl border border-white/15 bg-black">
            <iframe
              src={embedUrl}
              title={title}
              loading="lazy"
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          {resolvedUrl && (
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-sage">
              <span>{t('gallery.tiktokFallbackNote')}</span>
              <a
                href={resolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-gold-light hover:underline"
              >
                <span>{t('gallery.watchOnTikTok')}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      ) : (
        <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-emerald-forest via-emerald-night to-emerald-deep p-5 sm:p-6">
          {hasThumb && (
            <>
              <img
                src={thumbnailUrl}
                alt={title}
                loading="lazy"
                decoding="async"
                onError={() => setThumbFailed(true)}
                className="absolute inset-0 h-full w-full object-cover opacity-50"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-emerald-night/95 via-emerald-night/45 to-emerald-night/40"
              />
            </>
          )}

          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-brand/45 bg-emerald-night/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-light">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('gallery.tiktokSourceLabel')}</span>
            </span>

            {date && (
              <span className="tabular-nums rounded-full border border-white/15 bg-emerald-night/75 px-3 py-1 text-xs font-semibold text-ivory-warm">
                {date}
              </span>
            )}
          </div>

          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-4 min-w-0">
              {embedUrl && (
                <button
                  type="button"
                  onClick={() => setActivated(true)}
                  aria-label={`${t('status.playVideo')}: ${title}`}
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-brand text-emerald-night shadow-lg transition-transform hover:scale-105 hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
                </button>
              )}

              <div className="min-w-0">
                {eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {eyebrow}
                  </p>
                )}
                <p className="mt-0.5 font-display text-lg sm:text-xl font-bold text-white leading-snug line-clamp-2">
                  {title}
                </p>
              </div>
            </div>

            {resolvedUrl && (
              <a
                href={resolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 self-start sm:self-end rounded-full border border-gold-brand/50 bg-emerald-night/80 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-night"
              >
                <span>{t('gallery.watchOnTikTok')}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

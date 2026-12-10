import React from 'react';
import { ChevronDown, ExternalLink, Images } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export function LoadMoreButton({
  visibleCount,
  totalCount,
  hasMore,
  onLoadMore,
  playlistUrl,
  cloudinaryAlbumUrl,
}) {
  const { t } = useLanguage();
  const progressPct = totalCount > 0 ? Math.min(100, Math.round((visibleCount / totalCount) * 100)) : 0;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 pt-2">
      {/* Subtle visual ratio bar showing loaded vs total items */}
      {totalCount > 0 && (
        <div className="flex w-full max-w-xs flex-col items-center gap-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-brand to-gold-light transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="tabular-nums text-xs font-medium text-muted-sage">
            {t('gallery.showingCount', { shown: visibleCount, total: totalCount })}
          </p>
        </div>
      )}

      {(hasMore || cloudinaryAlbumUrl) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {hasMore && (
            <button
              type="button"
              onClick={onLoadMore}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gold-brand px-7 py-3 text-sm sm:text-base font-bold text-emerald-night shadow-md transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
            >
              <span>{t('gallery.loadMore')}</span>
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          )}

          {cloudinaryAlbumUrl && (
            <a
              href={cloudinaryAlbumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-gold-brand/60 bg-emerald-forest px-7 py-3 text-sm sm:text-base font-semibold text-gold-light shadow-sm transition-colors hover:bg-gold-brand hover:text-emerald-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
            >
              <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t('gallery.seeMoreCloudinary')}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {playlistUrl && (
        <a
          href={playlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-light hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          <span>{t('gallery.youtubePlaylist')}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

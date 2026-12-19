import React, { useRef } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText } from '../../utils/isSectionEmpty';

export function AlbumTabs({ albums = [], activeAlbum, albumCounts = {}, onSelectAlbum }) {
  const { language, t } = useLanguage();
  const tabRefs = useRef([]);

  if (!albums.length) return null;

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % albums.length;
      onSelectAlbum(albums[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + albums.length) % albums.length;
      onSelectAlbum(albums[prev].id);
      tabRefs.current[prev]?.focus();
    }
  };

  return (
    <div className="-mx-4 px-4 sm:mx-0 sm:px-0 sm:flex sm:justify-center">
      <div
        role="tablist"
        aria-label={t('gallery.albumTabsLabel')}
        className="flex w-full snap-x snap-mandatory items-center justify-start gap-2 overflow-x-auto no-scrollbar rounded-2xl border border-white/15 bg-emerald-forest/80 p-2 shadow-card sm:inline-flex sm:w-auto sm:flex-wrap sm:justify-center sm:overflow-visible"
      >
        {albums.map((album, idx) => {
          const isActive = activeAlbum === album.id;
          const count = albumCounts[album.id];
          const showCount = typeof count === 'number';

          return (
            <button
              key={album.id}
              id={`album-tab-${album.id}`}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="gallery-album-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelectAlbum(album.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light ${
                isActive
                  ? 'bg-gold-brand text-emerald-night shadow-sm'
                  : 'bg-white/5 text-ivory-warm hover:bg-white/15'
              }`}
            >
              <span>{getLocalizedText(album.name, language)}</span>
              {showCount && (
                <span
                  className={`tabular-nums rounded-full px-2 py-0.5 text-xs font-bold ${
                    isActive
                      ? 'bg-emerald-night/15 text-emerald-night'
                      : 'bg-white/10 text-gold-light'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

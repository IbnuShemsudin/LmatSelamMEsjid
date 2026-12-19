import React, { useMemo, useState } from 'react';
import { ArrowRight, Camera, ExternalLink, Sparkles, Video } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getLocalizedText, hasVideoSource, isPlaceholderValue } from '../utils/isSectionEmpty';
import { SectionTitle } from '../components/common/SectionTitle';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { AlbumTabs } from '../components/gallery/AlbumTabs';
import { PhotoGrid } from '../components/gallery/PhotoGrid';
import { LoadMoreButton } from '../components/gallery/LoadMoreButton';
import { YouTubeFacade } from '../components/gallery/YouTubeFacade';
import { VideoEntryCard, resolveVideoTitle } from '../components/gallery/VideoEntryCard';
import { Lightbox } from '../components/gallery/Lightbox';

export function Gallery({ galleryData }) {
  const { language, t } = useLanguage();
  const initialBatch = Number(galleryData?.initialCount) > 0 ? Number(galleryData.initialCount) : 12;

  const [activeAlbum, setActiveAlbum] = useState('all');
  const [visibleLimit, setVisibleLimit] = useState(initialBatch);
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const albums = useMemo(
    () => (Array.isArray(galleryData?.albums) ? galleryData.albums : []),
    [galleryData]
  );
  const allPhotos = useMemo(
    () => (Array.isArray(galleryData?.photos) ? galleryData.photos : []),
    [galleryData]
  );
  const allVideos = useMemo(
    () => (Array.isArray(galleryData?.videos) ? galleryData.videos.filter(hasVideoSource) : []),
    [galleryData]
  );

  const albumMap = useMemo(() => {
    const map = {};
    for (const album of albums) {
      if (album?.id) {
        map[album.id] = getLocalizedText(album.name, language);
      }
    }
    return map;
  }, [albums, language]);

  const getItemAlbums = (item) => {
    const ids = new Set();
    if (item?.albumId) ids.add(item.albumId);
    if (Array.isArray(item?.albumIds)) {
      for (const id of item.albumIds) {
        if (id) ids.add(id);
      }
    }
    return ids;
  };

  // Counts reflect photos inside each photo album tab so totals match the photo grid
  const albumCounts = useMemo(() => {
    const counts = { all: allPhotos.length };
    for (const album of albums) {
      if (album?.id && album.id !== 'all') {
        counts[album.id] = 0;
      }
    }
    for (const p of allPhotos) {
      for (const id of getItemAlbums(p)) {
        counts[id] = (counts[id] || 0) + 1;
      }
    }
    return counts;
  }, [albums, allPhotos]);

  const filteredPhotos = useMemo(() => {
    const filtered = activeAlbum === 'all'
      ? allPhotos
      : allPhotos.filter((p) => getItemAlbums(p).has(activeAlbum));

    return [...filtered].sort((a, b) => {
      const aName = (a.thumbnailUrl || a.largeUrl || a.id || '').split('/').pop();
      const bName = (b.thumbnailUrl || b.largeUrl || b.id || '').split('/').pop();
      return aName.localeCompare(bName, undefined, { numeric: true, sensitivity: 'base' });
    });
  }, [allPhotos, activeAlbum]);

  const visiblePhotos = filteredPhotos.slice(0, visibleLimit);
  const hasMore = visibleLimit < filteredPhotos.length;

  const handleSelectAlbum = (albumId) => {
    setActiveAlbum(albumId);
    setVisibleLimit(initialBatch);
  };

  const hasFeaturedVideo = !isPlaceholderValue(galleryData?.featuredVideoId);
  const totalVideoCount = allVideos.length + (hasFeaturedVideo ? 1 : 0);
  const playlistUrl = !isPlaceholderValue(galleryData?.playlistUrl) ? galleryData.playlistUrl : '';
  const cloudinaryAlbumUrl = !isPlaceholderValue(galleryData?.cloudinaryAlbumUrl)
    ? galleryData.cloudinaryAlbumUrl
    : '';

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-night via-emerald-forest to-emerald-deep text-ivory-warm py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-gold-brand/20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gold-brand/10 blur-3xl"
      />
      <GeometricPattern tone="dark" />

      <div className="relative mx-auto max-w-7xl flex flex-col gap-12">
        {/* Centered Header & Interactive Quick-Jump Bar (Photos vs Videos) */}
        <div className="flex flex-col items-center gap-6">
          <SectionTitle
            eyebrow={t('gallery.eyebrow')}
            title={t('gallery.title')}
            highlight={t('gallery.highlight')}
            subtitle={t('gallery.subtitle')}
            align="center"
            dark
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            {allPhotos.length > 0 && (
              <a
                href="#gallery-photos"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:border-gold-brand hover:bg-white/15"
              >
                <Camera className="h-4 w-4 text-gold-light" aria-hidden="true" />
                <span className="tabular-nums font-bold">{allPhotos.length}</span>
                <span className="text-ivory-warm">{t('gallery.photosCountLabel')}</span>
              </a>
            )}

            {totalVideoCount > 0 && (
              <a
                href="#gallery-videos"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-gold-brand/60 bg-gold-brand/15 px-5 py-2 text-xs sm:text-sm font-semibold text-gold-light shadow-sm transition-colors hover:bg-gold-brand hover:text-emerald-night"
              >
                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums font-bold">{totalVideoCount}</span>
                <span>{t('gallery.videosCountLabel')}</span>
              </a>
            )}
          </div>
        </div>

        {/* SUBSECTION 1: CLEAR IMAGES ARCHIVE (Design & Current Site Photos) */}
        <div id="gallery-photos" className="scroll-mt-24 flex flex-col gap-7">
          <div className="flex flex-col gap-3 border-b border-white/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-brand/40 bg-emerald-night/80 text-gold-light shadow-sm">
                <Camera className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {t('gallery.photosHeading')}
                </h3>
                <p className="mt-1 text-sm text-emerald-tint/85">{t('gallery.photosSubtitle')}</p>
              </div>
            </div>
          </div>

          {albums.length > 0 && (
            <AlbumTabs
              albums={albums}
              activeAlbum={activeAlbum}
              albumCounts={albumCounts}
              onSelectAlbum={handleSelectAlbum}
            />
          )}

          <div
            id="gallery-album-panel"
            role="tabpanel"
            aria-labelledby={albums.length > 0 ? `album-tab-${activeAlbum}` : undefined}
            className="flex flex-col gap-8"
          >
            {filteredPhotos.length > 0 ? (
              <>
                <PhotoGrid
                  photos={visiblePhotos}
                  albumMap={albumMap}
                  onOpenLightbox={(index) => setLightbox({ open: true, index })}
                />

                <LoadMoreButton
                  visibleCount={visiblePhotos.length}
                  totalCount={filteredPhotos.length}
                  hasMore={hasMore}
                  onLoadMore={() => setVisibleLimit((prev) => prev + initialBatch)}
                  playlistUrl=""
                  cloudinaryAlbumUrl={cloudinaryAlbumUrl}
                />
              </>
            ) : (
              <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-10 text-center">
                <p className="text-sm text-muted-sage">{t('gallery.noAlbumPhotos')}</p>
              </div>
            )}
          </div>
        </div>

        {/* SUBSECTION 2: DEDICATED VIDEOS SECTION (Always clear and accessible) */}
        {totalVideoCount > 0 && (
          <div
            id="gallery-videos"
            className="scroll-mt-24 rounded-[22px] sm:rounded-[26px] border border-gold-brand/40 bg-emerald-night/60 p-4 sm:p-8 shadow-elevated flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-brand/45 bg-gold-brand text-emerald-night shadow-sm">
                  <Video className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {t('gallery.videosHeading')}
                  </h3>
                  <p className="mt-1 text-sm text-emerald-tint/85">{t('gallery.videosSubtitle')}</p>
                </div>
              </div>

              {playlistUrl && (
                <a
                  href={playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start sm:self-center rounded-full border border-gold-brand/50 bg-emerald-forest px-4 py-2 text-xs sm:text-sm font-semibold text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-night"
                >
                  <span>{t('gallery.youtubePlaylist')}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>

            {hasFeaturedVideo && (
              <div className="rounded-2xl border border-gold-brand/30 bg-emerald-forest/80 p-2 sm:p-3">
                <YouTubeFacade
                  videoId={galleryData.featuredVideoId}
                  title={
                    getLocalizedText(galleryData.featuredVideoTitle, language) ||
                    t('gallery.featuredVideoFallback')
                  }
                  date={galleryData.featuredVideoDate}
                  eyebrow={t('gallery.featuredVideoEyebrow')}
                  aspectClass="aspect-[16/9] sm:aspect-[16/8]"
                />
              </div>
            )}

            {allVideos.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-5 ${
                  allVideos.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl'
                }`}
              >
                {allVideos.map((vid, idx) => (
                  <VideoEntryCard
                    key={`${vid.youtubeId || vid.tiktokId || vid.tiktokUrl || vid.videoUrl || 'vid'}-${idx}`}
                    video={vid}
                    title={resolveVideoTitle(vid, language, t('gallery.videoItemFallback'))}
                    eyebrow={albumMap[vid.albumId] || ''}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Closing Donate Now Architectural Band */}
        <div className="relative overflow-hidden rounded-[24px] border border-gold-light/50 bg-gradient-to-r from-gold-brand via-gold-brand to-gold-light p-6 sm:p-8 text-emerald-night shadow-elevated">
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-night/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-emerald-night">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('gallery.closingDonateEyebrow')}</span>
              </span>
              <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-emerald-night">
                {t('gallery.closingDonateText')}
              </p>
            </div>

            <a
              href="#donate"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 self-start md:self-center rounded-full bg-emerald-night px-7 py-3.5 text-base font-bold text-white shadow-md transition-colors hover:bg-emerald-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-night"
            >
              <span>{t('hero.donateNow')}</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <Lightbox
        isOpen={lightbox.open}
        photos={filteredPhotos}
        initialIndex={lightbox.index}
        onClose={() => setLightbox((prev) => ({ ...prev, open: false }))}
      />
    </section>
  );
}

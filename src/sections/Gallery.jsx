import React, { useMemo, useState } from 'react';
import { ArrowRight, Camera, Sparkles, Video } from 'lucide-react';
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

  const albumCounts = useMemo(() => {
    const counts = { all: allPhotos.length + allVideos.length };
    for (const album of albums) {
      if (album?.id && album.id !== 'all') {
        counts[album.id] = 0;
      }
    }
    for (const p of allPhotos) {
      if (p?.albumId) counts[p.albumId] = (counts[p.albumId] || 0) + 1;
    }
    for (const v of allVideos) {
      if (v?.albumId) counts[v.albumId] = (counts[v.albumId] || 0) + 1;
    }
    return counts;
  }, [albums, allPhotos, allVideos]);

  const filteredPhotos = useMemo(() => {
    if (activeAlbum === 'all') return allPhotos;
    return allPhotos.filter((p) => p.albumId === activeAlbum);
  }, [allPhotos, activeAlbum]);

  const filteredVideos = useMemo(() => {
    if (activeAlbum === 'all') return allVideos;
    return allVideos.filter((v) => v.albumId === activeAlbum);
  }, [allVideos, activeAlbum]);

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
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-gold-brand/10 blur-3xl"
      />
      <GeometricPattern tone="dark" />

      <div className="relative mx-auto max-w-7xl flex flex-col gap-10">
        {/* Centered Header & Live Archive Stats */}
        <div className="flex flex-col items-center gap-6">
          <SectionTitle
            eyebrow={t('gallery.eyebrow')}
            title={t('gallery.title')}
            highlight={t('gallery.highlight')}
            subtitle={t('gallery.subtitle')}
            align="center"
            dark
          />

          <div className="inline-flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs shadow-sm">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span className="tabular-nums font-bold text-sm text-white">{allPhotos.length}</span>
              <span className="text-muted-sage">{t('gallery.photosCountLabel')}</span>
            </div>

            {totalVideoCount > 0 && (
              <>
                <span aria-hidden="true" className="h-4 w-px bg-white/15" />
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  <span className="tabular-nums font-bold text-sm text-white">{totalVideoCount}</span>
                  <span className="text-muted-sage">{t('gallery.videosCountLabel')}</span>
                </div>
              </>
            )}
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

        {hasFeaturedVideo && (
          <div className="rounded-3xl border border-gold-brand/30 bg-emerald-forest/80 p-2 sm:p-3 shadow-elevated">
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

        <div
          id="gallery-album-panel"
          role="tabpanel"
          aria-labelledby={albums.length > 0 ? `album-tab-${activeAlbum}` : undefined}
          className="flex flex-col gap-10"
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
                playlistUrl={playlistUrl}
                cloudinaryAlbumUrl={cloudinaryAlbumUrl}
              />
            </>
          ) : (
            <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-10 text-center">
              <p className="text-sm text-muted-sage">{t('gallery.noAlbumPhotos')}</p>
            </div>
          )}

          {filteredVideos.length > 0 && (
            <div className="flex flex-col gap-5 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-gold-light">
                <Video className="h-4 w-4" aria-hidden="true" />
                <span>{t('gallery.videosHeading')}</span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {filteredVideos.map((vid, idx) => (
                  <VideoEntryCard
                    key={`${vid.youtubeId || vid.tiktokId || vid.tiktokUrl || vid.videoUrl || 'vid'}-${idx}`}
                    video={vid}
                    title={resolveVideoTitle(vid, language, t('gallery.videoItemFallback'))}
                    eyebrow={albumMap[vid.albumId] || ''}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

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

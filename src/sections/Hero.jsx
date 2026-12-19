import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Building2,
  Film,
  HeartHandshake,
  MapPin,
  Pause,
  Play,
  PlayCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { getLocalizedText, hasVideoSource, isPlaceholderValue } from '../utils/isSectionEmpty';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';
import { Button } from '../components/common/Button';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { ProgressCard } from '../components/campaign/ProgressCard';

const YouTubeFacade = lazy(() =>
  import('../components/gallery/YouTubeFacade').then((m) => ({ default: m.YouTubeFacade }))
);
const VideoEntryCard = lazy(() =>
  import('../components/gallery/VideoEntryCard').then((m) => ({ default: m.VideoEntryCard }))
);

export function Hero({ campaign, settings, galleryData }) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isSlowConnection, setIsSlowConnection] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn) {
      const slow = Boolean(conn.saveData) || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g';
      setIsSlowConnection(slow);
    }
  }, []);

  const label = getLocalizedText(campaign.campaignLabel, language);
  const headlineLine1 = getLocalizedText(campaign.headline?.line1, language);
  const headlineLine2 = getLocalizedText(campaign.headline?.line2, language);
  const description = getLocalizedText(campaign.description, language);
  const closingLine = getLocalizedText(campaign.closingLine, language);
  const locationText = getLocalizedText(campaign.location, language);
  const officialMosqueName = getLocalizedText(campaign.mosqueName, language);
  const approvedTagline =
    campaign.tagline?.approved === true ? getLocalizedText(campaign.tagline, language) : '';

  const rawHeroImage = !isPlaceholderValue(campaign.heroImage) ? campaign.heroImage : '';
  const heroImagePath = optimizeCloudinaryUrl(rawHeroImage, 1280);
  const showHeroImage = Boolean(heroImagePath && !imageError);

  // Hero background video support (string or { mp4, webm, poster })
  const rawVideo = campaign.heroVideo;
  const videoMp4 =
    typeof rawVideo === 'string'
      ? !isPlaceholderValue(rawVideo)
        ? rawVideo
        : ''
      : !isPlaceholderValue(rawVideo?.mp4)
      ? rawVideo.mp4
      : '';
  const videoWebm =
    typeof rawVideo === 'object' && rawVideo && !isPlaceholderValue(rawVideo.webm)
      ? rawVideo.webm
      : '';
  const videoPoster =
    (typeof rawVideo === 'object' && rawVideo && !isPlaceholderValue(rawVideo.poster)
      ? optimizeCloudinaryUrl(rawVideo.poster, 1280)
      : '') || heroImagePath;

  const hasHeroVideo = Boolean(videoMp4 || videoWebm);
  const heroVideoMimeType = videoMp4.toLowerCase().endsWith('.mp4') ? 'video/mp4' : undefined;
  const canPlayBgVideo = hasHeroVideo && !videoError && !prefersReducedMotion && !isSlowConnection;
  const isBackgroundMode = campaign.heroStyle === 'background';
  const hasFeaturedVideo = !isPlaceholderValue(campaign.featuredVideoId);
  const galleryFeaturedId = !isPlaceholderValue(galleryData?.featuredVideoId)
    ? galleryData.featuredVideoId
    : '';
  const galleryVideos = Array.isArray(galleryData?.videos)
    ? galleryData.videos.filter(hasVideoSource)
    : [];
  const modalGalleryVideos = galleryVideos.filter((v) => !v.videoUrl || v.videoUrl !== videoMp4);
  const hasYouTubeShowcase = Boolean(hasFeaturedVideo || galleryFeaturedId || galleryVideos.length > 0);
  const hasPlayableVideos = hasHeroVideo || hasYouTubeShowcase;
  const heroAlt = getLocalizedText(campaign.heroImageAlt, language) || campaign.affiliation;

  useEffect(() => {
    if (!isVideoModalOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsVideoModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoModalOpen]);

  const openVideoModal = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
      setVideoPaused(true);
    }
    setIsVideoModalOpen(true);
  };

  const toggleBgVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setVideoPaused(false);
    } else {
      el.pause();
      setVideoPaused(true);
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-night via-emerald-brand to-emerald-night text-white pb-16 sm:pb-24 border-b border-gold-brand/30"
    >
      {/* Muted looping Hero background video (when configured and not on slow-data / reduced-motion) */}
      {canPlayBgVideo ? (
        <div aria-hidden="true" className="absolute inset-0 bg-emerald-night">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={videoPoster || undefined}
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover object-center opacity-55"
          >
            {videoWebm && <source src={videoWebm} type="video/webm" />}
            {videoMp4 && <source src={videoMp4} type={heroVideoMimeType} />}
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-night/80 via-emerald-forest/65 to-emerald-night/95" />
        </div>
      ) : showHeroImage && isBackgroundMode ? (
        <div aria-hidden="true" className="absolute inset-0 bg-emerald-brand">
          <img
            src={heroImagePath}
            alt=""
            loading="eager"
            decoding="async"
            fetchpriority="high"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-night/85 via-emerald-forest/75 to-emerald-night/95" />
        </div>
      ) : showHeroImage ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={heroImagePath}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full scale-110 object-cover opacity-[0.14] blur-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-night/80 via-emerald-brand/75 to-emerald-night" />
        </div>
      ) : null}

      {/* Atmospheric golden dome skylight & side vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,_rgba(245,218,138,0.20),_transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,_rgba(10,107,58,0.35),_rgba(15,51,36,0.75))]"
      />
      <GeometricPattern tone="dark" />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        {canPlayBgVideo && (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={toggleBgVideo}
              aria-label={videoPaused ? t('hero.playBgVideo') : t('hero.pauseBgVideo')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-gold-brand/45 bg-emerald-night/75 px-3.5 py-1.5 text-xs font-semibold text-gold-light backdrop-blur-sm transition-colors hover:bg-emerald-forest"
            >
              {videoPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{videoPaused ? t('hero.playBgVideo') : t('hero.pauseBgVideo')}</span>
            </button>
          </div>
        )}

        {showHeroImage && isBackgroundMode && campaign.isArchitectImpression && (
          <div className="mb-4 flex justify-center sm:justify-end">
            <span className="inline-flex items-center rounded-full border border-gold-brand/50 bg-emerald-night/80 px-3.5 py-1 text-xs font-semibold text-gold-light backdrop-blur-sm">
              {t('hero.architectImpression')}
            </span>
          </div>
        )}

        <div className="mx-auto flex max-w-4xl flex-col items-center text-center gap-5">
          {label && (
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent via-gold-brand/60 to-gold-light"
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-brand/55 bg-emerald-night/55 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.22em] text-gold-light shadow-sm backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                <span>{label}</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent via-gold-brand/60 to-gold-light"
              />
            </div>
          )}

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.85rem] font-bold leading-[1.08] tracking-tight drop-shadow-[0_6px_24px_rgba(6,30,19,0.55)]">
            <span className="block text-white">{headlineLine1}</span>
            {headlineLine2 && (
              <span className="block text-gold-light mt-2">{headlineLine2}</span>
            )}
          </h1>

          {/* Subtle gold architectural divider */}
          <div aria-hidden="true" className="flex items-center justify-center gap-2 py-0.5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-brand/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-brand/70" />
          </div>

          {approvedTagline && (
            <p className="text-sm sm:text-base font-medium italic text-gold-soft">{approvedTagline}</p>
          )}

          {description && (
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-emerald-tint/95 drop-shadow-sm">
              {description}
            </p>
          )}

          <div className="mt-3 flex w-full sm:w-auto flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button
              variant="gold"
              size="lg"
              href="#donate"
              className="w-full sm:w-auto rounded-full bg-gradient-to-b from-gold-light via-gold-brand to-gold-brand px-8 py-4 text-base shadow-[0_12px_34px_-4px_rgba(201,154,46,0.55)] ring-1 ring-gold-light/60 hover:brightness-105"
            >
              <HeartHandshake className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t('hero.donateNow')}</span>
            </Button>

            {hasPlayableVideos ? (
              <Button
                variant="outline-light"
                size="lg"
                onClick={openVideoModal}
                className="w-full sm:w-auto rounded-full border-gold-light/65 bg-emerald-night/65 px-7 py-3.5 sm:py-4 text-base text-gold-light backdrop-blur-md hover:bg-emerald-forest/90 hover:text-white"
              >
                <PlayCircle className="h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{t('hero.watchVideos')}</span>
              </Button>
            ) : (
              <Button
                variant="outline-light"
                size="lg"
                href="#gallery"
                className="w-full sm:w-auto rounded-full border-gold-light/65 bg-emerald-night/65 px-7 py-3.5 sm:py-4 text-base text-gold-light backdrop-blur-md hover:bg-emerald-forest/90 hover:text-white"
              >
                <PlayCircle className="h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{t('hero.watchVideos')}</span>
              </Button>
            )}

            {hasFeaturedVideo ? (
              <Button
                variant="outline-light"
                size="lg"
                href="#status"
                className="w-full sm:w-auto rounded-full border-white/25 bg-emerald-night/45 px-6 py-3.5 sm:py-4 text-sm sm:text-base backdrop-blur-md hover:bg-emerald-forest/80"
              >
                <Film className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{t('hero.watchStory')}</span>
              </Button>
            ) : (
              <Button
                variant="outline-light"
                size="lg"
                href="#projects"
                className="w-full sm:w-auto rounded-full border-white/25 bg-emerald-night/45 px-6 py-3.5 sm:py-4 text-sm sm:text-base backdrop-blur-md hover:bg-emerald-forest/80"
              >
                <span>{t('hero.viewProgress')}</span>
                <ArrowDownRight className="h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        {/* Framed cinematic showcase OR labeled placeholder frame */}
        {(!showHeroImage || !isBackgroundMode) && (
          <div className="mx-auto mt-12 sm:mt-14 max-w-5xl">
            <div className="relative rounded-[30px] border border-gold-brand/50 bg-gradient-to-b from-gold-brand/25 via-emerald-forest/75 to-emerald-night/90 p-2 sm:p-3 shadow-[0_32px_80px_-16px_rgba(4,20,13,0.85)]">
              {/* Subtle corner filigree accents */}
              <span aria-hidden="true" className="pointer-events-none absolute left-4 top-4 z-20 h-4 w-4 rounded-tl-md border-l-2 border-t-2 border-gold-light/65" />
              <span aria-hidden="true" className="pointer-events-none absolute right-4 top-4 z-20 h-4 w-4 rounded-tr-md border-r-2 border-t-2 border-gold-light/65" />

              <div className="relative overflow-hidden rounded-[22px] bg-emerald-night ring-1 ring-inset ring-gold-brand/35">
                {showHeroImage ? (
                  <div className="group relative aspect-[16/10] sm:aspect-[21/9] w-full bg-emerald-forest">
                    <img
                      src={heroImagePath}
                      alt={heroAlt}
                      loading="eager"
                      decoding="async"
                      fetchpriority="high"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-[center_45%] motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-[1.015]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-emerald-night/95 via-emerald-night/20 to-emerald-night/20"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_55%,_rgba(15,51,36,0.45)_100%)]"
                    />

                    {campaign.isArchitectImpression && (
                      <span className="absolute right-3 top-3 sm:right-5 sm:top-5 rounded-full border border-gold-brand/60 bg-emerald-night/85 px-3 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-gold-light shadow-md backdrop-blur-md">
                        {t('hero.architectImpression')}
                      </span>
                    )}

                    {(officialMosqueName || locationText) && (
                      <div className="pointer-events-none absolute inset-x-3 bottom-10 sm:inset-x-5 sm:bottom-16 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 rounded-full border border-gold-brand/35 bg-emerald-night/80 px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-sm font-medium text-ivory-warm shadow-md backdrop-blur-md">
                          <MapPin className="h-3.5 w-3.5 text-gold-light shrink-0" aria-hidden="true" />
                          <span className="truncate">{[officialMosqueName, locationText].filter(Boolean).join(' · ')}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/10] sm:aspect-[21/9] w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-forest via-emerald-night to-emerald-deep px-6 py-10 text-center">
                    <GeometricPattern tone="dark" />
                    <div className="relative z-10 flex flex-col items-center gap-3 max-w-md">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-brand/40 bg-emerald-brand/40 p-2 shadow-sm">
                        <img
                          src="/images/branding/amu-msj-logo.png"
                          alt={t('common.logoAlt', { name: campaign.affiliation })}
                          className="h-full w-full rounded-lg object-contain"
                        />
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-brand/40 bg-emerald-forest/80 px-3 py-1 text-xs font-semibold text-gold-light">
                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('hero.photoPendingTitle')}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-emerald-tint/85 leading-relaxed">
                        {t('hero.photoPendingSubtitle')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Elevated Progress card overlapping the cinematic frame */}
        <div
          className={`relative z-10 mx-auto max-w-4xl px-0 sm:px-6 ${
            showHeroImage && isBackgroundMode ? 'mt-10 sm:mt-12' : '-mt-6 sm:-mt-16'
          }`}
        >
          <ProgressCard campaign={campaign} settings={settings} />
        </div>

        {closingLine && (
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm sm:text-base text-emerald-tint/90 leading-relaxed">
            {closingLine}
          </p>
        )}
      </div>

      {/* Campaign Video Showcase Modal */}
      {isVideoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hero-video-modal-title"
          onClick={() => setIsVideoModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-night/90 p-2 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-gold-brand/45 bg-emerald-forest text-white shadow-elevated"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/15 px-5 py-4 sm:px-6">
              <div>
                <h2 id="hero-video-modal-title" className="font-display text-lg sm:text-xl font-bold text-white">
                  {t('hero.videoModalTitle')}
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-emerald-tint/85">
                  {t('hero.videoModalSubtitle')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                aria-label={t('hero.closeVideoModal')}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-gold-brand hover:text-emerald-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-light"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
              {hasHeroVideo && (
                <div className="overflow-hidden rounded-2xl border border-gold-brand/35 bg-black shadow-card">
                  <video
                    controls
                    autoPlay={!prefersReducedMotion}
                    playsInline
                    preload="metadata"
                    poster={videoPoster || undefined}
                    className="aspect-video w-full bg-black"
                  >
                    {videoWebm && <source src={videoWebm} type="video/webm" />}
                    {videoMp4 && <source src={videoMp4} type={heroVideoMimeType} />}
                  </video>
                </div>
              )}

              {(hasFeaturedVideo || galleryFeaturedId) && (
                <Suspense fallback={<div className="aspect-video w-full rounded-2xl bg-emerald-night/70" />}>
                  <YouTubeFacade
                    videoId={campaign.featuredVideoId || galleryFeaturedId}
                    title={
                      getLocalizedText(galleryData?.featuredVideoTitle, language) ||
                      t('hero.watchStory')
                    }
                    date={galleryData?.featuredVideoDate || ''}
                  />
                </Suspense>
              )}

              {modalGalleryVideos.length > 0 && (
                <Suspense fallback={null}>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {modalGalleryVideos.map((vid, idx) => (
                      <VideoEntryCard
                        key={`${vid.youtubeId || vid.tiktokId || vid.tiktokUrl || vid.videoUrl || 'vid'}-${idx}`}
                        video={vid}
                        title={getLocalizedText(vid.title, language) || t('gallery.videoItemFallback')}
                      />
                    ))}
                  </div>
                </Suspense>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-emerald-night/60 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-3.5">
              <a
                href="#gallery"
                onClick={() => setIsVideoModalOpen(false)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gold-brand px-5 py-2 text-xs sm:text-sm font-bold text-emerald-night transition-colors hover:bg-gold-light"
              >
                <span>{t('hero.browseGallery')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-white/25 px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/10"
              >
                {t('hero.closeVideoModal')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

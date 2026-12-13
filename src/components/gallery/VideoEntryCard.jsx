import React, { useState } from 'react';
import { ExternalLink, Film } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../../utils/isSectionEmpty';
import { YouTubeFacade } from './YouTubeFacade';
import { TikTokFacade } from './TikTokFacade';

function LocalVideoCard({ video, title, eyebrow = '' }) {
  const { t } = useLanguage();
  const [videoFailed, setVideoFailed] = useState(false);
  const posterUrl = !isPlaceholderValue(video.thumbnailUrl) ? video.thumbnailUrl : undefined;

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-gold-brand/40 bg-emerald-night shadow-card">
      {!videoFailed ? (
        <video
          src={video.videoUrl}
          controls
          playsInline
          preload="metadata"
          poster={posterUrl}
          onError={() => setVideoFailed(true)}
          className="aspect-video w-full bg-black"
        />
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-emerald-forest p-6 text-center">
          <Film className="h-8 w-8 text-gold-light" aria-hidden="true" />
          <p className="text-sm text-emerald-tint">{t('gallery.videoPlaybackFallback')}</p>
          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gold-brand px-5 py-2 text-xs font-bold text-emerald-night hover:bg-gold-light"
          >
            <span>{t('gallery.openVideoFile')}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          {(eyebrow || video.date) && (
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
              {[eyebrow, video.date].filter(Boolean).join(' · ')}
            </p>
          )}
          {title && <p className="mt-1 font-display text-lg font-bold text-white">{title}</p>}
        </div>

        <a
          href={video.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-gold-brand/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-night"
        >
          <span>{t('gallery.openVideoFile')}</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function VideoEntryCard({ video, title, eyebrow = '' }) {
  if (!video || typeof video !== 'object') return null;

  if (!isPlaceholderValue(video.youtubeId)) {
    return (
      <YouTubeFacade
        videoId={video.youtubeId}
        title={title}
        date={video.date}
        eyebrow={eyebrow}
      />
    );
  }

  if (!isPlaceholderValue(video.tiktokUrl) || !isPlaceholderValue(video.tiktokId)) {
    return (
      <TikTokFacade
        tiktokId={video.tiktokId}
        tiktokUrl={video.tiktokUrl}
        thumbnailUrl={!isPlaceholderValue(video.thumbnailUrl) ? video.thumbnailUrl : ''}
        title={title}
        date={video.date}
        eyebrow={eyebrow}
      />
    );
  }

  if (!isPlaceholderValue(video.videoUrl)) {
    return <LocalVideoCard video={video} title={title} eyebrow={eyebrow} />;
  }

  return null;
}

export function resolveVideoTitle(video, language, fallback) {
  return getLocalizedText(video?.title, language) || fallback;
}

import React from 'react';
import { getLocalizedText, isPlaceholderValue } from '../../utils/isSectionEmpty';
import { YouTubeFacade } from './YouTubeFacade';
import { TikTokFacade } from './TikTokFacade';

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
    const posterUrl = !isPlaceholderValue(video.thumbnailUrl) ? video.thumbnailUrl : undefined;
    return (
      <div className="overflow-hidden rounded-2xl border border-gold-brand/40 bg-emerald-night shadow-card">
        <video
          controls
          playsInline
          preload="metadata"
          poster={posterUrl}
          className="aspect-video w-full bg-black"
        >
          <source src={video.videoUrl} />
        </video>
        <div className="p-4">
          {(eyebrow || video.date) && (
            <p className="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
              {[eyebrow, video.date].filter(Boolean).join(' · ')}
            </p>
          )}
          {title && <p className="mt-1 font-display text-lg font-bold text-white">{title}</p>}
        </div>
      </div>
    );
  }

  return null;
}

export function resolveVideoTitle(video, language, fallback) {
  return getLocalizedText(video?.title, language) || fallback;
}

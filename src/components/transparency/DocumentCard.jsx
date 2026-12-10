import React, { useState } from 'react';
import { FileCheck2, ImageOff, ZoomIn } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { optimizeCloudinaryUrl } from '../../utils/cloudinary';

export function DocumentCard({ title, imageUrl, alt, onPreview }) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);

  if (!imageUrl) return null;
  const optimizedUrl = optimizeCloudinaryUrl(imageUrl, 800);

  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-emerald-border bg-white shadow-card">
      <div className="flex items-center gap-2 border-b border-emerald-border bg-emerald-tint/50 px-4 py-3">
        <FileCheck2 className="h-4 w-4 text-emerald-brand shrink-0" aria-hidden="true" />
        <h4 className="font-sans text-sm font-bold text-charcoal-ink">{title}</h4>
      </div>

      <button
        type="button"
        onClick={onPreview}
        aria-label={`${title} — ${t('transparency.previewDoc')}`}
        className="group relative aspect-[4/3] w-full bg-ivory flex items-center justify-center overflow-hidden"
      >
        {!failed ? (
          <>
            <img
              src={optimizedUrl}
              alt={alt || title}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-emerald-forest/85 px-3 py-1 text-xs font-semibold text-white">
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('transparency.previewDoc')}</span>
            </span>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 p-6 text-muted-slate">
            <ImageOff className="h-6 w-6" aria-hidden="true" />
            <span className="text-xs">{t('lightbox.imageUnavailable')}</span>
          </div>
        )}
      </button>
    </article>
  );
}

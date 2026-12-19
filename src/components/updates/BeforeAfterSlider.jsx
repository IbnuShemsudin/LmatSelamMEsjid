import React, { useRef, useState } from 'react';
import { Columns2, MoveHorizontal } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { optimizeCloudinaryUrl } from '../../utils/cloudinary';

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  caption = '',
}) {
  const { t } = useLanguage();
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);

  if (!beforeImage || !afterImage) return null;

  const beforeSrc = optimizeCloudinaryUrl(beforeImage, 1200);
  const afterSrc = optimizeCloudinaryUrl(afterImage, 1200);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, Math.round(pct))));
  };

  const handlePointerDown = (e) => {
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const presets = [
    { label: t('status.beforeAfterPresetBefore'), value: 100 },
    { label: t('status.beforeAfterPresetSplit'), value: 50 },
    { label: t('status.beforeAfterPresetAfter'), value: 0 },
  ];

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-emerald-border bg-white p-4 sm:p-6 shadow-card">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-border bg-emerald-tint text-emerald-brand">
            <Columns2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-charcoal-ink">
              {t('status.beforeAfterTitle')}
            </h3>
            {caption && <p className="mt-0.5 text-xs sm:text-sm text-muted-slate">{caption}</p>}
          </div>
        </div>

        <div className="inline-flex items-center gap-1 self-start sm:self-auto rounded-full border border-emerald-border bg-ivory p-1">
          {presets.map((preset) => {
            const active = Math.abs(position - preset.value) <= 3;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.value)}
                className={`min-h-[40px] sm:min-h-[34px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-emerald-brand text-white shadow-sm'
                    : 'text-muted-slate hover:text-charcoal-ink'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-2xl border border-emerald-border bg-emerald-night touch-none cursor-ew-resize"
      >
        <img
          src={afterSrc}
          alt={afterLabel}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeLabel}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute left-2 top-2 sm:left-3 sm:top-3 max-w-[45%] truncate rounded-full border border-white/20 bg-emerald-night/85 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold text-white shadow-sm">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-2 top-2 sm:right-3 sm:top-3 max-w-[45%] truncate rounded-full border border-gold-light/60 bg-gold-brand px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-bold text-emerald-night shadow-sm">
          {afterLabel}
        </span>

        {/* Divider handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-gold-light shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold-light bg-emerald-forest text-white shadow-elevated">
            <MoveHorizontal className="h-4 w-4 text-gold-light" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-border/80 bg-ivory/70 px-3.5 py-2.5">
        <label htmlFor="before-after-range" className="text-xs font-semibold text-muted-slate shrink-0">
          {t('status.sliderAdjust')}
        </label>
        <input
          id="before-after-range"
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={t('status.sliderAdjust')}
          className="w-full accent-emerald-brand"
        />
        <span className="tabular-nums w-10 text-right text-xs font-bold text-emerald-brand">
          {position}%
        </span>
      </div>
    </div>
  );
}

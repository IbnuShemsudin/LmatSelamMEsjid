import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  DoorOpen,
  Droplets,
  HeartHandshake,
  Layers,
  LayoutGrid,
  Package,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { formatCurrency } from '../../utils/formatCurrency';
import { getLocalizedText, isPlaceholderValue } from '../../utils/isSectionEmpty';
import { optimizeCloudinaryUrl } from '../../utils/cloudinary';

const ICON_MAP = {
  droplets: Droplets,
  layers: Layers,
  'layout-grid': LayoutGrid,
  bricks: Package,
  'shield-check': ShieldCheck,
  'door-open': DoorOpen,
  sparkles: Sparkles,
};

export function SponsorCard({ item, currency = 'ETB', isSelected = false, onSponsor }) {
  const { language, t } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  const name = getLocalizedText(item.name, language);
  const description = getLocalizedText(item.description, language);
  const rawImg = !isPlaceholderValue(item.image) ? item.image : '';
  const imgSrc = optimizeCloudinaryUrl(rawImg, 720);
  const hasImage = Boolean(imgSrc && !imgFailed);
  const Icon = ICON_MAP[item.icon] || HeartHandshake;

  return (
    <article
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-t-4 bg-white shadow-card motion-safe:transition-all motion-safe:duration-200 hover:-translate-y-0.5 hover:shadow-elevated ${
        isSelected
          ? 'border-emerald-brand border-t-emerald-brand ring-2 ring-emerald-brand/25'
          : 'border-emerald-border border-t-gold-brand/80 hover:border-gold-brand/60'
      }`}
    >
      <div>
        {hasImage ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-forest">
            <img
              src={imgSrc}
              alt={name}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-emerald-night/75 via-emerald-night/10 to-transparent"
            />
            <span className="tabular-nums absolute bottom-3 right-3 rounded-full bg-gold-brand border border-gold-light/60 px-3.5 py-1 text-sm font-bold text-emerald-forest shadow-md">
              {formatCurrency(item.amount, currency)}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3 border-b border-emerald-border/70 bg-gradient-to-br from-emerald-tint/85 via-ivory to-white px-5 py-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-brand ring-1 ring-emerald-border shadow-sm transition-colors group-hover:bg-emerald-brand group-hover:text-gold-light">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>

            <span className="tabular-nums rounded-full bg-gold-soft border border-gold-brand/40 px-3.5 py-1.5 text-sm font-bold text-gold-text shadow-sm">
              {formatCurrency(item.amount, currency)}
            </span>
          </div>
        )}

        <div className="p-5 sm:p-6">
          <h3 className="font-display text-lg sm:text-xl font-bold text-charcoal-ink leading-snug group-hover:text-emerald-brand transition-colors">
            {name}
          </h3>
          {description && (
            <p className="mt-2 text-sm leading-relaxed text-muted-slate">{description}</p>
          )}
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <button
          type="button"
          onClick={() =>
            onSponsor({
              type: 'sponsorship',
              id: item.id,
              title: item.name,
              amount: item.amount,
            })
          }
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors ${
            isSelected
              ? 'bg-emerald-forest text-gold-light hover:bg-emerald-night'
              : 'bg-emerald-brand text-white hover:bg-emerald-deep'
          }`}
        >
          {isSelected ? (
            <Check className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
          ) : (
            <HeartHandshake className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
          )}
          <span>{t('sponsor.sponsorNow')}</span>
          {!isSelected && <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />}
        </button>
      </div>
    </article>
  );
}

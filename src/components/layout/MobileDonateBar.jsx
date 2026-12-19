import React, { useEffect, useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { calculateProgress } from '../../utils/calculations';
import { formatPercentage } from '../../utils/formatCurrency';

export function MobileDonateBar({ campaign }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  const progress = calculateProgress(campaign?.raised, campaign?.goal);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const heroEl = document.getElementById('hero');
    const donateEl = document.getElementById('donate');
    let heroVisible = Boolean(heroEl);
    let donateVisible = false;

    const update = () => {
      setVisible(!heroVisible && !donateVisible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroEl) heroVisible = entry.isIntersecting;
          if (entry.target === donateEl) donateVisible = entry.isIntersecting;
        }
        update();
      },
      { threshold: 0.08 }
    );

    if (heroEl) observer.observe(heroEl);
    if (donateEl) observer.observe(donateEl);

    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-gold-brand/40 bg-emerald-forest/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-white shadow-[0_-8px_24px_rgba(4,20,13,0.35)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="truncate text-emerald-tint">{t('hero.completedLabel')}</span>
            <span className="tabular-nums shrink-0 text-gold-light">
              {formatPercentage(progress.clampedPercentage)}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-brand to-gold-light"
              style={{ width: `${Math.max(progress.clampedPercentage, 2)}%` }}
            />
          </div>
        </div>

        <a
          href="#donate"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-gold-light to-gold-brand px-5 py-2 text-sm font-bold text-emerald-forest shadow-sm active:scale-[0.98] whitespace-nowrap"
        >
          <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('nav.donateCta')}</span>
        </a>
      </div>
    </div>
  );
}

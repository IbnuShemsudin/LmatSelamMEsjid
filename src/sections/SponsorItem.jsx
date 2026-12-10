import React, { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { Badge } from '../components/common/Badge';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { SectionTitle } from '../components/common/SectionTitle';
import { SponsorCard } from '../components/donations/SponsorCard';

function matchesTier(amount, tier) {
  const val = Number(amount) || 0;
  if (tier === 'small') return val <= 1000;
  if (tier === 'mid') return val > 1000 && val < 10000;
  if (tier === 'major') return val >= 10000;
  return true;
}

export function SponsorItem({
  sponsorships,
  currency = 'ETB',
  settings,
  selectedIntentId = null,
  onSelectIntent,
}) {
  const { t } = useLanguage();
  const [tier, setTier] = useState('all');

  const items = useMemo(
    () =>
      [...(sponsorships?.items || [])].sort(
        (a, b) => (a.displayOrder || 999) - (b.displayOrder || 999)
      ),
    [sponsorships]
  );

  const showSampleNotice = Boolean(
    sponsorships?.isSampleData && settings?.showSampleDataNotice !== false
  );

  const tierOptions = useMemo(() => {
    const all = [
      { key: 'all', label: t('sponsor.allTiers'), count: items.length },
      {
        key: 'small',
        label: t('sponsor.tierUnder2500'),
        count: items.filter((i) => matchesTier(i.amount, 'small')).length,
      },
      {
        key: 'mid',
        label: t('sponsor.tierMid'),
        count: items.filter((i) => matchesTier(i.amount, 'mid')).length,
      },
      {
        key: 'major',
        label: t('sponsor.tierMajor'),
        count: items.filter((i) => matchesTier(i.amount, 'major')).length,
      },
    ];
    return all.filter((opt) => opt.key === 'all' || opt.count > 0);
  }, [items, t]);

  const visibleItems = useMemo(
    () => (tier === 'all' ? items : items.filter((item) => matchesTier(item.amount, tier))),
    [items, tier]
  );

  return (
    <section
      id="sponsor"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-tint/85 via-emerald-tint/55 to-ivory border-y border-emerald-border py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow={t('sponsor.eyebrow')}
            title={t('sponsor.title')}
            highlight={t('sponsor.highlight')}
            subtitle={t('sponsor.subtitle')}
          />

          {showSampleNotice && (
            <Badge tone="gold" className="self-start md:self-auto shrink-0 shadow-sm">
              {t('sponsor.sampleNotice')}
            </Badge>
          )}
        </div>

        {tierOptions.length > 2 && (
          <div
            role="group"
            aria-label={t('sponsor.filterLabel')}
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {tierOptions.map((opt) => {
              const isActive = tier === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setTier(opt.key)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-emerald-brand bg-emerald-brand text-white shadow-sm'
                      : 'border-emerald-border bg-white text-charcoal-ink hover:bg-emerald-tint'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`tabular-nums rounded-full px-2 py-0.5 text-xs ${
                      isActive ? 'bg-white/20 text-white' : 'bg-emerald-tint text-emerald-brand'
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleItems.map((item) => (
            <SponsorCard
              key={item.id}
              item={item}
              currency={currency}
              isSelected={selectedIntentId === item.id}
              onSponsor={onSelectIntent}
            />
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-2xl border border-emerald-border bg-white/90 px-5 py-4 text-xs sm:text-sm text-muted-slate shadow-sm">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
          <p className="leading-relaxed">{t('sponsor.reassuranceNote')}</p>
        </div>
      </div>
    </section>
  );
}

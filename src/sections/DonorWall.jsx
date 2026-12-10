import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { formatCurrency } from '../utils/formatCurrency';
import { getLocalizedText, isPlaceholderValue } from '../utils/isSectionEmpty';
import { SectionTitle } from '../components/common/SectionTitle';
import { GeometricPattern } from '../components/common/GeometricPattern';

function getInitials(label) {
  if (!label || typeof label !== 'string') return '';
  const words = label
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function DonorWall({ donorsData, settings, currency = 'ETB' }) {
  const { language, t } = useLanguage();
  const [filterMode, setFilterMode] = useState('all');

  const donors = useMemo(
    () => (Array.isArray(donorsData?.donors) ? donorsData.donors : []),
    [donorsData]
  );
  const allowAmounts = settings?.showDonorAmounts === true;

  const counts = useMemo(() => {
    let anonymous = 0;
    let named = 0;
    for (const donor of donors) {
      const resolvedName = getLocalizedText(donor?.displayName || donor?.name, language);
      if (donor?.anonymous || !resolvedName) {
        anonymous += 1;
      } else {
        named += 1;
      }
    }
    return { all: donors.length, named, anonymous };
  }, [donors, language]);

  const filteredDonors = useMemo(() => {
    if (filterMode === 'all') return donors;
    return donors.filter((donor) => {
      const resolvedName = getLocalizedText(donor?.displayName || donor?.name, language);
      const isAnon = Boolean(donor?.anonymous || !resolvedName);
      return filterMode === 'anonymous' ? isAnon : !isAnon;
    });
  }, [donors, filterMode, language]);

  if (!donors.length) return null;

  const showFilters = counts.named > 0 && counts.anonymous > 0;
  const filterOptions = [
    { key: 'all', label: t('donors.filterAll'), count: counts.all },
    { key: 'named', label: t('donors.filterNamed'), count: counts.named },
    { key: 'anonymous', label: t('donors.filterAnonymous'), count: counts.anonymous },
  ];

  return (
    <section
      id="donors"
      className="relative overflow-hidden bg-ivory py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-emerald-border"
    >
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-7xl flex flex-col gap-10">
        {/* Header + Executive Contributor Summary */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow={t('donors.eyebrow')}
            title={t('donors.title')}
            highlight={t('donors.highlight')}
            subtitle={t('donors.subtitle')}
          />

          <div className="inline-flex flex-wrap items-center gap-4 self-start md:self-auto rounded-2xl border border-emerald-border bg-white px-4 py-3 text-xs shadow-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-tint text-emerald-brand">
                <Heart className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <span className="tabular-nums font-bold text-sm text-emerald-brand">{counts.all}</span>{' '}
                <span className="text-muted-slate font-medium">{t('donors.totalSupporters')}</span>
              </div>
            </div>

            {counts.named > 0 && (
              <>
                <span aria-hidden="true" className="h-4 w-px bg-emerald-border" />
                <div>
                  <span className="tabular-nums font-bold text-sm text-charcoal-ink">{counts.named}</span>{' '}
                  <span className="text-muted-slate">{t('donors.namedCount')}</span>
                </div>
              </>
            )}

            {counts.anonymous > 0 && (
              <>
                <span aria-hidden="true" className="h-4 w-px bg-emerald-border" />
                <div>
                  <span className="tabular-nums font-bold text-sm text-gold-text">{counts.anonymous}</span>{' '}
                  <span className="text-muted-slate">{t('donors.anonymousCount')}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Filter pills when both named and anonymous supporters exist */}
        {showFilters && (
          <div
            role="group"
            aria-label={t('donors.filterLabel')}
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((opt) => {
              const isActive = filterMode === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilterMode(opt.key)}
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

        {/* Donor Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDonors.map((donor, idx) => {
            const resolvedName = getLocalizedText(donor.displayName || donor.name, language);
            const isAnonymous = Boolean(donor.anonymous || !resolvedName);
            const name = isAnonymous ? t('donors.anonymousLabel') : resolvedName;
            const initials = isAnonymous ? '' : getInitials(resolvedName);
            const numericAmount = Number(donor.amount);
            const showAmount =
              allowAmounts && donor.showAmount === true && Number.isFinite(numericAmount) && numericAmount > 0;
            const donorCurrency = !isPlaceholderValue(donor.currency) ? donor.currency : currency;
            const hasDate = !isPlaceholderValue(donor.date);

            return (
              <article
                key={donor.id || idx}
                className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-emerald-border bg-white p-5 sm:p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-brand/45 hover:shadow-lg"
              >
                {/* Top architectural accent strip */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${
                    isAnonymous
                      ? 'bg-gradient-to-r from-gold-brand/70 via-gold-soft to-emerald-brand/60'
                      : 'bg-gradient-to-r from-emerald-brand via-emerald-deep to-gold-brand'
                  }`}
                />

                <div className="flex items-start justify-between gap-3 pt-1">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-display text-sm font-bold shadow-sm ${
                        isAnonymous
                          ? 'border-gold-brand/35 bg-gold-soft text-gold-text'
                          : 'border-emerald-brand/25 bg-emerald-tint text-emerald-brand'
                      }`}
                      aria-hidden="true"
                    >
                      {initials ? initials : <Heart className="h-5 w-5" />}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-charcoal-ink">
                        {name}
                      </h3>
                      {hasDate && (
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted-slate">
                          <Calendar className="h-3.5 w-3.5 text-emerald-brand/70" aria-hidden="true" />
                          <span className="tabular-nums">{donor.date}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {showAmount && (
                    <span className="tabular-nums shrink-0 rounded-full border border-gold-brand/40 bg-gold-soft px-3 py-1 text-xs font-bold text-gold-text">
                      {formatCurrency(numericAmount, donorCurrency)}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Respectful Architectural Appreciation & Privacy Band */}
        <div className="relative overflow-hidden rounded-3xl border border-gold-brand/30 bg-gradient-to-br from-emerald-night via-emerald-forest to-emerald-deep p-6 sm:p-8 text-white shadow-elevated">
          <GeometricPattern tone="dark" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-brand/40 bg-white/10 px-3 py-1 text-xs font-semibold text-gold-light">
                <Sparkles className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                <span>{t('donors.duaBadge')}</span>
              </div>

              <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-white">
                {t('donors.duaMessage')}
              </p>

              <p className="inline-flex items-center gap-2 text-xs text-white/85">
                <ShieldCheck className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                <span>{t('donors.privacyNote')}</span>
              </p>
            </div>

            <a
              href="#donate"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 self-start lg:self-center rounded-full bg-gold-brand px-6 py-3 text-sm font-bold text-emerald-night shadow-md transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
            >
              <span>{t('donors.ctaDonate')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { calculateProgress } from '../../utils/calculations';
import { formatCurrency, formatPercentage } from '../../utils/formatCurrency';
import { isPlaceholderValue } from '../../utils/isSectionEmpty';
import { ProgressBar } from '../common/ProgressBar';
import { StatBlock } from './StatBlock';

export function ProgressCard({ campaign, settings, className = '' }) {
  const { t } = useLanguage();
  const currency = campaign.currency || settings.currency || 'ETB';
  const progress = calculateProgress(campaign.raised, campaign.goal);
  const showSampleNotice = Boolean(campaign.isSampleData && settings.showSampleDataNotice !== false);
  const hasLastUpdated = !isPlaceholderValue(campaign.lastUpdated);

  return (
    <div
      className={`rounded-2xl border border-gold-brand/30 border-t-4 border-t-gold-brand bg-white/95 backdrop-blur-md p-4 sm:p-8 text-charcoal-ink shadow-[0_28px_64px_-12px_rgba(4,20,13,0.48)] ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-emerald-border">
        <div className="flex items-baseline gap-2.5">
          <span className="tabular-nums text-2xl sm:text-4xl font-bold text-emerald-brand tracking-tight">
            {formatPercentage(progress.clampedPercentage)}
          </span>
          <span className="text-sm font-semibold text-muted-slate">{t('hero.completedLabel')}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {progress.exceedsGoal && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-tint px-3 py-1 text-xs font-semibold text-emerald-brand">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t('hero.goalReachedBadge')}
            </span>
          )}
          {showSampleNotice && (
            <span className="inline-flex items-center rounded-full bg-gold-soft border border-gold-brand/35 px-3 py-1 text-xs font-semibold text-gold-text">
              {t('hero.sampleNotice')}
            </span>
          )}
        </div>
      </div>

      <div className="py-5">
        <ProgressBar
          value={progress.clampedPercentage}
          label={`${t('hero.completedLabel')}: ${formatPercentage(progress.clampedPercentage)}`}
          trackClassName="bg-emerald-track ring-1 ring-inset ring-emerald-border/60"
          fillClassName="bg-gradient-to-r from-emerald-brand via-gold-brand to-gold-light"
          heightClassName="h-3.5"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
        <StatBlock
          label={t('hero.raisedLabel')}
          value={formatCurrency(progress.raised, currency)}
          accent="emerald"
          className="rounded-xl border border-emerald-border/80 border-l-4 border-l-emerald-brand bg-ivory/80 px-4 py-3.5"
        />
        <StatBlock
          label={t('hero.goalLabel')}
          value={formatCurrency(progress.goal, currency)}
          accent="default"
          className="rounded-xl border border-emerald-border/80 border-l-4 border-l-emerald-secondary bg-ivory/80 px-4 py-3.5"
        />
        <StatBlock
          label={t('hero.remainingLabel')}
          value={formatCurrency(progress.remaining, currency)}
          accent="gold"
          className="rounded-xl border border-emerald-border/80 border-l-4 border-l-gold-brand bg-ivory/80 px-4 py-3.5"
        />
      </div>

      {progress.exceedsGoal && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs sm:text-sm text-amber-900"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
          <span>
            {t('hero.exceededWarning', {
              excess: formatCurrency(progress.excess, currency),
            })}
          </span>
        </div>
      )}

      {hasLastUpdated && (
        <p className="mt-4 text-xs text-muted-slate">
          {t('hero.lastUpdatedLabel')}: <span className="tabular-nums font-medium">{campaign.lastUpdated}</span>
        </p>
      )}
    </div>
  );
}

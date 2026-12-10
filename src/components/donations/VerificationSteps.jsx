import React from 'react';
import { ClipboardCheck } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText } from '../../utils/isSectionEmpty';

export function VerificationSteps({ steps = [] }) {
  const { language, t } = useLanguage();
  if (!steps.length) return null;

  return (
    <div className="rounded-2xl border border-emerald-border bg-white p-6 sm:p-8 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-border bg-emerald-tint text-emerald-brand">
          <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-charcoal-ink">
          {t('donate.stepsHeading')}
        </h3>
      </div>

      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((item, idx) => {
          const stepNumber = item.step || idx + 1;
          return (
            <li
              key={stepNumber}
              className="flex flex-col gap-2.5 rounded-xl border border-emerald-border/80 bg-ivory/80 p-4 transition-colors hover:border-gold-brand/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-brand text-xs font-bold text-gold-light ring-4 ring-emerald-tint">
                  {stepNumber}
                </span>
                <span className="tabular-nums text-[11px] font-bold uppercase tracking-wider text-gold-text">
                  {t('donate.stepLabel', { number: stepNumber })}
                </span>
              </div>
              <h4 className="font-sans text-sm font-bold text-charcoal-ink leading-snug">
                {getLocalizedText(item.title, language)}
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-slate">
                {getLocalizedText(item.description, language)}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

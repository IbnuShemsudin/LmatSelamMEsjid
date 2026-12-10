import React from 'react';
import { FileText } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { formatCurrency } from '../../utils/formatCurrency';
import { getLocalizedText } from '../../utils/isSectionEmpty';

export function ExpenseList({ expenses = [], currency = 'ETB' }) {
  const { language, t } = useLanguage();
  if (!expenses.length) return null;

  return (
    <div className="rounded-card border border-emerald-border bg-white p-5 sm:p-6 shadow-card">
      <h3 className="font-display text-xl font-bold text-emerald-brand">
        {t('transparency.expensesHeading')}
      </h3>
      <p className="mt-1 text-xs sm:text-sm text-muted-slate">{t('transparency.actualVsEstimatedNote')}</p>

      <ul className="mt-5 divide-y divide-emerald-border">
        {expenses.map((item) => {
          const isActual = item.status === 'actual';
          const desc = getLocalizedText(item.description, language);
          const category = getLocalizedText(item.category, language);

          return (
            <li key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      isActual
                        ? 'border-emerald-brand/30 bg-emerald-tint text-emerald-brand'
                        : 'border-gold-brand/35 bg-gold-soft text-gold-text'
                    }`}
                  >
                    {isActual ? t('transparency.statusActual') : t('transparency.statusEstimated')}
                  </span>
                  {category && <span className="text-xs font-medium text-muted-slate">{category}</span>}
                  {item.date && <span className="tabular-nums text-xs text-muted-slate">· {item.date}</span>}
                </div>

                <p className="text-sm sm:text-base font-semibold text-charcoal-ink">{desc}</p>

                {item.documentRef && (
                  <p className="inline-flex items-center gap-1 text-xs text-muted-slate">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {t('transparency.docRef')}: {item.documentRef}
                    </span>
                  </p>
                )}
              </div>

              <span className="tabular-nums text-base sm:text-lg font-bold text-charcoal-ink whitespace-nowrap">
                {formatCurrency(item.amount, currency)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

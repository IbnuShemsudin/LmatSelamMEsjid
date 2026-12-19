import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { formatCurrency } from '../../utils/formatCurrency';

export function FinanceTable({ summary, currency = 'ETB', lastReportDate }) {
  const { t } = useLanguage();

  const rows = [
    { label: t('transparency.totalDonations'), amount: summary.totalDonations, tone: 'emerald' },
    { label: t('transparency.totalExpenditure'), amount: summary.totalActualExpenditure, tone: 'default' },
    { label: t('transparency.availableBalance'), amount: summary.availableBalance, tone: 'emerald' },
    { label: t('transparency.remainingBudget'), amount: summary.remainingBudget, tone: 'gold' },
  ];

  return (
    <div className="overflow-hidden rounded-card border border-emerald-border bg-white shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-border bg-emerald-tint/60 px-5 py-4">
        <h3 className="font-display text-xl font-bold text-emerald-brand">
          {t('transparency.summaryHeading')}
        </h3>
        {lastReportDate && (
          <span className="tabular-nums text-xs font-semibold text-muted-slate">
            {t('transparency.lastReportDate')}: {lastReportDate}
          </span>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-emerald-border bg-ivory text-xs font-bold uppercase tracking-wider text-muted-slate">
              <th scope="col" className="px-3.5 sm:px-5 py-3 sm:py-3.5">{t('transparency.colDescription')}</th>
              <th scope="col" className="px-3.5 sm:px-5 py-3 sm:py-3.5 text-right">{t('transparency.colAmount', { currency })}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-border text-xs sm:text-base">
            {rows.map((row) => {
              const toneClass =
                row.tone === 'emerald'
                  ? 'text-emerald-brand font-bold'
                  : row.tone === 'gold'
                  ? 'text-gold-text font-bold'
                  : 'text-charcoal-ink font-semibold';

              return (
                <tr key={row.label} className="hover:bg-ivory/60">
                  <td className="px-3.5 sm:px-5 py-3.5 sm:py-4 text-charcoal-ink font-medium">{row.label}</td>
                  <td className={`px-3.5 sm:px-5 py-3.5 sm:py-4 text-right tabular-nums whitespace-nowrap ${toneClass}`}>
                    {formatCurrency(row.amount, currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

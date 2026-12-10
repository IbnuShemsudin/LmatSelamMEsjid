import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export function ScamWarning() {
  const { t } = useLanguage();

  return (
    <aside
      aria-label={t('donate.scamWarningTitle')}
      className="flex items-start gap-4 rounded-2xl border border-amber-300 border-l-4 border-l-amber-600 bg-amber-50/90 p-5 sm:p-6 text-amber-950 shadow-sm"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 border border-amber-300/70">
        <ShieldAlert className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-sans text-base font-bold">{t('donate.scamWarningTitle')}</h3>
        <p className="text-sm leading-relaxed text-amber-900">{t('donate.scamWarningBody')}</p>
      </div>
    </aside>
  );
}

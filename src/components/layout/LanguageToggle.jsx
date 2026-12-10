import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export function LanguageToggle({ className = '' }) {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t('nav.languageToggle')}
      className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-gold-brand/40 bg-emerald-forest/70 p-1 text-xs sm:text-sm font-semibold text-white transition-colors duration-200 hover:border-gold-light/70 focus-visible:ring-2 focus-visible:ring-gold-light ${className}`.trim()}
    >
      <span className="pl-2 pr-0.5 text-gold-light hidden xl:inline-flex" aria-hidden="true">
        <Languages className="h-3.5 w-3.5" />
      </span>
      <span
        className={`rounded-full px-2.5 py-1 transition-colors ${
          language === 'en'
            ? 'bg-gold-brand text-emerald-forest font-bold shadow-sm'
            : 'text-emerald-tint/90 hover:text-white'
        }`}
      >
        EN
      </span>
      <span
        className={`font-ethiopic rounded-full px-2.5 py-1 transition-colors ${
          language === 'am'
            ? 'bg-gold-brand text-emerald-forest font-bold shadow-sm'
            : 'text-emerald-tint/90 hover:text-white'
        }`}
      >
        አማርኛ
      </span>
    </button>
  );
}

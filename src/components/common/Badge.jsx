import React from 'react';

const TONE_CLASSES = {
  gold: 'bg-gold-soft text-gold-text border border-gold-brand/30',
  emerald: 'bg-emerald-tint text-emerald-brand border border-emerald-border',
  dark: 'bg-emerald-forest/80 text-gold-light border border-gold-brand/40',
  warning: 'bg-amber-50 text-amber-900 border border-amber-300',
  neutral: 'bg-ivory-warm text-muted-slate border border-emerald-border',
};

export function Badge({ children, tone = 'emerald', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
        TONE_CLASSES[tone] || TONE_CLASSES.emerald
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}

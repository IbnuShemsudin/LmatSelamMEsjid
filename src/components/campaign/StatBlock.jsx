import React from 'react';

export function StatBlock({ label, value, accent = 'default', className = '' }) {
  const valueColors = {
    default: 'text-charcoal-ink',
    emerald: 'text-emerald-brand',
    gold: 'text-gold-text',
  };

  return (
    <div className={`flex flex-col gap-1 ${className}`.trim()}>
      <span className="text-xs font-medium uppercase tracking-wider text-muted-slate">{label}</span>
      <span className={`tabular-nums text-lg sm:text-xl font-bold ${valueColors[accent] || valueColors.default}`}>
        {value}
      </span>
    </div>
  );
}

import React from 'react';

export function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';
  const titleColor = dark ? 'text-white' : 'text-emerald-brand';
  const highlightColor = dark ? 'text-gold-light' : 'text-gold-brand';
  const subtitleColor = dark ? 'text-emerald-tint/90' : 'text-muted-slate';
  const eyebrowClasses = dark
    ? 'border-gold-brand/50 bg-emerald-forest/60 text-gold-light'
    : 'border-emerald-border bg-emerald-tint text-emerald-brand';

  return (
    <div className={`flex flex-col gap-3 max-w-3xl ${alignClasses} ${className}`.trim()}>
      {eyebrow && (
        <span
          className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${eyebrowClasses}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl sm:text-4xl font-bold leading-tight ${titleColor}`}>
        {title}
        {highlight && <span className={`block sm:inline ${highlightColor}`}> {highlight}</span>}
      </h2>
      {subtitle && <p className={`text-base sm:text-lg leading-relaxed ${subtitleColor}`}>{subtitle}</p>}
    </div>
  );
}

import React from 'react';

const VARIANT_CLASSES = {
  gold: 'bg-gold-brand text-emerald-forest hover:bg-gold-light focus-visible:ring-2 focus-visible:ring-gold-light shadow-sm',
  primary: 'bg-emerald-brand text-white hover:bg-emerald-deep focus-visible:ring-2 focus-visible:ring-gold-brand shadow-sm',
  'outline-light':
    'border border-white/40 bg-white/5 text-white hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-gold-light',
  'outline-dark':
    'border border-emerald-brand text-emerald-brand bg-transparent hover:bg-emerald-tint focus-visible:ring-2 focus-visible:ring-emerald-brand',
  ghost: 'text-emerald-brand hover:bg-emerald-tint focus-visible:ring-2 focus-visible:ring-emerald-brand',
};

const SIZE_CLASSES = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[48px] px-7 py-3.5 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}

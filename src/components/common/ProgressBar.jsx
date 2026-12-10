import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ProgressBar({
  value = 0,
  label = 'Progress',
  trackClassName = 'bg-emerald-track',
  fillClassName = 'bg-gold-brand',
  heightClassName = 'h-3',
}) {
  const prefersReducedMotion = useReducedMotion();
  const clamped = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={`w-full overflow-hidden rounded-full ${trackClassName} ${heightClassName}`.trim()}
    >
      <div
        className={`h-full rounded-full ${fillClassName} ${
          prefersReducedMotion ? '' : 'transition-[width] duration-700 ease-out'
        }`.trim()}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

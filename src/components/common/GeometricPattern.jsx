import React from 'react';

export function GeometricPattern({ tone = 'dark', className = '' }) {
  const patternClass = tone === 'light' ? 'islamic-pattern-light' : 'islamic-pattern-dark';
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${patternClass} ${className}`.trim()} />;
}

/**
 * Format currency using standard Latin numerals (0-9) in all languages
 * so donors can read and copy figures reliably.
 */
export function formatCurrency(amount, currency = 'ETB') {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return `0 ${currency}`;
  }

  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(numeric));

  return `${formatted} ${currency}`;
}

export function formatPercentage(percentage) {
  const numeric = Number(percentage);
  if (!Number.isFinite(numeric)) {
    return '0%';
  }
  return `${numeric.toFixed(numeric % 1 === 0 ? 0 : 1)}%`;
}

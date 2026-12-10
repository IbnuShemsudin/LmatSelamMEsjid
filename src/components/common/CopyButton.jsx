import React from 'react';
import { Check, Copy } from 'lucide-react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { useLanguage } from '../../hooks/useLanguage';

export function CopyButton({ text, label, className = '' }) {
  const { status, copy } = useCopyToClipboard();
  const { t } = useLanguage();

  const isCopied = status === 'copied';
  const buttonText = isCopied ? t('common.copied') : label || t('common.copy');

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-live="polite"
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
        isCopied
          ? 'bg-emerald-forest text-white'
          : 'bg-emerald-brand text-white hover:bg-emerald-deep'
      } ${className}`.trim()}
    >
      {isCopied ? <Check className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{buttonText}</span>
    </button>
  );
}

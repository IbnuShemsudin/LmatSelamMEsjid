import React, { useState } from 'react';
import { Building2, Clock, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../../utils/isSectionEmpty';
import { CopyButton } from '../common/CopyButton';

function MethodAvatar({ method, name }) {
  const { t } = useLanguage();
  const [logoFailed, setLogoFailed] = useState(false);
  const hasLogo = !isPlaceholderValue(method?.logo) && !logoFailed;

  if (hasLogo) {
    return (
      <img
        src={method.logo}
        alt={t('donate.methodLogoAlt', { name })}
        loading="lazy"
        decoding="async"
        onError={() => setLogoFailed(true)}
        className="h-12 w-12 shrink-0 rounded-xl border border-emerald-border object-contain bg-white p-1 shadow-sm"
      />
    );
  }

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-border bg-emerald-tint text-xs font-extrabold tracking-wide text-emerald-brand">
      {method?.shortCode || <Building2 className="h-5 w-5" aria-hidden="true" />}
    </div>
  );
}

export function PaymentCard({ method }) {
  const { language, t } = useLanguage();
  const [qrFailed, setQrFailed] = useState(false);

  if (
    !method ||
    method.verified !== true ||
    isPlaceholderValue(method.accountNumber) ||
    isPlaceholderValue(method.accountHolder)
  ) {
    return null;
  }

  const name = getLocalizedText(method.name, language);
  const accountHolder = getLocalizedText(method.accountHolder, language);
  const instructions = getLocalizedText(method.instructions, language);
  const hasQr = !isPlaceholderValue(method.qrCode) && !qrFailed;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-emerald-border border-t-4 border-t-emerald-brand bg-white p-5 sm:p-6 shadow-card motion-safe:transition-all motion-safe:duration-200 hover:-translate-y-0.5 hover:border-gold-brand/50 hover:shadow-elevated">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <MethodAvatar method={method} name={name} />
            <h3 className="font-display text-lg font-bold text-charcoal-ink leading-snug">{name}</h3>
          </div>

          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
        </div>

        <div className="rounded-xl border border-emerald-border border-l-4 border-l-gold-brand bg-ivory/85 p-4 flex flex-col gap-3">
          <div>
            <span className="block text-xs font-medium text-muted-slate">
              {t('donate.accountHolderLabel')}
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-charcoal-ink">
              {accountHolder}
            </span>
          </div>

          <div>
            <span className="block text-xs font-medium text-muted-slate">
              {t('donate.accountNumberLabel')}
            </span>
            <span className="mt-0.5 block select-all tabular-nums text-lg sm:text-xl font-bold tracking-wide text-emerald-brand break-all">
              {method.accountNumber}
            </span>
          </div>
        </div>

        {hasQr && (
          <div className="flex justify-center rounded-xl border border-emerald-border bg-white p-3">
            <img
              src={method.qrCode}
              alt={t('donate.qrAlt', { method: name })}
              loading="lazy"
              decoding="async"
              onError={() => setQrFailed(true)}
              className="h-36 w-36 object-contain"
            />
          </div>
        )}

        {instructions && <p className="text-sm leading-relaxed text-muted-slate">{instructions}</p>}
      </div>

      <div className="mt-5 pt-2">
        <CopyButton
          text={method.accountNumber}
          label={t('donate.copyAccount')}
          className="min-h-[48px] w-full rounded-full"
        />
      </div>
    </article>
  );
}

/**
 * Displays planned Ethiopian payment methods (without any placeholder account numbers)
 * while committee account verification is pending.
 */
export function PendingPaymentChannelCard({ method }) {
  const { language, t } = useLanguage();
  const name = getLocalizedText(method?.name, language);
  if (!name) return null;

  const instructions = getLocalizedText(method?.instructions, language);

  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-emerald-border border-t-4 border-t-gold-brand/75 bg-white p-5 sm:p-6 shadow-card">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <MethodAvatar method={method} name={name} />
            <div className="min-w-0">
              <h4 className="font-display text-lg font-bold text-charcoal-ink leading-snug">
                {name}
              </h4>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-gold-brand/40 bg-gold-soft px-2.5 py-0.5 text-[11px] font-bold text-gold-text">
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>{t('common.pendingVerification')}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-dashed border-emerald-border bg-ivory/80 px-4 py-3 text-xs leading-relaxed text-muted-slate">
          {t('donate.channelPendingAccount')}
        </div>

        {instructions && <p className="text-sm leading-relaxed text-muted-slate">{instructions}</p>}
      </div>
    </article>
  );
}

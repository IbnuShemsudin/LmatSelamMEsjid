import React from 'react';
import { CheckCircle2, Globe2, Landmark, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { formatCurrency } from '../utils/formatCurrency';
import {
  getLocalizedText,
  getVerifiedDiasporaMethods,
  getVerifiedPaymentMethods,
  isPlaceholderValue,
} from '../utils/isSectionEmpty';
import { SectionTitle } from '../components/common/SectionTitle';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { CopyButton } from '../components/common/CopyButton';
import { PaymentCard, PendingPaymentChannelCard } from '../components/donations/PaymentCard';
import { VerificationSteps } from '../components/donations/VerificationSteps';
import { ScamWarning } from '../components/donations/ScamWarning';

export function HowToDonate({ payments, settings, selectedIntent, onClearIntent }) {
  const { language, t } = useLanguage();

  const allLocal = [...(Array.isArray(payments?.localMethods) ? payments.localMethods : [])].sort(
    (a, b) => (a?.displayOrder || 999) - (b?.displayOrder || 999)
  );
  const verifiedLocal = getVerifiedPaymentMethods(payments);
  const unverifiedLocal = allLocal.filter(
    (m) => m && !verifiedLocal.some((v) => v.id === m.id) && getLocalizedText(m.name, language)
  );
  const verifiedDiaspora = getVerifiedDiasporaMethods(payments);
  const accountsVerified = settings?.accountsVerified === true;
  const currency = settings?.currency || 'ETB';
  const steps = Array.isArray(payments?.verificationSteps) ? payments.verificationSteps : [];

  return (
    <section id="donate" className="relative overflow-hidden bg-ivory py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-7xl flex flex-col gap-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow={t('donate.eyebrow')}
            title={t('donate.title')}
            highlight={t('donate.highlight')}
            subtitle={t('donate.subtitle')}
          />

          <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-2xl border border-emerald-border bg-white px-4 py-2.5 text-xs font-semibold shadow-sm">
            {verifiedLocal.length > 0 ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                <span className="tabular-nums text-emerald-brand">
                  {t('donate.verifiedCountBadge', { count: verifiedLocal.length })}
                </span>
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4 text-gold-text" aria-hidden="true" />
                <span className="text-gold-text">{t('common.pendingVerification')}</span>
              </>
            )}
          </div>
        </div>

        {/* Selected sponsorship or project intent banner */}
        {selectedIntent && (
          <div
            role="status"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border-2 border-gold-brand bg-gradient-to-r from-gold-soft via-white to-gold-soft/60 p-5 sm:p-6 text-charcoal-ink shadow-elevated"
          >
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-text">
                {t('donate.selectedBannerTitle')}
              </span>
              <p className="font-display text-lg sm:text-xl font-bold text-charcoal-ink">
                {getLocalizedText(selectedIntent.title, language)}
                {Number(selectedIntent.amount) > 0 && (
                  <span className="tabular-nums ml-2 text-emerald-brand">
                    — {formatCurrency(selectedIntent.amount, currency)}
                  </span>
                )}
              </p>
              <p className="text-xs sm:text-sm text-muted-slate">{t('donate.selectedBannerNote')}</p>
            </div>

            <button
              type="button"
              onClick={onClearIntent}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 self-start sm:self-center rounded-full border border-gold-brand/50 bg-white px-4 py-2 text-xs font-semibold text-charcoal-ink shadow-sm hover:bg-ivory"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{t('donate.clearSelection')}</span>
            </button>
          </div>
        )}

        {/* Official authorization statement — shown ONLY when settings.accountsVerified === true */}
        {accountsVerified && verifiedLocal.length > 0 && (
          <div className="flex items-start gap-3.5 rounded-2xl border border-emerald-brand/35 border-l-4 border-l-emerald-brand bg-emerald-tint p-4 sm:p-5 text-emerald-forest shadow-sm">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-brand" aria-hidden="true" />
            <p className="text-sm sm:text-base font-semibold leading-relaxed">
              {t('donate.accountsVerifiedStatement')}
            </p>
          </div>
        )}

        {/* Verified payment cards OR pending banner + supported channels preview */}
        {verifiedLocal.length > 0 ? (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedLocal.map((method) => (
                <PaymentCard key={method.id} method={method} />
              ))}
            </div>

            {unverifiedLocal.length > 0 && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {unverifiedLocal.map((method) => (
                  <PendingPaymentChannelCard key={method.id} method={method} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4 rounded-2xl border border-emerald-border border-l-4 border-l-gold-brand bg-white p-6 sm:p-7 shadow-card">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-tint text-emerald-brand border border-emerald-border">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-lg sm:text-xl font-bold text-charcoal-ink">
                  {t('donate.accountsPendingTitle')}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-muted-slate">
                  {t('donate.accountsPendingBody')}
                </p>
              </div>
            </div>

            {unverifiedLocal.length > 0 && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <Landmark className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                  <h3 className="font-display text-lg sm:text-xl font-bold text-charcoal-ink">
                    {t('donate.supportedChannelsHeading')}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {unverifiedLocal.map((method) => (
                    <PendingPaymentChannelCard key={method.id} method={method} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <VerificationSteps steps={steps} />

        {/* International / Diaspora section — hidden automatically until verified methods exist */}
        {verifiedDiaspora.length > 0 && (
          <div className="rounded-2xl border border-emerald-border border-t-4 border-t-emerald-brand bg-white p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-tint text-emerald-brand border border-emerald-border">
                <Globe2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-brand">
                  {t('donate.diasporaHeading')}
                </h3>
                <p className="text-sm text-muted-slate">{t('donate.diasporaSubtitle')}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {verifiedDiaspora.map((method) => (
                <div
                  key={method.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-border bg-ivory/85 p-5"
                >
                  <div className="flex flex-col gap-2.5 text-sm">
                    <h4 className="font-display text-lg font-bold text-charcoal-ink">
                      {getLocalizedText(method.name, language)}
                    </h4>
                    {method.currencies?.length > 0 && (
                      <p>
                        <span className="font-semibold text-charcoal-ink">{t('donate.currenciesLabel')}: </span>
                        <span className="text-muted-slate">{method.currencies.join(', ')}</span>
                      </p>
                    )}
                    {!isPlaceholderValue(method.beneficiary) && (
                      <p>
                        <span className="font-semibold text-charcoal-ink">{t('donate.beneficiaryLabel')}: </span>
                        <span className="text-muted-slate">{getLocalizedText(method.beneficiary, language)}</span>
                      </p>
                    )}
                    {!isPlaceholderValue(method.accountOrIban) && (
                      <p className="tabular-nums font-bold text-emerald-brand break-all">
                        {method.accountOrIban}
                      </p>
                    )}
                    {!isPlaceholderValue(method.instructions) && (
                      <p className="text-muted-slate leading-relaxed">
                        {getLocalizedText(method.instructions, language)}
                      </p>
                    )}
                    {!isPlaceholderValue(method.fees) && (
                      <p className="text-xs text-muted-slate">
                        <span className="font-semibold">{t('donate.feesLabel')}: </span>
                        {getLocalizedText(method.fees, language)}
                      </p>
                    )}
                    {!isPlaceholderValue(method.exchangeRateInfo) && (
                      <p className="text-xs text-muted-slate">
                        <span className="font-semibold">{t('donate.exchangeRateLabel')}: </span>
                        {getLocalizedText(method.exchangeRateInfo, language)}
                      </p>
                    )}
                    {!isPlaceholderValue(method.contact) && (
                      <p className="text-xs text-muted-slate">
                        <span className="font-semibold">{t('donate.diasporaContactLabel')}: </span>
                        <span className="tabular-nums">{method.contact}</span>
                      </p>
                    )}
                  </div>

                  {!isPlaceholderValue(method.accountOrIban) && (
                    <CopyButton text={method.accountOrIban} className="w-full sm:w-auto self-start rounded-full" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <ScamWarning />
      </div>
    </section>
  );
}

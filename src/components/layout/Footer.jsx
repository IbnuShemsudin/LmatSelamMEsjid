import React from 'react';
import {
  ArrowRight,
  ArrowUp,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../../utils/isSectionEmpty';
import { GeometricPattern } from '../common/GeometricPattern';
import { SocialLinks, getSocialItems } from '../common/SocialLinks';

export function Footer({ campaign, contact, settings, navItems = [] }) {
  const { language, t } = useLanguage();

  const officialMosqueName = getLocalizedText(campaign?.mosqueName, language);
  const institution = campaign?.affiliation || t('meta.institution');
  const displayName = officialMosqueName || institution;
  const description = getLocalizedText(campaign?.description, language);

  const address = getLocalizedText(contact?.address, language);
  const phone = !isPlaceholderValue(contact?.phone) ? contact.phone : '';
  const whatsapp = !isPlaceholderValue(contact?.whatsapp) ? contact.whatsapp : '';
  const telegram = !isPlaceholderValue(contact?.telegram) ? contact.telegram : '';
  const email = !isPlaceholderValue(contact?.email) ? contact.email : '';
  const hasContactInfo = Boolean(address || phone || whatsapp || telegram || email);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareMessage = `${t('footer.shareText')} ${displayName}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedMsg = encodeURIComponent(`${shareMessage} ${shareUrl}`);

  const sharing = settings?.socialSharing || {};
  const year = new Date().getFullYear();
  const hasDonateLink = navItems.some((item) => item.id === 'donate');
  const hasSocialLinks = getSocialItems(contact?.socialLinks, t).length > 0;

  const whatsappHref = whatsapp
    ? whatsapp.startsWith('http')
      ? whatsapp
      : `https://wa.me/${whatsapp.replace(/[^\d]/g, '')}`
    : '';
  const telegramHref = telegram
    ? telegram.startsWith('http')
      ? telegram
      : telegram.startsWith('+') || /^\d+$/.test(telegram.replace(/\s+/g, ''))
      ? `https://t.me/${telegram.replace(/[^\d+]/g, '')}`
      : `https://t.me/${telegram.replace(/^@/, '')}`
    : '';

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-emerald-forest via-emerald-deep to-emerald-night text-emerald-tint">
      {/* Signature gold architectural top border */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-emerald-night via-gold-brand to-emerald-night"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold-brand/10 blur-3xl"
      />
      <GeometricPattern tone="dark" />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pt-14 md:pb-14 lg:px-8 lg:pt-16 lg:pb-16">
        {/* Executive Appeal Callout Strip */}
        <div className="mb-12 rounded-3xl border border-gold-brand/35 bg-emerald-night/85 p-6 sm:p-8 shadow-elevated">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-brand/40 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-light">
                <Sparkles className="h-3.5 w-3.5 text-gold-brand" aria-hidden="true" />
                <span>{t('footer.appealEyebrow')}</span>
              </span>
              <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-white">
                {t('footer.closingMessage')}
              </p>
            </div>

            {hasDonateLink && (
              <a
                href="#donate"
                className="inline-flex min-h-[48px] w-full sm:w-auto shrink-0 items-center justify-center gap-2 self-stretch sm:self-start md:self-center rounded-full bg-gold-brand px-7 py-3 text-sm sm:text-base font-bold text-emerald-night shadow-md transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
              >
                <span>{t('hero.donateNow')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Main 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1-2: Brand & Institutional Identity */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 rounded-2xl border border-gold-brand/50 bg-emerald-brand p-1 shadow-md">
                <img
                  src="/images/branding/amu-msj-logo.png"
                  alt={t('common.logoAlt', { name: institution })}
                  width="56"
                  height="56"
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                  {displayName}
                </h2>
                {officialMosqueName && officialMosqueName !== institution ? (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {institution}
                  </p>
                ) : (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {t('meta.institution')}
                  </p>
                )}
              </div>
            </div>

            {description && (
              <p className="max-w-md text-sm leading-relaxed text-emerald-tint/90">{description}</p>
            )}

            <div className="inline-flex max-w-md items-start gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-xs leading-relaxed text-emerald-tint">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              <span>{t('footer.transparencyNote')}</span>
            </div>
          </div>

          {/* Column 3: Navigation Links */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-4 w-1 rounded-full bg-gold-brand" />
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
                {t('footer.navigationHeading')}
              </h3>
            </div>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-sm text-emerald-tint/90 transition-colors hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold-brand/50 transition-colors group-hover:bg-gold-light"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact & Share Card */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="h-4 w-1 rounded-full bg-gold-brand" />
                <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
                  {t('footer.contactHeading')}
                </h3>
              </div>

              {hasContactInfo ? (
                <ul className="flex flex-col gap-2.5 text-sm text-emerald-tint">
                  {address && (
                    <li className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                      <span>{address}</span>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <a
                        href={`tel:${phone}`}
                        className="inline-flex items-center gap-2.5 hover:text-gold-light tabular-nums transition-colors"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                        <span>{phone}</span>
                      </a>
                    </li>
                  )}
                  {whatsappHref && (
                    <li>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 hover:text-gold-light tabular-nums transition-colors"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                        <span>
                          {t('contact.whatsappLabel')}: {whatsapp}
                        </span>
                      </a>
                    </li>
                  )}
                  {telegramHref && (
                    <li>
                      <a
                        href={telegramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 hover:text-gold-light tabular-nums transition-colors"
                      >
                        <Send className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                        <span>
                          {t('contact.telegramLabel')}: {telegram}
                        </span>
                      </a>
                    </li>
                  )}
                  {email && (
                    <li>
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-2.5 hover:text-gold-light transition-colors"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
                        <span className="break-all">{email}</span>
                      </a>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="text-sm text-muted-sage">{t('footer.contactPending')}</p>
              )}
            </div>

            {hasSocialLinks && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-4 w-1 rounded-full bg-gold-brand" />
                  <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
                    {t('footer.followHeading')}
                  </h3>
                </div>
                <SocialLinks socialLinks={contact?.socialLinks} variant="pills" />
              </div>
            )}

            <div className="rounded-2xl border border-white/15 bg-white/5 p-4 flex flex-col gap-3">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold-light flex items-center gap-1.5">
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('footer.shareHeading')}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {sharing.whatsapp !== false && (
                  <a
                    href={`https://wa.me/?text=${encodedMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-gold-brand/45 bg-emerald-night/60 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                  >
                    {t('footer.shareWhatsapp')}
                  </a>
                )}
                {sharing.telegram !== false && (
                  <a
                    href={`https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(shareMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-gold-brand/45 bg-emerald-night/60 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                  >
                    {t('footer.shareTelegram')}
                  </a>
                )}
                {sharing.facebook !== false && (
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-gold-brand/45 bg-emerald-night/60 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                  >
                    {t('footer.shareFacebook')}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-sage">
          <p className="tabular-nums text-center sm:text-left">
            © {year} {t('footer.copyright')}
          </p>

          <div className="flex items-center gap-4">
            <span className="font-semibold text-gold-light/90">{institution}</span>
            <a
              href="#hero"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-ivory-warm transition-colors hover:border-gold-brand/50 hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
            >
              <span>{t('footer.backToTop')}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

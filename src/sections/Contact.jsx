import React, { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../utils/isSectionEmpty';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';
import { SectionTitle } from '../components/common/SectionTitle';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { SocialLinks, getSocialItems } from '../components/common/SocialLinks';

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function Contact({ contact, campaign, committeeData }) {
  const { language, t } = useLanguage();
  const [mapLoaded, setMapLoaded] = useState(false);

  const mosqueName =
    getLocalizedText(contact?.mosqueName, language) ||
    getLocalizedText(campaign?.mosqueName, language) ||
    campaign?.affiliation;
  const address = getLocalizedText(contact?.address, language);
  const cityRegion = getLocalizedText(contact?.cityRegion, language);
  const campaignLocation = getLocalizedText(campaign?.location, language);
  const phone = !isPlaceholderValue(contact?.phone) ? contact.phone : '';
  const whatsapp = !isPlaceholderValue(contact?.whatsapp) ? contact.whatsapp : '';
  const telegram = !isPlaceholderValue(contact?.telegram) ? contact.telegram : '';
  const email = !isPlaceholderValue(contact?.email) ? contact.email : '';
  const mapsUrl = !isPlaceholderValue(contact?.googleMapsUrl) ? contact.googleMapsUrl : '';
  const embedUrl = !isPlaceholderValue(contact?.googleMapsEmbedUrl) ? contact.googleMapsEmbedUrl : '';

  const members = Array.isArray(committeeData?.members)
    ? committeeData.members.filter((m) => m && !isPlaceholderValue(m.name))
    : [];

  const whatsappHref = whatsapp
    ? whatsapp.startsWith('http')
      ? whatsapp
      : `https://wa.me/${whatsapp.replace(/[^\d]/g, '')}`
    : '';
  const telegramHref = telegram
    ? telegram.startsWith('http')
      ? telegram
      : `https://t.me/${telegram.replace(/^@/, '')}`
    : '';

  const locationDisplay = [address, cityRegion].filter(Boolean).join(', ') || campaignLocation;
  const hasSocialLinks = getSocialItems(contact?.socialLinks, t).length > 0;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-tint/65 via-ivory to-ivory border-t border-emerald-border py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-7xl flex flex-col gap-10">
        <SectionTitle
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          highlight={t('contact.highlight')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left: Official Institutional Contact Card */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-emerald-border bg-white shadow-elevated">
            <div className="relative overflow-hidden bg-gradient-to-r from-emerald-forest via-emerald-brand to-emerald-deep px-6 py-6 sm:px-8 text-white">
              <GeometricPattern tone="dark" />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-brand/45 bg-emerald-night/50 p-1.5 shadow-sm">
                    <Building2 className="h-6 w-6 text-gold-light" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight sm:truncate">
                      {mosqueName}
                    </h3>
                    {campaign?.affiliation && mosqueName !== campaign.affiliation && (
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-light mt-0.5">
                        {campaign.affiliation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-4 sm:p-8">
              {locationDisplay && (
                <div className="flex items-start gap-3.5 rounded-xl border border-emerald-border/80 border-l-4 border-l-gold-brand bg-ivory/85 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-tint text-emerald-brand border border-emerald-border">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-slate">
                      {t('contact.mapPreviewTitle')}
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-charcoal-ink">
                      {locationDisplay}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-slate mb-3">
                  {t('contact.directChannels')}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="group flex min-h-[60px] items-center justify-between gap-3 rounded-xl border border-emerald-border bg-ivory/80 px-4 py-3 transition-all hover:border-gold-brand/60 hover:bg-emerald-tint/60"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-brand border border-emerald-border shadow-sm group-hover:bg-emerald-brand group-hover:text-gold-light transition-colors">
                          <Phone className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-slate">
                            {t('contact.phoneLabel')}
                          </span>
                          <span className="block truncate tabular-nums text-sm font-bold text-charcoal-ink">
                            {phone}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-slate group-hover:text-emerald-brand" aria-hidden="true" />
                    </a>
                  )}

                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[60px] items-center justify-between gap-3 rounded-xl border border-emerald-border bg-ivory/80 px-4 py-3 transition-all hover:border-gold-brand/60 hover:bg-emerald-tint/60"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-brand border border-emerald-border shadow-sm group-hover:bg-emerald-brand group-hover:text-gold-light transition-colors">
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-slate">
                            {t('contact.whatsappLabel')}
                          </span>
                          <span className="block truncate tabular-nums text-sm font-bold text-charcoal-ink">
                            {whatsapp}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-slate group-hover:text-emerald-brand" aria-hidden="true" />
                    </a>
                  )}

                  {telegramHref && (
                    <a
                      href={telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[60px] items-center justify-between gap-3 rounded-xl border border-emerald-border bg-ivory/80 px-4 py-3 transition-all hover:border-gold-brand/60 hover:bg-emerald-tint/60"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-brand border border-emerald-border shadow-sm group-hover:bg-emerald-brand group-hover:text-gold-light transition-colors">
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-slate">
                            {t('contact.telegramLabel')}
                          </span>
                          <span className="block truncate tabular-nums text-sm font-bold text-charcoal-ink">
                            {telegram}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-slate group-hover:text-emerald-brand" aria-hidden="true" />
                    </a>
                  )}

                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="group flex min-h-[60px] items-center justify-between gap-3 rounded-xl border border-emerald-border bg-ivory/80 px-4 py-3 transition-all hover:border-gold-brand/60 hover:bg-emerald-tint/60"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-brand border border-emerald-border shadow-sm group-hover:bg-emerald-brand group-hover:text-gold-light transition-colors">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-slate">
                            {t('contact.emailLabel')}
                          </span>
                          <span className="block truncate text-sm font-bold text-charcoal-ink">
                            {email}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-slate group-hover:text-emerald-brand" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {hasSocialLinks && (
                <div className="border-t border-emerald-border/70 pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-slate mb-3">
                    {t('contact.followHeading')}
                  </p>
                  <SocialLinks socialLinks={contact?.socialLinks} variant="grid" />
                </div>
              )}
            </div>
          </div>

          {/* Right: Lightweight static location preview — Google Maps iframe loads ONLY after clicking "Show map" */}
          <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-2xl border border-gold-brand/45 bg-emerald-forest p-2 shadow-elevated">
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-gold-brand/25">
              {mapLoaded && embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={t('contact.mapTitle', { name: mosqueName })}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="min-h-[260px] sm:min-h-[340px] w-full flex-1 border-0 bg-white"
                />
              ) : (
                <div className="relative flex flex-1 flex-col items-center justify-center gap-5 bg-gradient-to-br from-emerald-forest via-emerald-night to-emerald-deep p-6 sm:p-8 text-center text-white min-h-[260px] sm:min-h-[340px]">
                  <GeometricPattern tone="dark" />
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold-brand/50 bg-emerald-brand/80 text-gold-light ring-4 ring-gold-brand/20 shadow-lg">
                    <MapPin className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <div className="relative z-10 max-w-sm">
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {t('contact.mapPreviewTitle')}
                    </h4>
                    <p className="mt-2 text-sm text-emerald-tint/90">
                      {locationDisplay || mosqueName}
                    </p>
                    {!embedUrl && !mapsUrl && (
                      <p className="mt-3 text-xs text-gold-light/85 leading-relaxed">
                        {t('contact.mapPendingNote')}
                      </p>
                    )}
                  </div>

                  {(embedUrl || mapsUrl) && (
                    <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
                      {embedUrl && (
                        <button
                          type="button"
                          onClick={() => setMapLoaded(true)}
                          className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gold-brand px-6 py-2.5 text-sm font-bold text-emerald-forest shadow-sm transition-colors hover:bg-gold-light"
                        >
                          {t('contact.showMap')}
                        </button>
                      )}

                      {mapsUrl && (
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold-brand/50 bg-emerald-night/70 px-6 py-2.5 text-sm font-semibold text-gold-light transition-colors hover:bg-emerald-forest"
                        >
                          <span>{t('contact.openGoogleMaps')}</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Authorized Mosque Construction Committee */}
        {members.length > 0 && (
          <div className="rounded-2xl border border-emerald-border border-t-4 border-t-gold-brand bg-white p-6 sm:p-8 shadow-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-emerald-border">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-tint text-emerald-brand border border-emerald-border">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-emerald-brand">
                    {t('transparency.committeeHeading')}
                  </h3>
                  <p className="mt-1 text-sm text-muted-slate">{t('contact.committeeSubtitle')}</p>
                </div>
              </div>

              <ShieldCheck className="hidden sm:block h-6 w-6 text-emerald-brand shrink-0" aria-hidden="true" />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member, idx) => {
                const name = getLocalizedText(member.name, language);
                const role = getLocalizedText(member.role, language);
                const photo = !isPlaceholderValue(member.image)
                  ? optimizeCloudinaryUrl(member.image, 240)
                  : '';

                return (
                  <article
                    key={member.id || idx}
                    className="flex items-center justify-between gap-4 rounded-xl border border-emerald-border/85 bg-ivory/80 p-4 transition-colors hover:border-gold-brand/50"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {photo ? (
                        <img
                          src={photo}
                          alt={name}
                          loading="lazy"
                          decoding="async"
                          className="h-12 w-12 shrink-0 rounded-full object-cover border border-gold-brand/40"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-brand text-sm font-bold text-gold-light ring-2 ring-gold-brand/30">
                          {getInitials(name)}
                        </div>
                      )}

                      <div className="min-w-0">
                        {role && (
                          <span className="inline-block rounded-full bg-gold-soft border border-gold-brand/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-text">
                            {role}
                          </span>
                        )}
                        <h4 className="mt-1 truncate font-display text-base font-bold text-charcoal-ink">
                          {name}
                        </h4>
                        {!isPlaceholderValue(member.phone) && (
                          <a
                            href={`tel:${member.phone}`}
                            className="mt-0.5 inline-flex min-h-[36px] items-center gap-1.5 tabular-nums text-xs font-semibold text-emerald-brand hover:underline"
                          >
                            <Phone className="h-3 w-3" aria-hidden="true" />
                            <span>{member.phone}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

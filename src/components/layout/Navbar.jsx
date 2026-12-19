import React, { useEffect, useState } from 'react';
import { Facebook, HeartHandshake, Menu, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../../utils/isSectionEmpty';
import { LanguageToggle } from './LanguageToggle';
import { MobileMenu } from './MobileMenu';

export function Navbar({ campaign, contact, navItems }) {
  const { language, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(navItems?.[0]?.id || 'hero');

  const officialMosqueName = getLocalizedText(campaign.mosqueName, language);
  const institution = campaign.affiliation || t('meta.institution');
  const displayName = officialMosqueName || institution;
  const facebookUrl = !isPlaceholderValue(contact?.socialLinks?.facebook)
    ? contact.socialLinks.facebook
    : '';
  const whatsappRaw = !isPlaceholderValue(contact?.whatsapp) ? contact.whatsapp : '';
  const whatsappUrl = whatsappRaw
    ? whatsappRaw.startsWith('http')
      ? whatsappRaw
      : `https://wa.me/${whatsappRaw.replace(/[^\d]/g, '')}`
    : '';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!navItems?.length || typeof IntersectionObserver === 'undefined') return;
    const ids = navItems.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navItems]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-gold-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-emerald-forest"
      >
        {t('nav.skipToContent')}
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? 'border-gold-brand/35 bg-emerald-forest/95 shadow-elevated backdrop-blur-md'
            : 'border-gold-brand/25 bg-emerald-brand/95 shadow-sm backdrop-blur-sm'
        } text-white`}
      >
        {/* Subtle gold architectural hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-emerald-deep via-gold-brand to-emerald-deep"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-2.5 lg:px-8">
          <a
            href="#hero"
            className="group flex items-center gap-2.5 sm:gap-3 min-w-0 rounded-xl py-0.5 pr-1 sm:pr-2 focus-visible:ring-2 focus-visible:ring-gold-light"
          >
            <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-xl ring-1 ring-gold-brand/50 bg-emerald-brand p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
              <img
                src="/images/branding/amu-msj-logo.png"
                alt={t('common.logoAlt', { name: institution })}
                width="48"
                height="48"
                className="h-full w-full rounded-[10px] object-contain"
              />
            </div>

            <div className="flex flex-col min-w-0">
              <span className="truncate font-display text-sm sm:text-lg font-bold tracking-tight text-white">
                {displayName}
              </span>
              {officialMosqueName && officialMosqueName !== institution ? (
                <span className="truncate text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-gold-light">
                  {institution}
                </span>
              ) : (
                <span className="hidden sm:block truncate text-[11px] font-medium tracking-wider text-gold-light/95">
                  {getLocalizedText(campaign.location, language)}
                </span>
              )}
            </div>
          </a>

          <nav
            aria-label={t('nav.primaryNavLabel')}
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/15 bg-emerald-forest/55 px-1.5 py-1 shadow-inner"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-brand text-gold-light ring-1 ring-gold-brand/45 shadow-sm'
                      : 'text-emerald-tint/95 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('contact.facebookLabel')}
                title={t('contact.facebookLabel')}
                className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-brand/40 bg-emerald-forest/65 text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-forest focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('contact.whatsappLabel')}
                title={t('contact.whatsappLabel')}
                className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-brand/40 bg-emerald-forest/65 text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-forest focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <div className="hidden sm:block">
              <LanguageToggle />
            </div>

            <a
              href="#donate"
              className="hidden min-[380px]:inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-gold-light to-gold-brand px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-bold text-emerald-forest shadow-sm transition-all duration-200 hover:brightness-105 active:scale-[0.99] whitespace-nowrap"
            >
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t('nav.donateCta')}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={t('nav.menuOpen')}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-brand/40 bg-emerald-forest/65 text-white transition-colors hover:bg-emerald-secondary lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
        activeId={activeId}
        brandTitle={displayName}
        institution={institution}
        facebookUrl={facebookUrl}
        whatsappUrl={whatsappUrl}
      />
    </>
  );
}

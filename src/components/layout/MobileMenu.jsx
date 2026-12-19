import React, { useEffect, useRef } from 'react';
import { Facebook, HeartHandshake, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { LanguageToggle } from './LanguageToggle';

export function MobileMenu({ isOpen, onClose, navItems, activeId, brandTitle, institution, facebookUrl, whatsappUrl }) {
  const { t } = useLanguage();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label={brandTitle || institution}
      className="fixed inset-0 z-50 lg:hidden"
    >
      <div
        className="fixed inset-0 bg-emerald-night/75 backdrop-blur-[2px]"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="relative ml-auto flex h-full max-h-[100dvh] w-full max-w-[min(20rem,88vw)] flex-col bg-emerald-forest text-white shadow-2xl border-l border-gold-brand/30">
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-emerald-deep via-gold-brand to-emerald-deep"
        />

        <div className="flex items-center justify-between border-b border-emerald-secondary/70 px-5 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 shrink-0 rounded-xl ring-1 ring-gold-brand/45 bg-emerald-brand p-0.5">
              <img
                src="/images/branding/amu-msj-logo.png"
                alt={t('common.logoAlt', { name: institution })}
                className="h-full w-full rounded-lg object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-white">{brandTitle || institution}</p>
              {brandTitle && brandTitle !== institution && (
                <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                  {institution}
                </p>
              )}
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t('nav.menuClose')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-brand/35 bg-emerald-night/40 text-white hover:bg-emerald-secondary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={t('nav.mobileNavLabel')} className="flex-1 overflow-y-auto overscroll-contain px-4 py-5">
          <ul className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={onClose}
                    className={`flex min-h-[48px] items-center rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-brand text-gold-light ring-1 ring-gold-brand/40'
                        : 'text-emerald-tint hover:bg-emerald-secondary hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-emerald-secondary/70 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col gap-3 bg-emerald-night/45">
          {(facebookUrl || whatsappUrl) && (
            <div className="flex items-center gap-2">
              {facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-gold-brand/40 bg-emerald-brand/50 px-3 py-2 text-xs font-semibold text-gold-light hover:bg-gold-brand hover:text-emerald-forest"
                >
                  <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('contact.facebookLabel')}</span>
                </a>
              )}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-gold-brand/40 bg-emerald-brand/50 px-3 py-2 text-xs font-semibold text-gold-light hover:bg-gold-brand hover:text-emerald-forest"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('contact.whatsappLabel')}</span>
                </a>
              )}
            </div>
          )}
          <LanguageToggle className="w-full justify-center" />
          <a
            href="#donate"
            onClick={onClose}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-gold-light to-gold-brand px-5 py-3 text-base font-bold text-emerald-forest transition-all hover:brightness-105"
          >
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            <span>{t('nav.donateCta')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

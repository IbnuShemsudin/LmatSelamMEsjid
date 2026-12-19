import React from 'react';
import { ArrowUpRight, Facebook, Instagram, Send, Youtube } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { isPlaceholderValue } from '../../utils/isSectionEmpty';

function TikTokIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    </svg>
  );
}

function normalizeUrl(value, builder) {
  if (isPlaceholderValue(value)) return '';
  const trimmed = String(value).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return builder(trimmed.replace(/^@/, ''));
}

function extractHandle(url, fallback = '') {
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean).pop() || '';
    if (!segment) return fallback;
    return segment.startsWith('@') ? segment : `@${segment}`;
  } catch {
    return fallback;
  }
}

export function getSocialItems(socialLinks, t) {
  if (!socialLinks || typeof socialLinks !== 'object') return [];

  const defs = [
    {
      id: 'tiktok',
      raw: socialLinks.tiktok,
      label: t('contact.tiktokLabel'),
      buildUrl: (h) => `https://www.tiktok.com/@${h}`,
      Icon: TikTokIcon,
    },
    {
      id: 'instagram',
      raw: socialLinks.instagram,
      label: t('contact.instagramLabel'),
      buildUrl: (h) => `https://instagram.com/${h}`,
      Icon: Instagram,
    },
    {
      id: 'facebook',
      raw: socialLinks.facebook,
      label: t('contact.facebookLabel'),
      buildUrl: (h) => `https://facebook.com/@${h}`,
      Icon: Facebook,
    },
    {
      id: 'telegramChannel',
      raw: socialLinks.telegramChannel,
      label: t('contact.telegramChannelLabel'),
      buildUrl: (h) => `https://t.me/${h}`,
      Icon: Send,
    },
    {
      id: 'youtube',
      raw: socialLinks.youtube,
      label: t('contact.youtubeLabel'),
      buildUrl: (h) => `https://youtube.com/@${h}`,
      Icon: Youtube,
    },
  ];

  return defs
    .map((d) => {
      const href = normalizeUrl(d.raw, d.buildUrl);
      if (!href) return null;
      const handle = extractHandle(href, String(d.raw).trim());
      return { id: d.id, label: d.label, handle, href, Icon: d.Icon };
    })
    .filter(Boolean);
}

export function SocialLinks({ socialLinks, variant = 'pills' }) {
  const { t } = useLanguage();
  const items = getSocialItems(socialLinks, t);
  if (!items.length) return null;

  if (variant === 'grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map(({ id, label, handle, href, Icon }) => (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-emerald-border bg-ivory/80 px-4 py-3 transition-all hover:border-gold-brand/60 hover:bg-emerald-tint/60"
          >
            <span className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-brand border border-emerald-border shadow-sm group-hover:bg-emerald-brand group-hover:text-gold-light transition-colors">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-slate">
                  {label}
                </span>
                <span className="block truncate text-sm font-bold text-charcoal-ink">
                  {handle}
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-slate group-hover:text-emerald-brand" aria-hidden="true" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold-brand/45 bg-emerald-night/60 px-4 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold-brand hover:text-emerald-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

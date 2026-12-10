import React from 'react';
import { BookOpen, Heart, Landmark, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../utils/isSectionEmpty';
import { SectionTitle } from '../components/common/SectionTitle';
import { GeometricPattern } from '../components/common/GeometricPattern';

export function OurStory({ story }) {
  const { language, t } = useLanguage();

  const history = getLocalizedText(story?.history, language);
  const mission = getLocalizedText(story?.mission, language);
  const communityBenefits = getLocalizedText(story?.communityBenefits, language);
  const whySupport = getLocalizedText(story?.whySupport, language);

  const pillars = [
    { key: 'history', icon: Landmark, title: t('story.historyTitle'), body: history },
    { key: 'mission', icon: BookOpen, title: t('story.missionTitle'), body: mission },
    { key: 'benefits', icon: Users, title: t('story.benefitsTitle'), body: communityBenefits },
    { key: 'support', icon: Heart, title: t('story.supportTitle'), body: whySupport },
  ].filter((item) => Boolean(item.body));

  const hadithEn = !isPlaceholderValue(story?.hadith?.en) ? story.hadith.en : '';
  const hadithAm =
    story?.hadith?.amReviewed === true && !isPlaceholderValue(story?.hadith?.am) ? story.hadith.am : '';
  const hadithReference = getLocalizedText(story?.hadith?.reference, language);

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-ivory py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-emerald-border"
    >
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-7xl flex flex-col gap-10">
        <SectionTitle
          eyebrow={t('story.eyebrow')}
          title={t('story.title')}
          highlight={t('story.highlight')}
          subtitle={t('story.subtitle')}
        />

        {pillars.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {pillars.map(({ key, icon: Icon, title, body }) => (
              <article
                key={key}
                className="flex flex-col gap-3 rounded-2xl border border-emerald-border border-t-4 border-t-emerald-brand bg-white p-6 shadow-card transition-shadow hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-tint text-emerald-brand border border-emerald-border shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-charcoal-ink">{title}</h3>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-muted-slate">{body}</p>
              </article>
            ))}
          </div>
        )}

        {hadithEn && (
          <blockquote className="relative overflow-hidden rounded-[24px] border border-gold-brand/45 bg-gradient-to-b from-emerald-forest to-emerald-night px-6 py-12 sm:px-12 sm:py-14 text-center text-white shadow-elevated">
            <GeometricPattern tone="dark" />
            <div className="relative z-10 mx-auto max-w-3xl flex flex-col items-center gap-4">
              <span className="inline-flex items-center rounded-full border border-gold-brand/50 bg-emerald-night/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                {t('story.hadithLabel')}
              </span>

              {language === 'am' && hadithAm ? (
                <p className="font-ethiopic text-xl sm:text-2xl font-medium leading-relaxed text-white">
                  “{hadithAm}”
                </p>
              ) : (
                <p className="font-display text-xl sm:text-2xl md:text-[1.75rem] leading-relaxed text-white">
                  “{hadithEn}”
                </p>
              )}

              {language === 'am' && !hadithAm && (
                <p className="text-xs text-gold-light/90">{t('story.hadithAmPendingNote')}</p>
              )}

              {hadithReference && (
                <footer className="text-sm font-semibold text-gold-light">— {hadithReference}</footer>
              )}
            </div>
          </blockquote>
        )}
      </div>
    </section>
  );
}

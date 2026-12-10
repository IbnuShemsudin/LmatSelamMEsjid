import React, { useMemo, useState } from 'react';
import { Calendar, HardHat, Video } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getLocalizedText, isPlaceholderValue } from '../utils/isSectionEmpty';
import { sortUpdatesDesc } from '../utils/sortUpdates';
import { SectionTitle } from '../components/common/SectionTitle';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { YouTubeFacade } from '../components/gallery/YouTubeFacade';
import { Lightbox } from '../components/gallery/Lightbox';
import { BeforeAfterSlider } from '../components/updates/BeforeAfterSlider';
import { Timeline } from '../components/updates/Timeline';

export function CurrentStatus({ updatesData, projectItems }) {
  const { language, t } = useLanguage();
  const [projectFilter, setProjectFilter] = useState('all');
  const [lightbox, setLightbox] = useState({ open: false, photos: [], index: 0 });

  const projectMap = useMemo(() => {
    const map = {};
    for (const item of projectItems?.items || []) {
      if (item?.id) map[item.id] = item.name;
    }
    return map;
  }, [projectItems]);

  const walkthrough = updatesData?.featuredWalkthrough;
  const hasWalkthrough = !isPlaceholderValue(walkthrough?.youtubeId);

  const ba = updatesData?.beforeAfter;
  const hasBeforeAfter = !isPlaceholderValue(ba?.beforeImage) && !isPlaceholderValue(ba?.afterImage);

  const timelineUpdates = useMemo(
    () => (Array.isArray(updatesData?.updates) ? updatesData.updates : []),
    [updatesData]
  );

  const latestUpdateDate = useMemo(() => {
    const sorted = sortUpdatesDesc(timelineUpdates);
    return sorted[0]?.date || walkthrough?.date || '';
  }, [timelineUpdates, walkthrough]);

  const projectFilterOptions = useMemo(() => {
    const seen = new Set();
    const opts = [{ key: 'all', label: t('status.allProjectsFilter') }];
    for (const u of timelineUpdates) {
      if (u?.projectId && projectMap[u.projectId] && !seen.has(u.projectId)) {
        seen.add(u.projectId);
        opts.push({
          key: u.projectId,
          label: getLocalizedText(projectMap[u.projectId], language),
        });
      }
    }
    return opts;
  }, [timelineUpdates, projectMap, language, t]);

  const visibleUpdates = useMemo(() => {
    if (projectFilter === 'all') return timelineUpdates;
    return timelineUpdates.filter((u) => u.projectId === projectFilter);
  }, [timelineUpdates, projectFilter]);

  return (
    <section
      id="status"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-tint/90 via-ivory/70 to-emerald-tint/55 border-y border-emerald-border py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-6xl flex flex-col gap-10">
        {/* Header + Status Summary Telemetry Pill */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow={t('status.eyebrow')}
            title={t('status.title')}
            highlight={t('status.highlight')}
            subtitle={t('status.subtitle')}
          />

          {(timelineUpdates.length > 0 || latestUpdateDate || hasWalkthrough) && (
            <div className="inline-flex flex-wrap items-center gap-4 self-start md:self-auto rounded-2xl border border-emerald-border bg-white px-4 py-3 text-xs shadow-sm">
              {timelineUpdates.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-tint text-emerald-brand">
                    <HardHat className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="tabular-nums font-bold text-sm text-emerald-brand">
                      {timelineUpdates.length}
                    </span>{' '}
                    <span className="text-muted-slate font-medium">{t('status.updatesCountLabel')}</span>
                  </div>
                </div>
              )}

              {latestUpdateDate && !isPlaceholderValue(latestUpdateDate) && (
                <>
                  {timelineUpdates.length > 0 && (
                    <span aria-hidden="true" className="h-4 w-px bg-emerald-border" />
                  )}
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-gold-text" aria-hidden="true" />
                    <span className="text-muted-slate">{t('status.latestUpdateLabel')}:</span>
                    <span className="tabular-nums font-bold text-charcoal-ink">{latestUpdateDate}</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Featured Site Walkthrough Video Showcase */}
        {hasWalkthrough && (
          <div className="flex flex-col gap-3 rounded-[24px] border border-gold-brand/40 bg-white p-3 sm:p-4 shadow-elevated">
            <YouTubeFacade
              videoId={walkthrough.youtubeId}
              title={getLocalizedText(walkthrough.title, language) || t('status.walkthroughFallback')}
              date={walkthrough.date}
              eyebrow={t('status.featuredWalkthroughLabel')}
            />
            {getLocalizedText(walkthrough.caption, language) && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-border/70 bg-ivory/75 px-4 py-3">
                <Video className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted-slate">
                  {getLocalizedText(walkthrough.caption, language)}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Before & After Comparison */}
        {hasBeforeAfter && (
          <BeforeAfterSlider
            beforeImage={ba.beforeImage}
            afterImage={ba.afterImage}
            beforeLabel={getLocalizedText(ba.beforeLabel, language) || t('status.beforeLabel')}
            afterLabel={getLocalizedText(ba.afterLabel, language) || t('status.afterLabel')}
            caption={getLocalizedText(ba.caption, language)}
          />
        )}

        {/* Timeline Section */}
        {timelineUpdates.length > 0 && (
          <div className="flex flex-col gap-6 pt-2">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-6 w-1 rounded-full bg-gold-brand" />
                <h3 className="font-display text-2xl font-bold text-charcoal-ink">
                  {t('status.timelineHeading')}
                </h3>
              </div>

              {projectFilterOptions.length > 2 && (
                <div className="flex flex-wrap items-center gap-2">
                  {projectFilterOptions.map((opt) => {
                    const active = projectFilter === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setProjectFilter(opt.key)}
                        className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-emerald-brand bg-emerald-brand text-white shadow-sm'
                            : 'border-emerald-border bg-white text-charcoal-ink hover:bg-emerald-tint'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Timeline
              updates={visibleUpdates}
              projectMap={projectMap}
              onViewPhotos={(photos, index) => setLightbox({ open: true, photos, index })}
            />
          </div>
        )}
      </div>

      <Lightbox
        isOpen={lightbox.open}
        photos={lightbox.photos}
        initialIndex={lightbox.index}
        onClose={() => setLightbox((prev) => ({ ...prev, open: false }))}
      />
    </section>
  );
}

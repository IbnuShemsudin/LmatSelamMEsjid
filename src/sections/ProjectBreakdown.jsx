import React, { useMemo, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { calculateProgress } from '../utils/calculations';
import { formatCurrency, formatPercentage } from '../utils/formatCurrency';
import { Badge } from '../components/common/Badge';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { ProgressBar } from '../components/common/ProgressBar';
import { SectionTitle } from '../components/common/SectionTitle';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Lightbox } from '../components/gallery/Lightbox';

export function ProjectBreakdown({ projectItems, currency = 'ETB', settings, onSelectIntent }) {
  const { t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState('all');
  const [lightboxState, setLightboxState] = useState({ open: false, photos: [], index: 0 });

  const items = Array.isArray(projectItems?.items) ? projectItems.items : [];
  const showSampleNotice = Boolean(projectItems?.isSampleData && settings?.showSampleDataNotice !== false);

  const summary = useMemo(() => {
    const counts = { all: items.length, in_progress: 0, not_started: 0, completed: 0 };
    let totalEstimated = 0;
    let totalRaised = 0;

    for (const item of items) {
      if (item?.status && counts[item.status] !== undefined) {
        counts[item.status] += 1;
      }
      totalEstimated += Number(item?.estimatedCost) || 0;
      totalRaised += Number(item?.amountRaised) || 0;
    }

    return {
      counts,
      rollup: calculateProgress(totalRaised, totalEstimated),
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (statusFilter === 'all') return items;
    return items.filter((item) => item.status === statusFilter);
  }, [items, statusFilter]);

  const filterOptions = [
    { key: 'all', label: t('projects.filterAll'), count: summary.counts.all },
    { key: 'in_progress', label: t('projects.status.in_progress'), count: summary.counts.in_progress },
    { key: 'not_started', label: t('projects.status.not_started'), count: summary.counts.not_started },
    { key: 'completed', label: t('projects.status.completed'), count: summary.counts.completed },
  ].filter((opt) => opt.key === 'all' || opt.count > 0);

  const openLightbox = (photos, index = 0) => {
    setLightboxState({ open: true, photos, index });
  };

  return (
    <section id="projects" className="relative overflow-hidden bg-ivory py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow={t('projects.eyebrow')}
            title={t('projects.title')}
            highlight={t('projects.highlight')}
            subtitle={t('projects.subtitle')}
          />

          <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
            {showSampleNotice && <Badge tone="gold">{t('projects.sampleNotice')}</Badge>}

            <div className="inline-flex items-center gap-4 rounded-2xl border border-emerald-border bg-white px-4 py-2.5 text-xs shadow-sm">
              <div className="flex items-center gap-1.5">
                <span className="tabular-nums font-bold text-sm text-emerald-brand">{summary.counts.all}</span>
                <span className="text-muted-slate">{t('projects.totalProjects')}</span>
              </div>
              <span aria-hidden="true" className="h-4 w-px bg-emerald-border" />
              <div className="flex items-center gap-1.5">
                <span className="tabular-nums font-bold text-sm text-gold-text">{summary.counts.in_progress}</span>
                <span className="text-muted-slate">{t('projects.inProgressCount')}</span>
              </div>
              {summary.counts.completed > 0 && (
                <>
                  <span aria-hidden="true" className="h-4 w-px bg-emerald-border" />
                  <div className="flex items-center gap-1.5">
                    <span className="tabular-nums font-bold text-sm text-emerald-brand">
                      {summary.counts.completed}
                    </span>
                    <span className="text-muted-slate">{t('projects.completedCount')}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Executive Financial Rollup Card */}
        <div className="mt-8 rounded-2xl border border-emerald-border border-l-4 border-l-emerald-brand bg-white p-5 sm:p-6 shadow-card">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-slate">
                {t('projects.rollupCost')}
              </p>
              <p className="mt-1 tabular-nums text-lg sm:text-xl font-bold text-charcoal-ink">
                {formatCurrency(summary.rollup.goal, currency)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-slate">
                {t('projects.rollupRaised')}
              </p>
              <p className="mt-1 tabular-nums text-lg sm:text-xl font-bold text-emerald-brand">
                {formatCurrency(summary.rollup.raised, currency)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-slate">
                {t('projects.rollupRemaining')}
              </p>
              <p className="mt-1 tabular-nums text-lg sm:text-xl font-bold text-gold-text">
                {formatCurrency(summary.rollup.remaining, currency)}
              </p>
            </div>
            <div className="sm:col-span-3 lg:col-span-1 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-muted-slate">{t('projects.completedPct')}</span>
                <span className="tabular-nums text-emerald-brand">
                  {formatPercentage(summary.rollup.clampedPercentage)}
                </span>
              </div>
              <ProgressBar
                value={summary.rollup.clampedPercentage}
                label={`${t('projects.rollupCost')}: ${formatPercentage(summary.rollup.clampedPercentage)}`}
                heightClassName="h-2.5"
                fillClassName="bg-gradient-to-r from-emerald-brand to-gold-brand"
              />
            </div>
          </div>
        </div>

        {/* Status filter pills */}
        {filterOptions.length > 2 && (
          <div
            role="group"
            aria-label={t('projects.filterLabel')}
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((opt) => {
              const isActive = statusFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setStatusFilter(opt.key)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-emerald-brand bg-emerald-brand text-white shadow-sm'
                      : 'border-emerald-border bg-white text-charcoal-ink hover:bg-emerald-tint'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`tabular-nums rounded-full px-2 py-0.5 text-xs ${
                      isActive ? 'bg-white/20 text-white' : 'bg-emerald-tint text-emerald-brand'
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              currency={currency}
              onViewPhotos={openLightbox}
              onSponsorProject={onSelectIntent}
            />
          ))}
        </div>
      </div>

      <Lightbox
        isOpen={lightboxState.open}
        photos={lightboxState.photos}
        initialIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, open: false }))}
      />
    </section>
  );
}

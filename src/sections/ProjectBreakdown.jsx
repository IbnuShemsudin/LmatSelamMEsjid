import React, { useMemo, useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { formatCurrency } from '../utils/formatCurrency';
import { getLocalizedText } from '../utils/isSectionEmpty';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { SectionTitle } from '../components/common/SectionTitle';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Lightbox } from '../components/gallery/Lightbox';

export function ProjectBreakdown({ projectItems, currency = 'ETB', onSelectIntent }) {
  const { language, t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState('all');
  const [lightboxState, setLightboxState] = useState({ open: false, photos: [], index: 0 });

  const items = useMemo(
    () => (Array.isArray(projectItems?.items) ? projectItems.items : []),
    [projectItems]
  );

  const proposals = useMemo(
    () => (Array.isArray(projectItems?.proposals) ? projectItems.proposals : []),
    [projectItems]
  );

  const summary = useMemo(() => {
    const totalEstimated = items.reduce((sum, item) => sum + (Number(item?.estimatedCost) || 0), 0);
    const totalMaterials = items.reduce((sum, item) => sum + (Number(item?.materialCost) || 0), 0);
    const totalLabor = items.reduce((sum, item) => sum + (Number(item?.laborCost) || 0), 0);
    return {
      count: items.length,
      totalEstimated,
      totalMaterials,
      totalLabor,
    };
  }, [items]);

  const availableStatuses = useMemo(() => {
    const set = new Set();
    for (const item of items) {
      if (item?.status) set.add(item.status);
    }
    return set;
  }, [items]);

  const filteredItems = useMemo(() => {
    if (statusFilter === 'all') return items;
    return items.filter((item) => item.status === statusFilter);
  }, [items, statusFilter]);

  const filterOptions = [
    { key: 'all', label: t('projects.filterAll') },
    { key: 'in_progress', label: t('projects.status.in_progress') },
    { key: 'not_started', label: t('projects.status.not_started') },
    { key: 'completed', label: t('projects.status.completed') },
  ].filter((opt) => opt.key === 'all' || availableStatuses.has(opt.key));

  const openLightbox = (photos, index = 0) => {
    setLightboxState({ open: true, photos, index });
  };

  return (
    <section id="projects" className="relative overflow-hidden bg-ivory py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <GeometricPattern tone="light" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          eyebrow={t('projects.eyebrow')}
          title={t('projects.title')}
          highlight={t('projects.highlight')}
          subtitle={t('projects.subtitle')}
        />

        {/* Official Cost Estimation Summary Bar */}
        {summary.totalEstimated > 0 && (
          <div className="mt-8 rounded-2xl border border-emerald-border bg-white p-4 sm:p-6 shadow-card">
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-slate">
                  {t('projects.totalProjects')}
                </p>
                <p className="mt-1 tabular-nums text-lg sm:text-2xl font-bold text-charcoal-ink">
                  {summary.count}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-slate">
                  {t('projects.rollupMaterials')}
                </p>
                <p className="mt-1 tabular-nums whitespace-nowrap text-base sm:text-xl font-bold text-charcoal-ink">
                  {formatCurrency(summary.totalMaterials, currency)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-slate">
                  {t('projects.rollupLabor')}
                </p>
                <p className="mt-1 tabular-nums whitespace-nowrap text-base sm:text-xl font-bold text-charcoal-ink">
                  {formatCurrency(summary.totalLabor, currency)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-slate">
                  {t('projects.rollupCost')}
                </p>
                <p className="mt-1 tabular-nums whitespace-nowrap text-base sm:text-xl font-bold text-emerald-brand">
                  {formatCurrency(summary.totalEstimated, currency)}
                </p>
              </div>
            </div>
            <p className="mt-3 border-t border-emerald-border/70 pt-3 text-xs text-muted-slate">
              {t('projects.estimateSourceNote')}
            </p>
          </div>
        )}

        {/* Full Proposal PDF Downloads */}
        {proposals.length > 0 && (
          <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 rounded-2xl border border-emerald-border bg-white p-4 sm:px-6 shadow-sm">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-charcoal-ink sm:mr-1">
              <FileText className="h-4 w-4 shrink-0 text-emerald-brand" aria-hidden="true" />
              <span>{t('projects.proposalsLabel')}:</span>
            </span>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 sm:flex sm:flex-wrap gap-2">
              {proposals.map((doc) => (
                <a
                  key={doc.id || doc.url}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-emerald-border bg-emerald-tint/70 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-brand transition-colors hover:bg-emerald-brand hover:text-white active:scale-[0.98]"
                >
                  <span className="truncate">{getLocalizedText(doc.label, language)}</span>
                  <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Status filter pills */}
        {filterOptions.length > 2 && (
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label={t('projects.filterLabel')}
              className="flex flex-wrap items-center gap-2"
            >
              {filterOptions.map((opt) => {
                const isActive = statusFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setStatusFilter(opt.key)}
                    className={`inline-flex min-h-[42px] items-center rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${isActive
                      ? 'border-emerald-brand bg-emerald-brand text-white shadow-sm'
                      : 'border-emerald-border bg-white text-charcoal-ink hover:bg-emerald-tint'
                      }`}
                  >
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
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

import React, { useMemo, useState } from 'react';
import { Download, Users } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { calculateFinancialSummary } from '../utils/calculations';
import { getLocalizedText, isPlaceholderValue } from '../utils/isSectionEmpty';
import { SectionTitle } from '../components/common/SectionTitle';
import { GeometricPattern } from '../components/common/GeometricPattern';
import { Lightbox } from '../components/gallery/Lightbox';
import { FinanceTable } from '../components/transparency/FinanceTable';
import { ExpenseList } from '../components/transparency/ExpenseList';
import { DocumentCard } from '../components/transparency/DocumentCard';

export function Transparency({ expensesData, projectItems, committeeData, currency = 'ETB' }) {
  const { language, t } = useLanguage();
  const [lightbox, setLightbox] = useState({ open: false, photos: [], index: 0 });

  const totalIncomeFromRecords = useMemo(() => {
    if (Array.isArray(expensesData?.incomeRecords) && expensesData.incomeRecords.length > 0) {
      return expensesData.incomeRecords.reduce((sum, rec) => sum + (Number(rec?.amount) || 0), 0);
    }
    return Number(expensesData?.totalIncomeRecorded) || 0;
  }, [expensesData]);

  const summary = useMemo(
    () =>
      calculateFinancialSummary(
        totalIncomeFromRecords,
        expensesData?.expenses || [],
        projectItems?.items || []
      ),
    [totalIncomeFromRecords, expensesData, projectItems]
  );

  const committeeLetter = !isPlaceholderValue(expensesData?.documents?.committeeLetterImage)
    ? expensesData.documents.committeeLetterImage
    : '';
  const registrationDoc = !isPlaceholderValue(expensesData?.documents?.registrationDocumentImage)
    ? expensesData.documents.registrationDocumentImage
    : '';
  const reports = Array.isArray(expensesData?.reports) ? expensesData.reports : [];
  const members = Array.isArray(committeeData?.members) ? committeeData.members : [];
  const lastReportDate = !isPlaceholderValue(expensesData?.lastReportDate) ? expensesData.lastReportDate : '';

  const previewDoc = (url, title) => {
    setLightbox({
      open: true,
      photos: [{ largeUrl: url, caption: { en: title, am: title }, alt: { en: title, am: title } }],
      index: 0,
    });
  };

  return (
    <section
      id="transparency"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-tint/70 to-ivory border-t border-emerald-border py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <GeometricPattern tone="light" />
      <div className="relative mx-auto max-w-7xl flex flex-col gap-10">
        <SectionTitle
          eyebrow={t('transparency.eyebrow')}
          title={t('transparency.title')}
          highlight={t('transparency.highlight')}
          subtitle={t('transparency.subtitle')}
        />

        <FinanceTable summary={summary} currency={currency} lastReportDate={lastReportDate} />

        {(expensesData?.expenses?.length || 0) > 0 && (
          <ExpenseList expenses={expensesData.expenses} currency={currency} />
        )}

        {(committeeLetter || registrationDoc) && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {committeeLetter && (
              <DocumentCard
                title={t('transparency.committeeLetterTitle')}
                imageUrl={committeeLetter}
                onPreview={() => previewDoc(committeeLetter, t('transparency.committeeLetterTitle'))}
              />
            )}
            {registrationDoc && (
              <DocumentCard
                title={t('transparency.registrationDocTitle')}
                imageUrl={registrationDoc}
                onPreview={() => previewDoc(registrationDoc, t('transparency.registrationDocTitle'))}
              />
            )}
          </div>
        )}

        {reports.length > 0 && (
          <div className="rounded-card border border-emerald-border bg-white p-5 sm:p-6 shadow-card">
            <h3 className="font-display text-xl font-bold text-emerald-brand">
              {t('transparency.reportsHeading')}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {reports.map((report, idx) => (
                <li key={report.id || idx}>
                  <a
                    href={report.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] items-center justify-between gap-3 rounded-xl border border-emerald-border bg-ivory px-4 py-3 text-sm font-semibold text-charcoal-ink hover:bg-emerald-tint"
                  >
                    <div>
                      <p>{getLocalizedText(report.title, language)}</p>
                      {report.date && <p className="tabular-nums text-xs text-muted-slate">{report.date}</p>}
                    </div>
                    <Download className="h-4 w-4 text-emerald-brand shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {members.length > 0 && (
          <div className="rounded-card border border-emerald-border bg-white p-5 sm:p-6 shadow-card">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-emerald-brand shrink-0" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-emerald-brand">
                {t('transparency.committeeHeading')}
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {members.map((member, idx) => (
                <div
                  key={member.id || idx}
                  className="rounded-xl border border-emerald-border bg-ivory p-4 flex flex-col gap-1"
                >
                  <p className="font-semibold text-charcoal-ink">{getLocalizedText(member.name, language)}</p>
                  <p className="text-xs font-medium text-emerald-brand">
                    {getLocalizedText(member.role, language)}
                  </p>
                  {!isPlaceholderValue(member.phone) && (
                    <a
                      href={`tel:${member.phone}`}
                      className="mt-1 tabular-nums text-xs text-muted-slate hover:text-emerald-brand"
                    >
                      {member.phone}
                    </a>
                  )}
                </div>
              ))}
            </div>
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

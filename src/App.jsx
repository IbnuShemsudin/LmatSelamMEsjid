import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { useLanguage } from './hooks/useLanguage';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileDonateBar } from './components/layout/MobileDonateBar';
import { Hero } from './sections/Hero';
import { OfficialLetters } from './sections/OfficialLetters';
import { ProjectBreakdown } from './sections/ProjectBreakdown';
import { SponsorItem } from './sections/SponsorItem';
import { HowToDonate } from './sections/HowToDonate';
import {
  hasContactContent,
  hasDonateContent,
  hasDonorWallContent,
  hasGalleryContent,
  hasProjectsContent,
  hasSponsorContent,
  hasStatusContent,
  hasStoryContent,
  hasTransparencyContent,
  isSectionVisible,
} from './utils/isSectionEmpty';
import { validateCampaignData } from './utils/validateData';

import campaign from './data/campaign.json';
import settings from './data/settings.json';
import contact from './data/contact.json';
import projectItems from './data/projectItems.json';
import sponsorships from './data/sponsorships.json';
import payments from './data/payments.json';
import story from './data/story.json';
import updates from './data/updates.json';
import gallery from './data/gallery.json';
import expenses from './data/expenses.json';
import donors from './data/donors.json';
import committee from './data/committee.json';

const OurStory = lazy(() => import('./sections/OurStory').then((m) => ({ default: m.OurStory })));
const CurrentStatus = lazy(() =>
  import('./sections/CurrentStatus').then((m) => ({ default: m.CurrentStatus }))
);
const Gallery = lazy(() => import('./sections/Gallery').then((m) => ({ default: m.Gallery })));
const Transparency = lazy(() =>
  import('./sections/Transparency').then((m) => ({ default: m.Transparency }))
);
const DonorWall = lazy(() => import('./sections/DonorWall').then((m) => ({ default: m.DonorWall })));
const Contact = lazy(() => import('./sections/Contact').then((m) => ({ default: m.Contact })));

function SectionFallback({ label }) {
  return (
    <div className="py-12 px-4 text-center text-sm text-muted-slate" role="status">
      {label}
    </div>
  );
}

function AppShell() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [selectedIntent, setSelectedIntent] = useState(null);

  useEffect(() => {
    if (import.meta.env.DEV) {
      const warnings = validateCampaignData({
        campaign,
        projectItems,
        payments,
        sponsorships,
        settings,
      });
      if (warnings.length > 0) {
        console.warn('[Campaign Data Validation]', warnings);
      }
    }
  }, []);

  const visibility = useMemo(
    () => ({
      hero: settings?.sections?.hero !== false,
      story: isSectionVisible('story', settings, story, hasStoryContent),
      projects: isSectionVisible('projects', settings, projectItems, hasProjectsContent),
      status: isSectionVisible('status', settings, updates, hasStatusContent),
      gallery: isSectionVisible('gallery', settings, gallery, hasGalleryContent),
      sponsor: isSectionVisible('sponsor', settings, sponsorships, hasSponsorContent),
      donate: isSectionVisible('donate', settings, payments, hasDonateContent),
      transparency: isSectionVisible('transparency', settings, expenses, hasTransparencyContent),
      donorWall: isSectionVisible('donorWall', settings, donors, hasDonorWallContent),
      contact: isSectionVisible('contact', settings, contact, hasContactContent),
    }),
    []
  );

  const navItems = useMemo(() => {
    const items = [];
    if (visibility.hero) items.push({ id: 'hero', label: t('nav.home') });
    if (visibility.story) items.push({ id: 'story', label: t('nav.story') });
    if (visibility.gallery || visibility.status || visibility.projects) {
      const targetId = visibility.status
        ? 'status'
        : visibility.gallery
        ? 'gallery'
        : 'projects';
      items.push({ id: targetId, label: t('nav.progress') });
    }
    if (visibility.donate) items.push({ id: 'donate', label: t('nav.donate') });
    if (visibility.transparency) items.push({ id: 'transparency', label: t('nav.transparency') });
    if (visibility.contact) items.push({ id: 'contact', label: t('nav.contact') });
    return items;
  }, [visibility, t]);

  const handleSelectIntent = (intent) => {
    setSelectedIntent(intent);
    const donateEl = document.getElementById('donate');
    if (donateEl) {
      donateEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const currency = campaign.currency || settings.currency || 'ETB';
  const fallback = <SectionFallback label={t('common.loading')} />;

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal-ink">
      <Navbar campaign={campaign} contact={contact} navItems={navItems} />

      <main id="main-content" className="flex-1">
        {visibility.hero && <Hero campaign={campaign} settings={settings} galleryData={gallery} />}

        <OfficialLetters />

        {visibility.story && (
          <Suspense fallback={fallback}>
            <OurStory story={story} />
          </Suspense>
        )}

        {visibility.projects && (
          <ProjectBreakdown
            projectItems={projectItems}
            currency={currency}
            settings={settings}
            onSelectIntent={handleSelectIntent}
          />
        )}

        {visibility.status && (
          <Suspense fallback={fallback}>
            <CurrentStatus updatesData={updates} projectItems={projectItems} />
          </Suspense>
        )}

        {visibility.gallery && (
          <Suspense fallback={fallback}>
            <Gallery galleryData={gallery} />
          </Suspense>
        )}

        {visibility.sponsor && (
          <SponsorItem
            sponsorships={sponsorships}
            currency={currency}
            settings={settings}
            selectedIntentId={selectedIntent?.type === 'sponsorship' ? selectedIntent.id : null}
            onSelectIntent={handleSelectIntent}
          />
        )}

        {visibility.donate && (
          <HowToDonate
            payments={payments}
            settings={settings}
            selectedIntent={selectedIntent}
            onClearIntent={() => setSelectedIntent(null)}
          />
        )}

        {visibility.transparency && (
          <Suspense fallback={fallback}>
            <Transparency
              expensesData={expenses}
              projectItems={projectItems}
              committeeData={committee}
              currency={currency}
            />
          </Suspense>
        )}

        {visibility.donorWall && (
          <Suspense fallback={fallback}>
            <DonorWall donorsData={donors} settings={settings} currency={currency} />
          </Suspense>
        )}

        {visibility.contact && (
          <Suspense fallback={fallback}>
            <Contact contact={contact} campaign={campaign} committeeData={committee} />
          </Suspense>
        )}
      </main>

      <Footer campaign={campaign} contact={contact} settings={settings} navItems={navItems} />
      {visibility.donate && <MobileDonateBar campaign={campaign} />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

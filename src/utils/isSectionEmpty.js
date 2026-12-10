/**
 * Detects bracketed placeholder values such as "[DATE]", "[ACCOUNT NUMBER]",
 * or empty strings/arrays so unready sections can be hidden automatically.
 */
const PLACEHOLDER_REGEX = /^\[[^\]]+\]$/;

export function isPlaceholderValue(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length === 0 || PLACEHOLDER_REGEX.test(trimmed);
  }
  if (typeof value === 'number') {
    return !Number.isFinite(value);
  }
  if (Array.isArray(value)) {
    return value.length === 0 || value.every((item) => isPlaceholderValue(item));
  }
  if (typeof value === 'object') {
    const values = Object.values(value);
    return values.length === 0 || values.every((v) => isPlaceholderValue(v));
  }
  return false;
}

export function getLocalizedText(field, lang = 'en') {
  if (!field) return '';
  if (typeof field === 'string') {
    return isPlaceholderValue(field) ? '' : field;
  }
  if (typeof field === 'object') {
    const preferred = field[lang];
    if (typeof preferred === 'string' && !isPlaceholderValue(preferred)) {
      return preferred;
    }
    const fallback = field.en || field.am || '';
    return isPlaceholderValue(fallback) ? '' : fallback;
  }
  return '';
}

export function getVerifiedPaymentMethods(payments) {
  const local = Array.isArray(payments?.localMethods) ? payments.localMethods : [];
  return [...local]
    .filter(
      (m) =>
        m &&
        m.verified === true &&
        !isPlaceholderValue(m.accountNumber) &&
        !isPlaceholderValue(m.accountHolder)
    )
    .sort((a, b) => (a.displayOrder || 999) - (b.displayOrder || 999));
}

export function getVerifiedDiasporaMethods(payments) {
  if (!payments?.diaspora?.enabled) return [];
  const methods = Array.isArray(payments?.diaspora?.methods) ? payments.diaspora.methods : [];
  return methods.filter((m) => m && m.verified === true && !isPlaceholderValue(m.beneficiary));
}

export function hasStoryContent(story) {
  if (!story || story.isPlaceholder === true) return false;
  return (
    !isPlaceholderValue(story.history) ||
    !isPlaceholderValue(story.mission) ||
    !isPlaceholderValue(story.communityBenefits) ||
    !isPlaceholderValue(story.whySupport)
  );
}

export function hasProjectsContent(projectItems) {
  const items = Array.isArray(projectItems?.items) ? projectItems.items : [];
  return items.some((item) => item && !isPlaceholderValue(item.name));
}

export function hasStatusContent(updates) {
  if (!updates) return false;
  const hasVideo = !isPlaceholderValue(updates?.featuredWalkthrough?.youtubeId);
  const hasBeforeAfter =
    !isPlaceholderValue(updates?.beforeAfter?.beforeImage) &&
    !isPlaceholderValue(updates?.beforeAfter?.afterImage);
  const hasUpdates = Array.isArray(updates?.updates) && updates.updates.length > 0;
  return hasVideo || hasBeforeAfter || hasUpdates;
}

export function hasVideoSource(video) {
  if (!video || typeof video !== 'object') return false;
  return (
    !isPlaceholderValue(video.youtubeId) ||
    !isPlaceholderValue(video.tiktokUrl) ||
    !isPlaceholderValue(video.tiktokId) ||
    !isPlaceholderValue(video.videoUrl)
  );
}

export function hasGalleryContent(gallery) {
  if (!gallery) return false;
  const hasPhotos = Array.isArray(gallery.photos) && gallery.photos.length > 0;
  const hasVideos = Array.isArray(gallery.videos) && gallery.videos.some(hasVideoSource);
  const hasFeatured = !isPlaceholderValue(gallery.featuredVideoId);
  return hasPhotos || hasVideos || hasFeatured;
}

export function hasSponsorContent(sponsorships) {
  const items = Array.isArray(sponsorships?.items) ? sponsorships.items : [];
  return items.some((item) => item && !isPlaceholderValue(item.name) && Number(item.amount) > 0);
}

export function hasDonateContent(payments) {
  if (!payments) return false;
  const hasVerifiedLocal = getVerifiedPaymentMethods(payments).length > 0;
  const hasVerifiedDiaspora = getVerifiedDiasporaMethods(payments).length > 0;
  const hasSteps = Array.isArray(payments.verificationSteps) && payments.verificationSteps.length > 0;
  return hasVerifiedLocal || hasVerifiedDiaspora || hasSteps;
}

export function hasTransparencyContent(expensesData) {
  if (!expensesData) return false;
  const hasIncome = Number(expensesData.totalIncomeRecorded) > 0 || (expensesData.incomeRecords?.length || 0) > 0;
  const hasExpenses = Array.isArray(expensesData.expenses) && expensesData.expenses.length > 0;
  const hasDocs =
    !isPlaceholderValue(expensesData.documents?.committeeLetterImage) ||
    !isPlaceholderValue(expensesData.documents?.registrationDocumentImage);
  const hasReports = Array.isArray(expensesData.reports) && expensesData.reports.length > 0;
  return hasIncome || hasExpenses || hasDocs || hasReports;
}

export function hasDonorWallContent(donorsData) {
  const donors = Array.isArray(donorsData?.donors) ? donorsData.donors : [];
  return donors.some(
    (d) =>
      d &&
      (d.anonymous === true
        ? true
        : !isPlaceholderValue(d.displayName) || !isPlaceholderValue(d.name))
  );
}

export function hasContactContent(contact) {
  if (!contact) return false;
  return (
    !isPlaceholderValue(contact.address) ||
    !isPlaceholderValue(contact.phone) ||
    !isPlaceholderValue(contact.whatsapp) ||
    !isPlaceholderValue(contact.telegram) ||
    !isPlaceholderValue(contact.googleMapsUrl)
  );
}

export function isSectionVisible(sectionKey, settings, data, customHasContent) {
  if (settings?.sections && settings.sections[sectionKey] === false) {
    return false;
  }
  if (typeof customHasContent === 'function') {
    return customHasContent(data);
  }
  return !isPlaceholderValue(data);
}

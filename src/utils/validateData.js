/**
 * Validates campaign, project, sponsorship, and payment JSON structures.
 * Returns a list of human-readable warning strings for build/runtime checks.
 */
import { isPlaceholderValue } from './isSectionEmpty.js';

const VALID_PROJECT_STATUSES = new Set(['not_started', 'in_progress', 'completed']);

export function validateCampaignData({ campaign, projectItems, payments, sponsorships, settings }) {
  const warnings = [];

  if (!campaign || typeof campaign !== 'object') {
    warnings.push('campaign.json is missing or invalid.');
    return warnings;
  }

  if (Number(campaign.goal) < 0 || Number(campaign.raised) < 0) {
    warnings.push('Campaign goal and raised amounts must be non-negative.');
  }

  if (Number(campaign.goal) > 0 && Number(campaign.raised) > Number(campaign.goal)) {
    warnings.push('Campaign amount raised exceeds the fundraising goal.');
  }

  const items = projectItems?.items || [];
  for (const item of items) {
    if (!item.id) warnings.push('A project item is missing an id.');
    if (!VALID_PROJECT_STATUSES.has(item.status)) {
      warnings.push(`Project "${item.id}" has unexpected status "${item.status}".`);
    }
    if (Number(item.estimatedCost) < 0 || Number(item.amountRaised) < 0) {
      warnings.push(`Project "${item.id}" has negative financial values.`);
    }
  }

  const methods = payments?.localMethods || [];
  if (settings?.accountsVerified) {
    for (const method of methods) {
      if (method.verified && isPlaceholderValue(method.accountNumber)) {
        warnings.push(`Payment method "${method.id}" is marked verified but has a placeholder/empty account number.`);
      }
    }
  }

  const sponsorItems = sponsorships?.items || [];
  for (const sp of sponsorItems) {
    if (Number(sp.amount) <= 0) {
      warnings.push(`Sponsorship "${sp.id}" must have a positive amount.`);
    }
  }

  return warnings;
}

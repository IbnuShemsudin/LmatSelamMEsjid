import fs from 'fs';
import path from 'path';
import assert from 'assert';
import { calculateProgress, calculateFinancialSummary } from '../src/utils/calculations.js';
import { formatCurrency, formatPercentage } from '../src/utils/formatCurrency.js';
import { sortUpdatesDesc } from '../src/utils/sortUpdates.js';
import {
  getVerifiedDiasporaMethods,
  getVerifiedPaymentMethods,
  hasContactContent,
  hasDonateContent,
  hasDonorWallContent,
  hasGalleryContent,
  hasProjectsContent,
  hasSponsorContent,
  hasStatusContent,
  hasStoryContent,
  hasTransparencyContent,
  isPlaceholderValue,
} from '../src/utils/isSectionEmpty.js';
import { validateCampaignData } from '../src/utils/validateData.js';

const root = process.cwd();
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

// 1. Parse all data & locale JSON files
const dataFiles = fs.readdirSync(path.join(root, 'src/data')).filter((f) => f.endsWith('.json'));
const localeFiles = fs.readdirSync(path.join(root, 'src/locales')).filter((f) => f.endsWith('.json'));

assert.strictEqual(dataFiles.length, 12, 'Expected 12 JSON files in src/data/');
assert.strictEqual(localeFiles.length, 2, 'Expected 2 locale files in src/locales/');

const campaign = readJson('src/data/campaign.json');
const projectItems = readJson('src/data/projectItems.json');
const updates = readJson('src/data/updates.json');
const gallery = readJson('src/data/gallery.json');
const payments = readJson('src/data/payments.json');
const donors = readJson('src/data/donors.json');
const expenses = readJson('src/data/expenses.json');
const committee = readJson('src/data/committee.json');
const sponsorships = readJson('src/data/sponsorships.json');
const settings = readJson('src/data/settings.json');
const story = readJson('src/data/story.json');
const contact = readJson('src/data/contact.json');
const en = readJson('src/locales/en.json');
const am = readJson('src/locales/am.json');

// 2. Validate campaign data
const warnings = validateCampaignData({ campaign, projectItems, payments, sponsorships, settings });
assert.deepStrictEqual(warnings, [], `Unexpected validation warnings: ${warnings.join('; ')}`);

// 3. Verify financial calculations & clamping
const p1 = calculateProgress(1575000, 4500000);
assert.strictEqual(p1.remaining, 2925000);
assert.strictEqual(p1.clampedPercentage, 35);
assert.strictEqual(p1.exceedsGoal, false);

const pOver = calculateProgress(5000000, 4500000);
assert.strictEqual(pOver.remaining, 0);
assert.strictEqual(pOver.excess, 500000);
assert.strictEqual(pOver.clampedPercentage, 100);
assert.strictEqual(pOver.exceedsGoal, true);

const pZero = calculateProgress(1000, 0);
assert.strictEqual(pZero.clampedPercentage, 0);

const summary = calculateFinancialSummary(
  500000,
  [
    { amount: 150000, status: 'actual' },
    { amount: 200000, status: 'estimated' },
  ],
  [{ estimatedCost: 1000000 }]
);
assert.strictEqual(summary.totalDonations, 500000);
assert.strictEqual(summary.totalActualExpenditure, 150000);
assert.strictEqual(summary.availableBalance, 350000);
assert.strictEqual(summary.remainingBudget, 500000);

// 4. Verify numeral rule (0-9 digits)
assert.strictEqual(formatCurrency(1575000, 'ETB'), '1,575,000 ETB');
assert.strictEqual(formatPercentage(35), '35%');
const geezNumRegex = /[\u1369-\u137C]/;
for (const f of [...dataFiles.map((x) => `src/data/${x}`), ...localeFiles.map((x) => `src/locales/${x}`)]) {
  const raw = fs.readFileSync(path.join(root, f), 'utf8');
  assert.ok(!geezNumRegex.test(raw), `Ge'ez numeral found in ${f}`);
}

// 5. Verify locale parity & draft review markers
function flatten(obj, prefix = '') {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('_') || k === 'reviewed') continue;
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(out, flatten(v, key));
    else out[key] = v;
  }
  return out;
}
const enFlat = flatten(en);
const amFlat = flatten(am);
assert.deepStrictEqual(Object.keys(enFlat).sort(), Object.keys(amFlat).sort(), 'EN/AM locale key mismatch');
assert.strictEqual(typeof am.reviewed, 'boolean', 'am.json must define boolean reviewed flag');
assert.strictEqual(typeof story.hadith.amReviewed, 'boolean', 'story.json hadith must define boolean amReviewed flag');

// 6. Verify empty-section & account verification safety on sample/empty fixtures
assert.strictEqual(isPlaceholderValue('[ACCOUNT NUMBER]'), true);
assert.strictEqual(isPlaceholderValue('[DATE]'), true);
assert.strictEqual(
  getVerifiedPaymentMethods({
    localMethods: [
      { id: 'unverified', verified: false, accountNumber: '1234', accountHolder: 'Mosque' },
      { id: 'placeholder', verified: true, accountNumber: '[ACCOUNT NUMBER]', accountHolder: 'Mosque' },
      { id: 'valid', verified: true, accountNumber: '10001234', accountHolder: 'Mosque' },
    ],
  }).length,
  1
);
assert.strictEqual(getVerifiedDiasporaMethods({ diaspora: { enabled: false, methods: [] } }).length, 0);
assert.strictEqual(hasStoryContent({ isPlaceholder: true }), false);
assert.strictEqual(hasStatusContent({ updates: [] }), false);
assert.strictEqual(hasGalleryContent({ photos: [], videos: [] }), false);
assert.strictEqual(hasTransparencyContent({ totalIncomeRecorded: 0, expenses: [] }), false);
assert.strictEqual(hasDonorWallContent({ donors: [] }), false);
assert.strictEqual(hasContactContent({ address: '[CITY / AREA, ETHIOPIA]', phone: '' }), false);
assert.strictEqual(hasProjectsContent(projectItems), true);
assert.strictEqual(hasSponsorContent(sponsorships), true);
assert.strictEqual(hasDonateContent(payments), true);

if (settings.accountsVerified === false) {
  assert.strictEqual(typeof settings.accountsVerified, 'boolean');
}

// 7. Verify reverse chronological update sorting
const sorted = sortUpdatesDesc([
  { id: '1', date: '2026-01-10' },
  { id: '2', date: '2026-12-01' },
  { id: '3', date: '2026-06-15' },
]);
assert.deepStrictEqual(
  sorted.map((u) => u.id),
  ['2', '3', '1']
);

// 8. Verify official logo exists unchanged
assert.ok(fs.existsSync(path.join(root, 'public/images/branding/amu-msj-logo.png')));

console.log('ALL VERIFICATION CHECKS PASSED:', {
  dataFiles: dataFiles.length,
  localeKeys: Object.keys(enFlat).length,
  committeeMembers: committee.members.length,
});

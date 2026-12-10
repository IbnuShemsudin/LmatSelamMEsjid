# AMU MSJ Main Campus — Mosque Construction Fundraising Website

A bilingual (**English / አማርኛ**) mosque construction fundraising and financial transparency website built for the **AMU MSJ Main Campus** mosque community in Ethiopia.

> **Important Note for Committee Editors:** This website has no backend or database. Every piece of campaign information lives in simple JSON files inside `src/data/`. Whenever you edit a JSON file, you must **commit and push** (or rebuild and redeploy) for the live website to update.

---

## 1. Project Overview

This website helps local Ethiopian community members and the Ethiopian diaspora:
- Track overall fundraising progress in ETB (goal, raised, remaining, and percentage completed).
- Inspect each remaining construction requirement (women's prayer hall, men's and women's toilets, wudu facilities, flooring, doors and windows, electrical, plumbing, and approved works).
- Follow construction progress through dated updates, a before-and-after comparison slider, a YouTube walkthrough facade, and a filterable photo/video gallery.
- Sponsor specific construction items or donate safely through committee-verified Ethiopian and diaspora payment channels.
- Review transparent income, expenditure, official committee authorization letters, and donor recognition records.

## 2. Technology Stack

- **React 18** + **Vite** (fast static build for low-bandwidth mobile connections)
- **Tailwind CSS** (responsive mobile-first styling, emerald/gold/ivory design system)
- **Lucide React** (lightweight icons)
- **React Context API** (bilingual `EN | አማርኛ` switching without page reloads)
- **Static JSON Content Files** (`src/data/*.json`) + **Locale Files** (`src/locales/en.json`, `src/locales/am.json`)
- **Hosting:** Ready for free deployment on **Vercel** (`vercel.json`) or **Netlify** (`netlify.toml`)

## 3. Installation

1. Install **Node.js** (version 18 or newer) from [nodejs.org](https://nodejs.org/).
2. Open a terminal inside the `mosque-fundraising` folder.
3. Install dependencies:
   ```bash
   npm install
   ```

## 4. Running Locally

Start the local development server:
```bash
npm run dev
```
Open the URL printed in the terminal (usually `http://localhost:5173`).

To run automated data, calculation, locale, and empty-section checks:
```bash
npm run verify
```

To build the production site (what Vercel/Netlify deploys):
```bash
npm run build
```

## 5. Folder Structure

```text
mosque-fundraising/
├── public/
│   └── images/
│       ├── branding/     # Official AMU MSJ Main Campus logo (amu-msj-logo.png) & favicon
│       ├── mosque/       # Hero photo (compressed WebP, ~100–150 KB)
│       ├── documents/    # Committee authorization letter & mosque registration images
│       └── payments/     # Payment service logos (cbe.png, telebirr.png, cbe-birr.png) & QR codes
├── src/
│   ├── components/       # Reusable UI blocks (Navbar, Footer, ProgressCard, Lightbox, etc.)
│   ├── sections/         # Page sections (Hero, OurStory, ProjectBreakdown, CurrentStatus, Gallery, etc.)
│   ├── context/          # LanguageContext.jsx (English / Amharic state)
│   ├── hooks/            # useLanguage, useLazyLoad, useCopyToClipboard, useReducedMotion
│   ├── utils/            # Calculations, currency formatting, update sorting, validation, empty-section rules
│   ├── data/             # Editable JSON files (all campaign content)
│   └── locales/          # UI interface translations (en.json, am.json)
├── scripts/verify.mjs    # Automated validation checks
├── vercel.json           # Vercel deployment configuration
└── netlify.toml          # Netlify deployment configuration
```

---

## 6. How to Change the Fundraising Goal

Open `src/data/campaign.json` and update `"goal"` (numbers only, no commas or currency symbols):
```json
"goal": 4500000
```
Once the committee confirms official numbers, also set `"isSampleData": false` and update `"mosqueName"`, `"location"`, `"launchDate"`, and `"lastUpdated"`.

## 7. How to Update the Amount Raised

Open `src/data/campaign.json` and change `"raised"` and `"lastUpdated"`:
```json
"raised": 1850000,
"lastUpdated": "2026-12-15"
```
Remaining amount and completion percentage are calculated automatically—never enter calculated totals manually. Update matching item totals in `src/data/projectItems.json` if needed.

## 8. How to Add a Construction Project

Open `src/data/projectItems.json` and add an object inside `"items"`:
- `"id"`: short unique slug (e.g., `"roof-insulation"`)
- `"name"` and `"description"`: fill in both `"en"` and `"am"`
- `"estimatedCost"` and `"amountRaised"`: numbers in ETB
- `"status"`: one of `"not_started"`, `"in_progress"`, or `"completed"`
- `"photos"`: array of `{ "thumbnailUrl", "largeUrl", "alt": { "en", "am" }, "caption": { "en", "am" } }`

## 9. How to Upload Construction Photos (and Update `gallery.json`)

**Never commit hundreds of raw phone photos (3–6 MB each) to Git.** Keep the repository light:
1. Compress photos first (for example using [Squoosh](https://squoosh.app/)) or upload them to a free **Cloudinary** account.
2. Name files consistently by date so they stay organized, for example:
   `2026-12-womens-hall-foundation-01.webp`
3. Prepare **two sizes** for every photo (Cloudinary can generate both automatically from a single upload):
   - **Thumbnail (`thumbnailUrl`)**: ~400 px wide (20–40 KB) for fast grid loading on mobile data.
   - **Large (`largeUrl`)**: ~1400 px wide (150–300 KB) loaded only when a visitor opens the Lightbox.
4. Open `src/data/gallery.json`:
   - Edit or add albums inside `"albums"` (`id`, `name.en`, `name.am`).
   - Add each photo to `"photos"` with its `id`, `albumId`, `thumbnailUrl`, `largeUrl`, `date` (e.g., `"2026-12-10"`), `alt` (`en` and `am`), and a short dated `caption` (`en` and `am`).
5. For the **Hero photograph**, compress one WebP photo (~100–150 KB), place it in `public/images/mosque/hero.webp` (or host on Cloudinary), and set `"heroImage": "/images/mosque/hero.webp"` in `src/data/campaign.json`.

## 10. How to Publish a New Construction Update

Open `src/data/updates.json` and add an entry to `"updates"` (the website automatically sorts newest updates first by `"date"`):
```json
{
  "id": "update-2026-12-15",
  "date": "2026-12-15",
  "title": { "en": "Wudu area tiling completed", "am": "..." },
  "caption": { "en": "Plumbing lines tested and non-slip tiles installed.", "am": "..." },
  "projectId": "wudu-facilities",
  "images": [],
  "youtubeId": ""
}
```
You can also set `"featuredWalkthrough"` and `"beforeAfter"` (`beforeImage`, `afterImage`) in the same file.

## 11. How to Add a YouTube Video

1. Upload your short clip (30 seconds to 2 minutes, 720p) to YouTube (Public or Unlisted) and add it to one campaign playlist.
2. Copy only the **Video ID** from the YouTube URL:
   - In `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, the ID is `dQw4w9WgXcQ`.
   - In `https://youtu.be/dQw4w9WgXcQ`, the ID is `dQw4w9WgXcQ`.
3. Paste that ID into:
   - `src/data/campaign.json` -> `"featuredVideoId"` (shows the **Watch Our Story** button in the Hero)
   - `src/data/updates.json` -> `"featuredWalkthrough.youtubeId"` or inside an update's `"youtubeId"`
   - `src/data/gallery.json` -> `"featuredVideoId"`, `"videos"` array, and `"playlistUrl"`

The website uses a lightweight thumbnail facade—YouTube iframes load only after a visitor clicks Play.

## 12. How to Change Payment Accounts Safely

1. **Never enter personal accounts.** Only list official mosque-owned accounts confirmed in writing by the committee.
2. Open `src/data/payments.json`.
3. For each verified service (CBE, Telebirr, CBE Birr), replace `"accountHolder"`, `"accountNumber"`, and `"instructions"`, and set `"verified": true` **only for accounts that are confirmed**. Any card with `"verified": false` or a bracketed placeholder stays hidden automatically.
4. For international/diaspora channels, update `"diaspora"` (`"enabled": true`, and add verified entries to `"methods"`).

## 13. How to Add Donors

Open `src/data/donors.json` and add entries to `"donors"`:
```json
{
  "id": "donor-001",
  "displayName": { "en": "Abebe Kebede", "am": "አበበ ከበደ" },
  "anonymous": false,
  "amount": 5000,
  "date": "2026-12-12",
  "showAmount": false
}
```
- Never include phone numbers, bank references, or private details.
- Set `"anonymous": true` to display **"Anonymous Donor"**.
- Donation amounts appear only when **both** `donor.showAmount` and `settings.json -> "showDonorAmounts"` are `true`.

## 14. How to Update Financial Reports

Open `src/data/expenses.json`:
- Update `"lastReportDate"` and add verified income entries to `"incomeRecords"` (or `"totalIncomeRecorded"`).
- Add expenditures to `"expenses"` with `"status": "actual"` for money already spent (with `"documentRef"` receipt/voucher number) or `"status": "estimated"` for projections.
- Add compressed scans of the committee authorization letter and registration document to `public/images/documents/` and link them in `"documents.committeeLetterImage"` and `"documents.registrationDocumentImage"`.

## 15. How to Update Committee Information

Open `src/data/committee.json` and add verified members inside `"members"` (`id`, `name`, `role`, and optional public `phone`). Also update `src/data/contact.json` with verified physical address, phone, WhatsApp, Telegram, `googleMapsUrl`, and optional `googleMapsEmbedUrl`.

## 16. How to Translate Content into Amharic

- **Content data (`src/data/*.json`):** Every text field supports `{ "en": "...", "am": "..." }`.
- **Interface labels:** Edit `src/locales/am.json`.
- **Numeral Rule:** Always keep standard digits (`0–9`) for all money amounts, account numbers, phone numbers, percentages, and dates in both English and Amharic so donors can read and copy them accurately.

## 17. How to Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in at [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Select the repository, set **Root Directory** to `mosque-fundraising` (if the repo contains the outer folder), confirm **Framework Preset: Vite**, **Build Command: `npm run build`**, **Output Directory: `dist`**, and click **Deploy**.
4. Every future push to `main` automatically rebuilds and updates the live site.

## 18. How to Deploy to Netlify

1. Push this project to GitHub.
2. Sign in at [netlify.com](https://netlify.com) and click **Add new site → Import an existing project**.
3. Connect the repository; `netlify.toml` automatically configures `npm run build` and publish directory `dist`.
4. Click **Deploy site**. Future pushes to `main` redeploy automatically.

## 19. Feature Visibility & Empty-Section Auto-Hiding

- **Manual switches (`src/data/settings.json`):** Under `"sections"`, set any section (`"hero"`, `"story"`, `"projects"`, `"status"`, `"gallery"`, `"sponsor"`, `"donate"`, `"transparency"`, `"donorWall"`, `"contact"`) to `false` to hide it.
- **Automatic hiding:** Even when set to `true`, any section whose JSON data is empty or still contains only bracketed placeholders like `[ACCOUNT NUMBER]` or `[DATE]` is hidden automatically—along with its Navbar and Footer links—so unfinished placeholders never appear on the live site.

## 20. Switching On `accountsVerified`

In `src/data/settings.json`, `"accountsVerified"` defaults to `false`.
Only after the mosque committee confirms all account numbers and account holder names **in writing**, change:
```json
"accountsVerified": true
```
This displays the official authorization statement in the **How to Donate** section.

## 21. Reviewing Amharic Text & Marking It Reviewed

All AI-drafted Amharic text is marked as unreviewed draft content:
- In `src/locales/am.json`: `"reviewed": false`
- In `src/data/story.json`: `"hadith.amReviewed": false` (the Amharic Hadith stays hidden until an authentic translation is entered and reviewed by a knowledgeable person)

Before launch, ask a native Amharic speaker (and a knowledgeable person for the Hadith) to review and correct all Amharic text, then set `"reviewed": true` in `src/locales/am.json` and `"amReviewed": true` in `src/data/story.json`.

---

## Committee Maintenance Routine & Pre-Launch Checklist

### Routine After Launch
1. Compress new photos, upload to Cloudinary, and copy both thumbnail (`~400px`) and large (`~1400px`) links.
2. Upload short videos to YouTube and copy the Video ID.
3. Add dated entries with English and Amharic captions to `updates.json` and `gallery.json`.
4. When donations or expenses occur, update `campaign.json`, `projectItems.json`, and `expenses.json`.
5. Run `npm run verify && npm run build`, then commit and push. Vercel/Netlify redeploys within minutes.
6. Check the live site on a mobile phone in both English and Amharic.

### Pre-Launch Checklist
- [ ] Committee has confirmed all account numbers and account holder names in writing.
- [ ] `"accountsVerified"` in `src/data/settings.json` is set to `true` only after written confirmation.
- [ ] Native Amharic speaker has reviewed all Amharic text (`am.json` `"reviewed": true`) and the Hadith translation (`story.json` `"amReviewed": true`).
- [ ] Every sample/placeholder value is replaced with verified committee data, or its section is hidden.
- [ ] Hero uses a real, compressed WebP photograph of the mosque or construction site (`campaign.json` -> `"heroImage"`).
- [ ] Tested on small mobile screens (`360px` / `390px`), on slow data, and in both English and Amharic.
- [ ] Shared with a small test group first and feedback addressed before public launch.

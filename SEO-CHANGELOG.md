# SEO Changelog - Medical Malpractice Lawyer Directory

This log tracks all SEO updates made to https://medicalmalpracticelawyernearme.com/ by phase, documenting URL targets, before/after metadata, content changes, and target search queries.

---

## Phase 1: Missouri Page Optimization (2026-11-27)

### Target URL
* **URL**: https://medicalmalpracticelawyernearme.com/missouri/

### Target Queries
* `medical malpractice attorneys`
* `medical malpractice attorney`
* `medical malpractice lawyers`
* `missouri medical malpractice lawyers & attorneys`

### Metadata Changes
* **Title**:
  * *Old*: `Best Medical Malpractice Lawyers in Missouri - Find Expert Attorneys` (68 chars)
  * *New*: `Missouri Medical Malpractice Lawyers & Attorneys` (48 chars)
* **H1**:
  * *Old*: `Best Medical Malpractice Lawyers in Missouri`
  * *New*: `Best Medical Malpractice Lawyers & Attorneys in Missouri`
* **Meta Description**:
  * *Old*: `Find top-rated medical malpractice lawyers in Missouri. 188 verified attorneys with 4.6 average rating.` (103 chars)
  * *New*: `Find 188 verified medical malpractice attorneys in Missouri, including Kansas City and St. Louis. Compare ratings, reviews, and free consultations.` (147 chars)

### Content Changes
* **Intro Content**: Added the word "attorney" naturally into the content section intro paragraph:
  * *Old*: "Find experienced medical malpractice lawyers in Missouri. Our directory features verified attorneys across the state who specialize in medical negligence, hospital malpractice, surgical errors, and misdiagnosis cases."
  * *New*: "Find experienced medical malpractice lawyers in Missouri. Working with a qualified medical malpractice attorney helps protect your legal rights and ensures strict compliance with state filing rules. Our directory features verified attorneys across the state who specialize in medical negligence, hospital malpractice, surgical errors, and misdiagnosis cases."
* **H2 Heading**: Added "Attorney" naturally into existing H2:
  * *Old*: `Finding the Right Medical Malpractice Lawyer in Missouri`
  * *New*: `Finding the Right Medical Malpractice Attorney in Missouri`
* **Architecture**: Implemented structured page-level override system in `src/data/seo-overrides.ts` and connected `src/pages/[state].astro`.

---

## Phase 2: Homepage Becomes a Real Hub (2026-11-27)

### Target URL
* **URL**: https://medicalmalpracticelawyernearme.com/

### Target Queries
* `medical malpractice lawyers near me`
* `medical malpractice attorneys near me`
* `malpractice lawyers near me`
* `medical malpractice attorney near me`

### Metadata Changes
* **Title**:
  * *Old*: `Medical Malpractice Lawyer Near Me - Find Best Attorneys in USA` (63 chars)
  * *New*: `Medical Malpractice Lawyers & Attorneys Near Me` (47 chars)
* **H1**:
  * *Old*: `Find the Best Medical Malpractice Lawyers Near You`
  * *New*: `Medical Malpractice Lawyers Near Me`
* **Meta Description**:
  * *Old*: `Find the best medical malpractice lawyers near you in the USA. Expert attorneys with verified credentials and client reviews.` (125 chars)
  * *New*: `Find 8,928 verified medical malpractice lawyers and attorneys across all 50 states. Compare local ratings, client reviews, and free consultations near you.` (155 chars)

### Content & Structural Changes
* **Directory Intro Section**: Added a 180-word introductory guide explaining what the directory is, how to locate local representation by state or city, and key criteria for choosing legal representation.
* **Popular Cities Block**: Updated to prominent city listings including Albuquerque, NM (`/new-mexico/albuquerque/`) and Riverside, CA (`/california/riverside/`).
* **State Directory**: Linked all 50 states with varied natural anchor texts (e.g., "Missouri Medical Malpractice Lawyers", "Medical Malpractice Attorneys in South Carolina", "Tennessee Malpractice Lawyers & Attorneys").
* **How Medical Malpractice Cases Work**: Added a 243-word educational section covering medical negligence standards, records review, pre-suit requirements, discovery, and recoverable economic/non-economic damages.
* **FAQ Section**: Added 5 comprehensive FAQ items answering common patient queries regarding negligence criteria, statutes of limitations, contingency fee arrangements, and preparation for first consultations.
* **Structured Data**: Implemented valid JSON-LD `FAQPage` schema on the homepage.

---

## Phase 3: "Attorney" Wording on State and City Templates - Test Group (2026-11-27)

### Target URLs (Test Group Only)
* https://medicalmalpracticelawyernearme.com/south-carolina/
* https://medicalmalpracticelawyernearme.com/new-mexico/
* https://medicalmalpracticelawyernearme.com/new-mexico/albuquerque/
* https://medicalmalpracticelawyernearme.com/tennessee/
* https://medicalmalpracticelawyernearme.com/nevada/
*(Missouri excluded from template rollout as it operates on its dedicated Phase 1 override)*

### Target Queries
* `medical malpractice attorney`
* `medical malpractice attorneys`
* `medical malpractice lawyer`
* `medical malpractice lawyers`

### Metadata Changes
* **South Carolina**:
  * *Old Title*: `Best Medical Malpractice Lawyers in South Carolina - Find Expert Attorneys` (74 chars)
  * *New Title*: `South Carolina Medical Malpractice Lawyers & Attorneys` (54 chars)
* **New Mexico**:
  * *Old Title*: `Best Medical Malpractice Lawyers in New Mexico - Find Expert Attorneys` (70 chars)
  * *New Title*: `New Mexico Medical Malpractice Lawyers & Attorneys` (50 chars)
* **Albuquerque, NM**:
  * *Old Title*: `Medical Malpractice Lawyers in Albuquerque, New Mexico - Find Expert Attorneys` (78 chars)
  * *New Title*: `Albuquerque, NM Medical Malpractice Lawyers & Attorneys` (55 chars)
* **Tennessee**:
  * *Old Title*: `Best Medical Malpractice Lawyers in Tennessee - Find Expert Attorneys` (69 chars)
  * *New Title*: `Tennessee Medical Malpractice Lawyers & Attorneys` (49 chars)
* **Nevada**:
  * *Old Title*: `Best Medical Malpractice Lawyers in Nevada - Find Expert Attorneys` (66 chars)
  * *New Title*: `Nevada Medical Malpractice Lawyers & Attorneys` (46 chars)

### Template & Heading Changes
* **H2 Heading (State Template)**: Added "attorney" phrasing:
  * *Old*: `Top Medical Malpractice Lawyers in {State}`
  * *New*: `Top Medical Malpractice Lawyers & Attorneys in {State}`
* **H2 Heading (City Template)**: Added "attorney" phrasing:
  * *Old*: `All Medical Malpractice Lawyers in {City}`
  * *New*: `All Medical Malpractice Lawyers & Attorneys in {City}`
* **Intro Content**: Template subtitle and intro updated to incorporate "lawyers and attorneys" naturally.
* **Architecture**: Configured `ENABLE_ALL_ATTORNEY_TITLES` in `src/data/seo-config.ts` (defaults to `false`), activating only for the allowlist test group with fallback length truncation logic ensuring all titles stay under 60 characters. Can be toggled site-wide in one line.

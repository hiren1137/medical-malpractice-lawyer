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

---

## Phase 4: Local Content for "Near Me" Pages (2026-11-28)

### Target URLs
* https://medicalmalpracticelawyernearme.com/south-carolina/
* https://medicalmalpracticelawyernearme.com/new-mexico/albuquerque/

### Target Queries
* **South Carolina**: `medical malpractice lawyer near me`, `medical malpractice attorney near me`, `malpractice lawyer near me`, `negligence lawyer`, `negligence attorney`, `medical negligence lawyer`
* **Albuquerque**: `medical malpractice lawyer near me`, `medical malpractice attorney near me`, `malpractice attorney`, `albuquerque malpractice lawyer`

### Content & Section Additions

#### 1. South Carolina (`/south-carolina/`)
* **Local Intro (179 words)**: Details coverage across 172 verified attorneys in 15 South Carolina cities (Columbia, Charleston, Greenville, Spartanburg, Rock Hill, Myrtle Beach), major regional hospital systems (Prisma Health, MUSC Health, Roper St. Francis), and selection criteria.
* **H2 Section**: `South Carolina Medical Negligence Lawyers`:
  * Explains medical negligence in accessible terms.
  * Provides everyday examples of misdiagnosis/delayed diagnosis, surgical errors, medication mistakes, and birth injuries.
* **H2 Section**: `South Carolina Medical Malpractice Laws`:
  * Filing deadline / Statute of Limitations under S.C. Code Ann. § 15-3-545 (3-year statute of limitations, 6-year statute of repose).
  * Pre-suit filing rules under S.C. Code Ann. § 15-79-125 & § 15-36-100 (Notice of Intent to File Suit and mandatory expert witness affidavit with pre-litigation mediation).
  * Statutory damage caps under S.C. Code Ann. § 15-32-220 ($350,000 non-economic damages cap per provider, $1.05M total aggregate cap; exceptions for gross negligence/fraud).
* **FAQ Section & Schema**: 4 state-specific FAQs with valid JSON-LD `FAQPage` schema.
* **Sources Cited**:
  * S.C. Code Ann. § 15-3-545: https://www.scstatehouse.gov/code/t15c003.php
  * S.C. Code Ann. § 15-79-125 & § 15-36-100: https://www.scstatehouse.gov/code/t15c079.php
  * S.C. Code Ann. § 15-32-220: https://www.scstatehouse.gov/code/t15c032.php

#### 2. Albuquerque, NM (`/new-mexico/albuquerque/`)
* **Local Intro (179 words)**: Details 13 verified attorneys covering Albuquerque and Bernalillo County, adjacent communities (Rio Rancho, Los Lunas, Santa Fe), and hospital networks (UNM Hospital, Presbyterian Healthcare Services, Lovelace Health System).
* **H2 Section**: `New Mexico Medical Malpractice Laws`:
  * Statute of limitations under N.M. Stat. Ann. § 41-5-13 (3-year occurrence rule from date of act for qualified healthcare providers; minors under 6 have until 9th birthday).
  * Pre-suit panel requirement under N.M. Stat. Ann. § 41-5-14 & § 41-5-15 (mandatory review by New Mexico Medical Review Commission before court filing).
  * Statutory recovery caps under N.M. Stat. Ann. § 41-5-6 ($1M cap for independent providers, scaled to $4M in 2026 for hospitals; past/future medical care expenses exempt and paid via Patient's Compensation Fund).
* **H2 Section**: `Courts and Nearby Areas`:
  * Identifies Bernalillo County, the Second Judicial District Court (state trial court), and the U.S. District Court for the District of New Mexico (federal court).
  * Lists regional communities served: Rio Rancho, Corrales, Los Lunas, Belen, Bernalillo, South Valley, Santa Fe, Gallup, Grants, Socorro.
* **FAQ Section & Schema**: 4 local FAQs with valid JSON-LD `FAQPage` schema.
* **Sources Cited**:
  * N.M. Stat. Ann. § 41-5-13, § 41-5-14, § 41-5-6: https://nmonesource.com/nmos/nmsa/en/item/4397/index.do

---

## Phase 5: Other Practice Areas on City Pages (2026-11-28)

### Target URLs
* https://medicalmalpracticelawyernearme.com/california/riverside/
* https://medicalmalpracticelawyernearme.com/louisiana/lake-charles/
* https://medicalmalpracticelawyernearme.com/florida/orlando/

### Target Queries
* **Riverside**: `riverside wrongful death lawyer`, `riverside wrongful death attorney`
* **Lake Charles**: `lake charles personal injury lawyer`
* **Orlando**: `orlando personal injury lawyer`, `orlando personal injury attorney`, `orlando personal injury lawyers`

### Metadata Changes
* *Title & H1*: Unchanged per explicit requirement.

### Content Changes
* **Riverside, CA (155 words)**:
  * Added H2: `Wrongful Death Claims From Medical Errors in Riverside`.
  * Connects medical malpractice to wrongful death claims under California CCP provisions and MICRA rules for fatal medical errors, surgical trauma, and hospital neglect.
* **Lake Charles, LA (139 words)**:
  * Added H2: `Personal Injury and Medical Malpractice Lawyers in Lake Charles`.
  * Explains that medical malpractice is a specialized subset of personal injury, highlighting dual-practice litigation experience in Calcasieu Parish and Louisiana medical review panels.
* **Orlando, FL (140 words)**:
  * Added H2: `Personal Injury and Medical Malpractice Lawyers in Orlando`.
  * Explains the connection between general personal injury and clinical negligence, highlighting Orange County litigation, independent medical expert collaboration, and Florida Chapter 766 pre-suit mandates.
* **Listing Tags Note**: Scraped listing data does not contain individual practice area arrays (only single `category` field); per requirement, practice area tags were skipped.

---

## Phase 6: Short-Query H2s on Tennessee and New Mexico (2026-11-28)

### Target URLs
* https://medicalmalpracticelawyernearme.com/tennessee/
* https://medicalmalpracticelawyernearme.com/new-mexico/

### Target Queries
* **Tennessee**: `malpractice attorney`, `malpractice lawyer`
* **New Mexico**: `malpractice lawyer near me`

### Heading Changes
* **Tennessee (`/tennessee/`)**:
  * Renamed H2:
    * *Old*: `Popular Cities in Tennessee`
    * *New*: `Malpractice Attorneys in Tennessee by City`
  * Targets short-form "malpractice attorney" queries while preserving all underlying city cards and crawlable links.
* **New Mexico (`/new-mexico/`)**:
  * Renamed H2:
    * *Old*: `Finding the Right Medical Malpractice Lawyer in New Mexico`
    * *New*: `Find a Malpractice Lawyer Near You in New Mexico`
  * Targets high-impression short query "malpractice lawyer near me" while keeping all statutory and descriptive content intact.

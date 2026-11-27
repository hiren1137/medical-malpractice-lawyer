// SEO Overrides system for programmatic directory pages
// Keyed by canonical URL pathname (e.g., "/missouri/", "/new-mexico/albuquerque/")

export interface ExtraSection {
  title: string;
  level?: 'h2' | 'h3';
  paragraphs?: string[];
  contentHtml?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PageOverride {
  title?: string;
  metaDescription?: string;
  h1?: string;
  heroSubtitle?: string;
  introContent?: string;
  h2Overrides?: Record<string, string>;
  extraSections?: ExtraSection[];
  faqs?: FAQItem[];
}

export const seoOverrides: Record<string, PageOverride> = {
  '/missouri/': {
    title: 'Missouri Medical Malpractice Lawyers & Attorneys',
    h1: 'Best Medical Malpractice Lawyers & Attorneys in Missouri',
    metaDescription: 'Find 188 verified medical malpractice attorneys in Missouri, including Kansas City and St. Louis. Compare ratings, reviews, and free consultations.',
    introContent: 'Find experienced medical malpractice lawyers in Missouri. Working with a qualified medical malpractice attorney helps protect your legal rights and ensures strict compliance with state filing rules. Our directory features verified attorneys across the state who specialize in medical negligence, hospital malpractice, surgical errors, and misdiagnosis cases.',
    h2Overrides: {
      'Finding the Right Medical Malpractice Lawyer in Missouri': 'Finding the Right Medical Malpractice Attorney in Missouri',
    },
  },
};

export function getSeoOverride(pathname: string): PageOverride | undefined {
  // Normalize pathname to ensure trailing slash
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return seoOverrides[normalized];
}

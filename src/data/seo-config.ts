// SEO Configuration for Site-Wide Rollouts and Test Groups

// Global toggle: Set to true to roll out "Attorney" title pattern and H2/intro updates site-wide.
export const ENABLE_ALL_ATTORNEY_TITLES = false;

// Test group allowlist for Phase 3
export const ATTORNEY_TEST_GROUP = new Set([
  '/south-carolina/',
  '/new-mexico/',
  '/new-mexico/albuquerque/',
  '/tennessee/',
  '/nevada/',
]);

export function isInAttorneyTestGroup(canonicalPath: string): boolean {
  // Missouri is handled via its dedicated page-level override
  if (canonicalPath === '/missouri/') {
    return false;
  }
  if (ENABLE_ALL_ATTORNEY_TITLES) {
    return true;
  }
  return ATTORNEY_TEST_GROUP.has(canonicalPath);
}

// US State abbreviations map for short city titles
export const STATE_ABBRS: Record<string, string> = {
  'alabama': 'AL', 'alaska': 'AK', 'arizona': 'AZ', 'arkansas': 'AR', 'california': 'CA',
  'colorado': 'CO', 'connecticut': 'CT', 'delaware': 'DE', 'florida': 'FL', 'georgia': 'GA',
  'hawaii': 'HI', 'idaho': 'ID', 'illinois': 'IL', 'indiana': 'IN', 'iowa': 'IA',
  'kansas': 'KS', 'kentucky': 'KY', 'louisiana': 'LA', 'maine': 'ME', 'maryland': 'MD',
  'massachusetts': 'MA', 'michigan': 'MI', 'minnesota': 'MN', 'mississippi': 'MS', 'missouri': 'MO',
  'montana': 'MT', 'nebraska': 'NE', 'nevada': 'NV', 'new-hampshire': 'NH', 'new-jersey': 'NJ',
  'new-mexico': 'NM', 'new-york': 'NY', 'north-carolina': 'NC', 'north-dakota': 'ND', 'ohio': 'OH',
  'oklahoma': 'OK', 'oregon': 'OR', 'pennsylvania': 'PA', 'rhode-island': 'RI', 'south-carolina': 'SC',
  'south-dakota': 'SD', 'tennessee': 'TN', 'texas': 'TX', 'utah': 'UT', 'vermont': 'VT',
  'virginia': 'VA', 'washington': 'WA', 'west-virginia': 'WV', 'wisconsin': 'WI', 'wyoming': 'WY'
};

export function getStateAbbr(stateSlug: string): string {
  return STATE_ABBRS[stateSlug.toLowerCase()] || stateSlug.toUpperCase();
}

// Generate state title with length checking (< 60 chars)
export function getStateTitle(stateName: string, isTestGroup: boolean): string {
  if (!isTestGroup) {
    return `Best Medical Malpractice Lawyers in ${stateName} - Find Expert Attorneys`;
  }
  const primary = `${stateName} Medical Malpractice Lawyers & Attorneys`;
  if (primary.length <= 60) return primary;
  const fallback = `${stateName} Malpractice Lawyers & Attorneys`;
  if (fallback.length <= 60) return fallback;
  return `${stateName} Medical Malpractice Attorneys`;
}

// Generate city title with length checking (< 60 chars)
export function getCityTitle(cityName: string, stateName: string, stateSlug: string, isTestGroup: boolean): string {
  if (!isTestGroup) {
    return `Medical Malpractice Lawyers in ${cityName}, ${stateName} - Find Expert Attorneys`;
  }
  const st = getStateAbbr(stateSlug);
  const primary = `${cityName}, ${st} Medical Malpractice Lawyers & Attorneys`;
  if (primary.length <= 60) return primary;
  const fallback = `${cityName}, ${st} Malpractice Lawyers & Attorneys`;
  if (fallback.length <= 60) return fallback;
  return `${cityName}, ${st} Malpractice Attorneys`;
}

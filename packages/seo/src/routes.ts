import { PUBLIC_EARNING_GUIDE_PATHS } from './earning-guides';

export const DISCOVERY_HUB_PATHS = [
  '/opportunities/remote-contracts/',
  '/earn/paid-research/',
  '/earn/creative-services/',
  '/earn/digital-products/',
] as const;

/**
 * Reviewed public pages. A route is added only after it has useful, working
 * content; creating a directory or matching a URL prefix never publishes it.
 * Financial tools embedded within these pages have separate, excluded routes.
 */
export const PUBLIC_INDEXABLE_PATHS = [
  '/',
  '/calculators/',
  '/calculators/corporate-finance/',
  '/calculators/markets/',
  '/calculators/corporate-finance/acquisition-impact/',
  '/calculators/corporate-finance/debt-capacity/',
  '/calculators/corporate-finance/lbo-recapitalization/',
  '/calculators/corporate-finance/valuation-workbench/',
  '/calculators/corporate-finance/saas-scale/',
  '/calculators/corporate-finance/due-diligence/',
  '/calculators/corporate-finance/integration-planner/',
  '/calculators/corporate-finance/culture-comparison/',
  '/calculators/markets/vwap-volume/',
  '/calculators/roulette/',
  '/calculators/casino/',
  '/calculators/casino/expected-value/',
  '/calculators/casino/losing-streak/',
  '/calculators/casino/dice/',
  '/calculators/casino/baccarat/',
  '/calculators/casino/blackjack/',
  '/calculators/casino/sic-bo/',
  '/calculators/casino/craps/',
  '/calculators/casino/video-poker/',
  '/calculators/casino/three-card-poker/',
  '/calculators/casino/casino-war/',
  '/calculators/casino/slots/',
  '/calculators/casino/session-lab/',
  '/calc/individual-income-percentile/',
  '/calc/emergency-fund/',
  '/calc/salary-to-hourly/',
  '/calc/salary-to-monthly/',
  '/calc/gross-vs-take-home/',
  '/calc/pay-raise/',
  '/calc/compare-salary-offers/',
  '/calc/loan-payment/',
  '/calc/compound-growth/',
  '/calc/savings-goal/',
  '/calc/freelancer-day-rate/',
  '/data/',
  '/data/census-cps/',
  '/data/us-income-distribution/',
  '/methodology/',
  '/methodology/individual-income/',
  '/about/',
  '/editorial-policy/',
  '/privacy/',
  '/terms/',
  '/contact/',
  '/tools/ai-workflow-roi/',
  '/tools/cash-runway/',
  '/tools/break-even/',
  '/tools/business-loan/',
  '/tools/drawdown-recovery/',
  '/tools/portfolio-concentration/',
  '/insights/',
  '/library/',
  '/research/',
  '/ask/',
  '/authors/',
  '/authors/insightginie/',
  '/corrections-policy/',
  '/advertising-disclosure/',
  '/ai-disclosure/',
  '/finance-disclaimer/',
  '/research-methodology/',
  '/content-index/',
  '/guides/',
  '/guides/what-before-tax-income-means/',
  '/guides/how-many-americans-earn-50000-to-100000/',
  '/guides/why-median-income-is-a-range/',
  '/guides/do-most-americans-earn-more-than-75000/',
  '/guides/income-above-half-of-americans/',
  '/guides/what-income-band-are-you-in/',
  '/guides/what-percentile-is-60000-a-year/',
  '/guides/what-is-the-average-salary-in-america/',
  '/guides/household-vs-individual-income/',
  '/guides/is-75000-a-good-salary/',
  '/guides/what-income-puts-you-in-the-top-10-percent/',
  '/guides/how-long-will-my-cash-last/',
  '/guides/how-many-sales-do-i-need-to-break-even/',
  '/guides/what-will-my-business-loan-payment-be/',
  '/guides/how-much-gain-do-i-need-to-recover-from-a-loss/',
  '/guides/is-automation-cheaper-than-hiring/',
  '/guides/what-percentile-is-100000-a-year/',
  '/guides/is-50000-a-good-salary/',
  '/guides/how-much-emergency-fund-do-i-need/',
  '/guides/how-much-should-i-save-each-month/',
  '/guides/what-happens-if-i-only-pay-the-minimum-on-my-credit-card/',
  '/guides/25-public-dns-servers/',
  '/guides/rent-vs-buy-which-costs-less/',
  '/opportunities/',
  '/opportunities/sources/',
  '/ideas/',
  '/platforms/',
  '/earn/',
  ...DISCOVERY_HUB_PATHS,
] as const;

/** Calculator shells and private calculator routes exclude third-party analytics. */
export function isCalculatorPage(pathname: string) {
  const path = canonicalPathname(pathname);
  return (
    path.startsWith('/calc/') ||
    path.startsWith('/calculators/expanded/') ||
    path.startsWith('/calculators/roulette/') ||
    path.startsWith('/calculators/casino/') ||
    path.startsWith('/calculators/corporate-finance/') ||
    path.startsWith('/calculators/markets/') ||
    path.startsWith('/private-expanded/') ||
    path.startsWith('/tools/') ||
    path.startsWith('/private-tools/') ||
    path.startsWith('/embed/')
  );
}
export const PUBLIC_AD_PATHS = [
  ...PUBLIC_INDEXABLE_PATHS.filter((path) => !['/ask/', '/opportunities/sources/'].includes(path)),
  '/calculators/expanded/',
];
export const DYNAMIC_AD_CRAWLER_PATHS = [
  '/opportunities/*-*/$',
  '/ideas/*/$',
  '/earn/*/$',
  '/library/knowledge/*/$',
];
export function isKnowledgeContentPath(pathname: string) {
  return /^\/library\/knowledge\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(canonicalPathname(pathname));
}
export function isOpportunityContentPath(pathname: string) {
  const path = canonicalPathname(pathname);
  if ((DISCOVERY_HUB_PATHS as readonly string[]).includes(path)) return false;
  return (
    /^\/(?:ideas|earn)\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(path) ||
    /^\/opportunities\/[a-zA-Z0-9_]+(?:-[a-zA-Z0-9_]+)+\/$/.test(path)
  );
}

export const PUBLIC_ROUTE_IDS: Readonly<Record<string, string>> = Object.fromEntries(
  [...PUBLIC_INDEXABLE_PATHS, ...PUBLIC_EARNING_GUIDE_PATHS].map((path) => [
    path,
    path === '/' ? 'home' : path.slice(1, -1).replaceAll('/', ':'),
  ]),
);

export function publicRouteId(pathname: string): string | undefined {
  return PUBLIC_ROUTE_IDS[canonicalPathname(pathname)];
}

type IndexingEnvironment = {
  SITE_INDEXABLE?: string;
  VERCEL_ENV?: string;
};

export function siteIsIndexable(
  environment: IndexingEnvironment = {
    SITE_INDEXABLE: process.env.SITE_INDEXABLE,
    VERCEL_ENV: process.env.VERCEL_ENV,
  },
) {
  return environment.SITE_INDEXABLE === 'true' && environment.VERCEL_ENV !== 'preview';
}

function canonicalPathname(pathname: string) {
  // Callers supply URL.pathname, not a URL or query string containing inputs.
  if (!pathname.startsWith('/') || /[?#\\]/.test(pathname) || pathname.includes('//')) return '';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function isPublicIndexablePath(pathname: string) {
  return ([...PUBLIC_INDEXABLE_PATHS, ...PUBLIC_EARNING_GUIDE_PATHS] as readonly string[]).includes(
    canonicalPathname(pathname),
  );
}

export function isPublicAdvertisingPath(pathname: string) {
  return (
    (PUBLIC_AD_PATHS as readonly string[]).includes(canonicalPathname(pathname)) ||
    isOpportunityContentPath(pathname) ||
    isKnowledgeContentPath(pathname)
  );
}

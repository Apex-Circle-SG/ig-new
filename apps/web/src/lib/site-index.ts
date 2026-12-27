import { canonical, PUBLIC_INDEXABLE_PATHS, PUBLIC_EARNING_GUIDE_PATHS } from '@insightginie/seo';
import { FINANCE_TOOLS } from '@insightginie/calculators';
import { getPublishedContent } from './content';
import methods from '../../../opportunities/data/methods.json';
import { discoveryHubs } from './discovery-hubs';
import libraryKnowledge from './library/knowledge.json';
import libraryTools from './library/tools.json';
import { toolSlug, toolName } from './library/tool-slugs';
import { casinoLabs } from './casino/catalogue';

import { DEAL_TOOLS } from '@insightginie/calculators/deals';

const names: Record<string, string> = {
  '/': 'Home',
  '/calculators/corporate-finance/': 'Corporate finance and deal workspaces',
  '/calculators/markets/': 'Trading and market analysis',
  ...Object.fromEntries(DEAL_TOOLS.map((t) => [t.path, t.title])),
  '/opportunities/': 'Online opportunities and remote work',
  '/opportunities/sources/': 'Opportunity sources and freshness',
  '/ideas/': 'Creative business idea lab',
  '/platforms/': 'Earning platforms',
  '/earn/': 'Creative ways to earn online',
  ...Object.fromEntries(discoveryHubs.map((hub) => [hub.path, hub.title])),
  '/calculators/casino/': 'Casino probability lab — play, calculate, simulate',
  ...Object.fromEntries(casinoLabs.map((lab) => [`/calculators/casino/${lab.id}/`, lab.title])),
  '/calculators/roulette/': 'Roulette odds & simulator',
  '/calculators/casino/expected-value/': 'Expected value & house edge',
  '/calculators/casino/losing-streak/': 'Losing-streak probability',
  '/calculators/casino/dice/': 'Two-dice probability',
  '/calculators/': 'Calculators — Understand where you stand',
  '/calc/individual-income-percentile/': 'Individual income percentile',
  '/calc/emergency-fund/': 'Emergency fund calculator',
  '/calc/salary-to-hourly/': 'Salary to hourly',
  '/calc/salary-to-monthly/': 'Salary to monthly, weekly, daily pay',
  '/calc/gross-vs-take-home/': 'Gross vs take-home estimator',
  '/calc/pay-raise/': 'Pay raise calculator',
  '/calc/compare-salary-offers/': 'Salary comparison',
  '/calc/loan-payment/': 'Loan payment calculator',
  '/calc/compound-growth/': 'Compound growth calculator',
  '/calc/savings-goal/': 'Savings goal calculator',
  '/calc/freelancer-day-rate/': 'Freelancer day rate calculator',
  '/insights/': 'Insights',
  '/research/': 'Research and US income data',
  '/ask/': 'Ask Ginie',
  '/data/': 'Datasets',
  '/data/census-cps/': 'Census CPS source documentation',
  '/data/us-income-distribution/': 'US income distribution',
  '/methodology/': 'Methodology',
  '/methodology/individual-income/': 'Income percentile methodology',
  '/about/': 'About InsightGinie',
  '/editorial-policy/': 'Editorial policy',
  '/privacy/': 'Privacy',
  '/terms/': 'Terms',
  '/contact/': 'Contact',
  '/authors/': 'Maintainers and authors',
  '/authors/insightginie/': 'InsightGinie maintainer profile',
  '/corrections-policy/': 'Corrections policy',
  '/advertising-disclosure/': 'Advertising disclosure',
  '/ai-disclosure/': 'AI-use disclosure',
  '/finance-disclaimer/': 'Finance disclaimer',
  '/research-methodology/': 'Research methodology',
  '/content-index/': 'Content index',
  '/guides/': 'Guides: US income, explained in bands',
  '/guides/what-before-tax-income-means/': 'What does before-tax income mean?',
  '/guides/how-many-americans-earn-50000-to-100000/':
    'How many Americans earn between $50,000 and $100,000?',
  '/guides/why-median-income-is-a-range/': 'Why is the median US income a range, $37,500–$39,999?',
  '/guides/do-most-americans-earn-more-than-75000/':
    'Do most Americans earn more than $75,000 a year?',
  '/guides/income-above-half-of-americans/':
    'How much do you need to earn to be above half of all Americans?',
  '/guides/what-income-band-are-you-in/':
    'What income band are you in? (A 4-question check, not a precise ranking)',
  '/guides/what-percentile-is-60000-a-year/': 'What percentile is $60,000 a year in the US?',
  '/guides/what-is-the-average-salary-in-america/': 'What is the average salary in America?',
  '/guides/household-vs-individual-income/':
    'Household income vs. individual income: why the two figures differ',
  '/guides/is-75000-a-good-salary/': 'Is $75,000 a good salary in the US?',
  '/guides/what-income-puts-you-in-the-top-10-percent/': 'What income puts you in the top 10% in the US?',
  '/guides/how-long-will-my-cash-last/': 'How long will my cash last? How to calculate cash runway as a freelancer',
  '/guides/how-many-sales-do-i-need-to-break-even/': 'How many sales do I need to break even?',
  '/guides/what-will-my-business-loan-payment-be/': 'What will my business loan payment be — and how much loan can I afford?',
  '/guides/how-much-gain-do-i-need-to-recover-from-a-loss/': 'How much gain do I need to recover from a loss?',
  '/guides/is-automation-cheaper-than-hiring/': 'Is automation cheaper than hiring? How to compare the cost',
  '/guides/what-percentile-is-100000-a-year/': 'What percentile is $100,000 a year in the US?',
  '/guides/is-50000-a-good-salary/': 'Is $50,000 a good salary in the US?',
  '/guides/how-much-emergency-fund-do-i-need/': 'How much emergency fund do I need?',
  '/guides/how-much-should-i-save-each-month/': 'How much should I save each month?',
  '/guides/what-happens-if-i-only-pay-the-minimum-on-my-credit-card/':
    'What happens if I only pay the minimum on my credit card?',
  '/guides/25-public-dns-servers/': '25 public DNS servers',
  '/guides/rent-vs-buy-which-costs-less/': 'Rent vs buy: which costs less?',
  ...Object.fromEntries(FINANCE_TOOLS.map((tool) => [`/tools/${tool.id}/`, tool.title])),
};
export function getSiteEntries() {
  const pages = PUBLIC_INDEXABLE_PATHS.map((path) => ({
    path,
    url: canonical(path),
    title: names[path] ?? path,
    lastModified:
      path.startsWith('/tools/') || ['/ask/', '/insights/', '/research/'].includes(path)
        ? '2026-09-13'
        : undefined,
  }));
  const content = getPublishedContent().map((record) => ({
    path: record.path,
    url: canonical(record.path),
    title: record.title,
    lastModified: record.updatedAt,
  }));
  const guides = PUBLIC_EARNING_GUIDE_PATHS.map((path) => ({
    path,
    url: canonical(path),
    title:
      methods.find((method) => `/earn/${method.id}/` === path)?.title ?? 'Earning method guide',
    lastModified: undefined,
  }));
  const knowledgeGuides = libraryKnowledge.map((article) => ({
    path: `/library/knowledge/${article.slug}/`,
    url: canonical(`/library/knowledge/${article.slug}/`),
    title: article.title,
    lastModified: undefined,
  }));
  const toolPages = libraryTools.map((tool) => ({
    path: `/library/tools/${toolSlug(tool)}/`,
    url: canonical(`/library/tools/${toolSlug(tool)}/`),
    title: toolName(tool),
    lastModified: undefined,
  }));
  return [...pages, ...content, ...guides, ...knowledgeGuides, ...toolPages];
}
export function sitemapGroup(path: string) {
  return path.startsWith('/calculators/') || path.startsWith('/tools/') || path.startsWith('/calc/')
    ? 'tools'
    : path.startsWith('/insights/') ||
        path.startsWith('/research/') ||
        path.startsWith('/library/knowledge/') ||
        path.startsWith('/library/tools/')
      ? 'content'
      : 'site';
}

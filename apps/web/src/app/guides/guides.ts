/**
 * Single source of truth for the /guides/ index.
 *
 * Every new guide page MUST add one entry here (same commit as the page),
 * otherwise the page is live by direct URL but orphaned from the index —
 * which is what happened to the two guides pushed on 31 Oct 2026.
 * Also add the guide's path to PUBLIC_INDEXABLE_PATHS in
 * packages/seo/src/routes.ts (same commit), otherwise the guide is live
 * but missing from the sitemap — which is what happened to the nine
 * guides added after Nov 2026.
 * Summaries are band ranges only, never a pinpoint percentile.
 */
export const GUIDES = [
  {
    href: '/guides/what-before-tax-income-means/',
    title: 'What does before-tax income mean?',
    summary:
      'Before-tax income is income before tax is taken out. Use it, not take-home pay, when comparing with the Census distribution.',
  },
  {
    href: '/guides/how-many-americans-earn-50000-to-100000/',
    title: 'How many Americans earn between $50,000 and $100,000?',
    summary:
      'About 24.0% — 83.3% under $100,000 minus 59.3% under $50,000, shown as arithmetic.',
  },
  {
    href: '/guides/why-median-income-is-a-range/',
    title: 'Why is the median US income a range, $37,500–$39,999?',
    summary:
      'The Census publishes income in bands, so the middle person falls inside a band — the table cannot give a single median dollar figure.',
  },
  {
    href: '/guides/do-most-americans-earn-more-than-75000/',
    title: 'Do most Americans earn more than $75,000 a year?',
    summary:
      'No — 74.7% of US individuals earn under $75,000 a year, so about one in four earns $75,000 or more.',
  },
  {
    href: '/guides/income-above-half-of-americans/',
    title: 'How much do you need to earn to be above half of all Americans?',
    summary:
      'Above $39,999 — above the top of the median band. Inside the band, the table cannot place you exactly.',
  },
  {
    href: '/guides/what-income-band-are-you-in/',
    title: 'What income band are you in? (A 4-question check, not a precise ranking)',
    summary:
      'Four concept-only questions that point you to a band to check in the calculator. No income amount is asked, and no pinpoint percentile is claimed.',
  },
  {
    href: '/guides/what-percentile-is-60000-a-year/',
    title: 'What percentile is $60,000 a year in the US?',
    summary:
      'Above the median band and the under-$50,000 mark, but below the under-$75,000 mark — the published band, not a pinpoint percentile.',
  },
  {
    href: '/guides/what-is-the-average-salary-in-america/',
    title: 'What is the average salary in America?',
    summary:
      '“Average” can mean mean, median, individual, household, or full-time-only. On the Census individual-income basis, the median falls in the $37,500–$39,999 band.',
  },
  {
    href: '/guides/is-75000-a-good-salary/',
    title: 'Is $75,000 a good salary in the US?',
    summary:
      'About 75–76% of US individuals earn less than $75,000 — a position in the distribution, not a verdict on whether it feels good.',
  },
  {
    href: '/guides/what-income-puts-you-in-the-top-10-percent/',
    title: 'What income puts you in the top 10% in the US?',
    summary:
      'The 90% line falls somewhere inside the wide $100,000–$149,999 band (83.32%–91.91%) — the table cannot give a single threshold figure.',
  },
  {
    href: '/guides/household-vs-individual-income/',
    title: 'Household income vs. individual income: why the two figures differ',
    summary:
      'Household income adds every earner in a home together; individual income is one person. On the individual basis, 83.3% earn under $100,000 — a household total must not be read off the individual bands.',
  },
  {
    href: '/guides/how-long-will-my-cash-last/',
    title: 'How long will my cash last? How to calculate cash runway as a freelancer',
    summary:
      'Runway in months is spendable cash divided by average monthly net burn — cash on hand over expenses minus reliable incoming cash.',
  },
  {
    href: '/guides/how-many-sales-do-i-need-to-break-even/',
    title: 'How many sales do I need to break even?',
    summary:
      'Break-even units are fixed costs divided by the contribution margin (price minus variable cost per unit) — break-even is not profit, profit starts only above that point.',
  },
  {
    href: '/guides/what-will-my-business-loan-payment-be/',
    title: 'What will my business loan payment be — and how much loan can I afford?',
    summary:
      'The monthly payment depends on loan amount, interest rate, and term — a longer term lowers the monthly payment but raises total interest. Affordability is judged as the payment as a share of average monthly revenue or cash flow.',
  },
  {
    href: '/guides/how-much-gain-do-i-need-to-recover-from-a-loss/',
    title: 'How much gain do I need to recover from a loss?',
    summary:
      'A 20% loss needs a 25% gain and a 50% loss needs a 100% gain — the required gain is loss ÷ (1 − loss), because the gain is earned on the smaller amount left after the loss.',
  },
  {
    href: '/guides/is-automation-cheaper-than-hiring/',
    title: 'Is automation cheaper than hiring? How to compare the cost',
    summary:
      'Compare the fully loaded cost of a hire with the cost of automation for the same workload — hours saved valued at a realistic hourly rate, not zero.',
  },
  {
    href: '/guides/what-percentile-is-100000-a-year/',
    title: 'What percentile is $100,000 a year in the US?',
    summary:
      'At the start of the wide $100,000–$149,999 band — at least 83% earn less — the published band, not a pinpoint percentile.',
  },
  {
    href: '/guides/is-50000-a-good-salary/',
    title: 'Is $50,000 a good salary in the US?',
    summary:
      'About 59–62% of US individuals earn less than $50,000 — above the median band, but a position in the distribution, not a verdict on whether it feels good.',
  },
  {
    href: '/guides/how-much-emergency-fund-do-i-need/',
    title: 'How much emergency fund do I need?',
    summary:
      'Your fund target is essential monthly spending times the months of cover you want — 3 months is a common starting point, 6 months for a single income or irregular work.',
  },
  {
    href: '/guides/how-much-should-i-save-each-month/',
    title: 'How much should I save each month?',
    summary:
      'A common starting point is the 50/30/20 split — 50% needs, 30% wants, 20% saving and debt payoff on after-tax pay — then adjust the saving share to your own goal and timeline.',
  },
  {
    href: '/guides/what-happens-if-i-only-pay-the-minimum-on-my-credit-card/',
    title: 'What happens if I only pay the minimum on my credit card?',
    summary:
      'Minimum payments mostly cover that month’s interest, so the balance falls slowly — on a $1,000 balance at 24% APR with a fixed $25 payment, payoff takes 82 months and $1,031.90 of interest.',
  },
  {
    href: '/guides/25-public-dns-servers/',
    title: '25 public DNS servers',
    summary:
      '25 free public DNS resolvers with their primary IPv4 addresses and what each one does — unfiltered, malware blocking, ad filtering, or no logging.',
  },
  {
    href: '/guides/rent-vs-buy-which-costs-less/',
    title: 'Rent vs buy: which costs less?',
    summary:
      'Compare the full monthly cost of owning — mortgage, taxes, insurance, maintenance and the deposit’s opportunity cost — with the rent over the same stay length; a lower mortgage payment alone does not mean buying is cheaper.',
  },
];

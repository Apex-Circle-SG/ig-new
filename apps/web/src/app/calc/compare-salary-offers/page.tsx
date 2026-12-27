import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Compare Two Job Offers — Salary Comparison Calculator',
  description:
    'Compare two job offers side by side by total pay and by effective hourly rate. Free, no sign-up.',
  alternates: { canonical: '/calc/compare-salary-offers/' },
};

const FAQS = [
  {
    q: 'Does this include benefits?',
    a: 'No. It compares pay only — base pay plus bonus, and the effective hourly rate. Benefits, taxes, commute, and working conditions are not included, so weigh those alongside the numbers.',
  },
  {
    q: 'Why does the hourly rate matter if the total is higher?',
    a: 'A higher total can come with longer hours. The effective hourly rate divides each offer by its hours, so you can see whether the extra pay is worth the extra time.',
  },
  {
    q: 'Does this calculator save my offers?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'salary-comparison');
  if (!calc) notFound();
  return (
    <div className="shell calculator-page">
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: safeJsonLd([
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Calculators', path: '/calculators/' },
              { name: 'Compare salary offers', path: '/calc/compare-salary-offers/' },
            ]),
            webApplicationSchema(
              'Salary Comparison Calculator',
              '/calc/compare-salary-offers/',
              'Compare two job offers side by side by total pay and by effective hourly rate.',
            ),
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: FAQS.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ]),
        }}
      />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link prefetch={false} href="/">
          Home
        </Link>
        <ChevronRight size={13} />
        <Link prefetch={false} href="/calculators/">
          Calculators
        </Link>
        <ChevronRight size={13} />
        <span>Compare salary offers</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">TWO OFFERS, SIDE BY SIDE</div>
        <h1>Salary comparison calculator</h1>
        <p>Compare two job offers side by side by total pay and by effective hourly rate.</p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="salary-comparison" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/is-50000-a-good-salary/">Is $50,000 a good salary in the US? →</Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE COMPARISON WORKS</div>
        <h2>Total pay and effective hourly rate</h2>
        <p>
          Total pay equals base pay plus bonus. Effective hourly rate equals total pay divided by
          hours per week times 52 weeks per year. The difference is Offer 2 total minus Offer 1
          total. Both offers assume 52 weeks per year.
        </p>
        <p>
          The comparison does not account for benefits, taxes, commute, or other job conditions —
          those are yours to weigh alongside the numbers.
        </p>
      </section>
      <section className="faq-section">
        <h2>A few good questions</h2>
        {FAQS.map((item) => (
          <details key={item.q}>
            <summary>
              {item.q}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}

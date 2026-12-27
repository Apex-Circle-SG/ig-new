import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Pay Raise Calculator — Work Out Your Raise in Percent and Dollars',
  description:
    'Compare old and new pay and see the percent change and the annual and monthly difference. Free, no sign-up.',
  alternates: { canonical: '/calc/pay-raise/' },
};

const FAQS = [
  {
    q: 'Should I enter gross pay or take-home pay?',
    a: 'Either, as long as both figures are on the same basis. Enter gross pay for both to compare the raise itself, or take-home pay for both to compare what actually lands in your account.',
  },
  {
    q: 'What if my hours change as well?',
    a: 'This calculator compares the two pay figures only. If your hours change, the percent change will not reflect the change in your hourly rate — compare the hourly rates separately if that matters to you.',
  },
  {
    q: 'Does this calculator save my pay?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'pay-raise');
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
              { name: 'Pay raise', path: '/calc/pay-raise/' },
            ]),
            webApplicationSchema(
              'Pay Raise Calculator',
              '/calc/pay-raise/',
              'Compare old and new pay and see the percent change and the annual and monthly difference.',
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
        <span>Pay raise</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">YOUR RAISE, IN PERCENT AND DOLLARS</div>
        <h1>Pay raise calculator</h1>
        <p>
          Compare old and new pay and see the percent change and the annual and monthly
          difference.
        </p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="pay-raise" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/what-percentile-is-100000-a-year/">
          What percentile is $100,000 a year? →
        </Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE RAISE IS WORKED OUT</div>
        <h2>Percent change and the dollar difference</h2>
        <p>
          Percent change equals new pay minus old pay, divided by old pay, times 100. Annual
          difference equals new pay minus old pay. Monthly difference equals annual difference
          divided by 12.
        </p>
        <p>
          The comparison uses only the two pay figures you enter. It does not account for hours,
          taxes, or benefits changes.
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

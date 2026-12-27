import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Freelancer Day Rate Calculator — Work Out the Day Rate You Need',
  description:
    'Work out the day rate you need to hit your target annual income after covering your annual costs. Free, no sign-up.',
  alternates: { canonical: '/calc/freelancer-day-rate/' },
};

const FAQS = [
  {
    q: 'What counts as a billable day?',
    a: 'A day you can charge a client for. Enter the number of days you expect to bill in a year — not total working days, since some days go to admin, marketing, or time off.',
  },
  {
    q: 'Does this include tax?',
    a: 'No. It does not allow for taxes, unpaid holidays, sick days, or late payment. Set aside tax separately from the income this rate is built to cover.',
  },
  {
    q: 'Does this calculator save my numbers?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'freelancer-day-rate');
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
              { name: 'Freelancer day rate', path: '/calc/freelancer-day-rate/' },
            ]),
            webApplicationSchema(
              'Freelancer Day Rate Calculator',
              '/calc/freelancer-day-rate/',
              'Work out the day rate you need to hit your target annual income after covering your annual costs.',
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
        <span>Freelancer day rate</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">YOUR RATE, BY THE DAY</div>
        <h1>Freelancer day rate calculator</h1>
        <p>
          Work out the day rate you need to hit your target annual income after covering your
          annual costs.
        </p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="freelancer-day-rate" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/what-percentile-is-100000-a-year/">
          What percentile is $100,000 a year? →
        </Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE DAY RATE IS WORKED OUT</div>
        <h2>Income plus costs, divided by billable days</h2>
        <p>
          Day rate equals target annual income plus annual costs, divided by billable days. Raise
          the target income or the costs and the day rate rises; bill more days and it falls.
        </p>
        <p>
          This is a simple average over billable days only. It does not allow for unpaid holidays,
          sick days, late payment, or taxes, and it gives no result if billable days is zero.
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

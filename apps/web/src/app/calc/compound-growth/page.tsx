import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Compound Growth Calculator — Project Future Value of Savings',
  description:
    'Project the future value of a starting amount plus regular monthly contributions at the annual return rate you enter. Free, no sign-up.',
  alternates: { canonical: '/calc/compound-growth/' },
};

const FAQS = [
  {
    q: 'What return rate should I enter?',
    a: 'Whatever assumption you want to test. The rate is yours to enter — the calculator does not assume or recommend a market return. Try a lower rate to see a more cautious outcome.',
  },
  {
    q: 'Does this include taxes or fees?',
    a: 'No. The result ignores taxes, fees, and inflation unless you adjust the rate yourself to allow for them.',
  },
  {
    q: 'Does this calculator save my numbers?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'compound-growth');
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
              { name: 'Compound growth', path: '/calc/compound-growth/' },
            ]),
            webApplicationSchema(
              'Compound Growth Calculator',
              '/calc/compound-growth/',
              'Project the future value of a starting amount plus regular monthly contributions at an assumed annual return.',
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
        <span>Compound growth</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">YOUR SAVINGS, COMPOUNDED</div>
        <h1>Compound growth calculator</h1>
        <p>
          Project the future value of a starting amount plus regular monthly contributions at an
          assumed annual return.
        </p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="compound-growth" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/how-much-should-i-save-each-month/">
          How much should I save each month? →
        </Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE GROWTH IS WORKED OUT</div>
        <h2>Starting amount plus monthly contributions</h2>
        <p>
          Future value equals the starting amount grown by the monthly rate over the number of
          months, plus the monthly contributions grown the same way. The monthly rate is the
          annual rate divided by 12 divided by 100, and the number of months is years times 12.
          If the rate is 0, the future value is the starting amount plus monthly contributions
          times the number of months.
        </p>
        <p>
          The rate is an assumption you enter, not a forecast or a guaranteed market return.
          Results ignore taxes, fees, and inflation unless you adjust the rate yourself.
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

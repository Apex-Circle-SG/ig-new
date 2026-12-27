import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Loan Payment Calculator — Work Out Your Monthly Payment',
  description:
    'Work out the monthly payment, total paid, and total interest for a loan from the amount, rate, and term you enter. Free, no sign-up.',
  alternates: { canonical: '/calc/loan-payment/' },
};

const FAQS = [
  {
    q: 'Does this include fees?',
    a: 'No. It uses only the loan amount, annual rate, and term you enter. Fees, extra payments, and missed payments are not included.',
  },
  {
    q: 'What rate should I enter?',
    a: 'The annual interest rate on the loan, as quoted by the lender. Enter the rate you have been offered or are comparing — the calculator does not look up or assume a rate.',
  },
  {
    q: 'Does this calculator save my loan details?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'loan-payment');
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
              { name: 'Loan payment', path: '/calc/loan-payment/' },
            ]),
            webApplicationSchema(
              'Loan Payment Calculator',
              '/calc/loan-payment/',
              'Work out the monthly payment, total paid, and total interest for a loan.',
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
        <span>Loan payment</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">YOUR LOAN, BY THE MONTH</div>
        <h1>Loan payment calculator</h1>
        <p>Work out the monthly payment, total paid, and total interest for a loan.</p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="loan-payment" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/what-will-my-business-loan-payment-be/">
          How much will my business loan payment be? →
        </Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE PAYMENT IS WORKED OUT</div>
        <h2>Principal, rate, and term</h2>
        <p>
          Monthly payment equals principal times monthly rate, divided by one minus one plus
          monthly rate to the power of minus the number of payments, where monthly rate equals
          annual rate divided by 12 divided by 100. If the rate is 0, the payment is the
          principal divided by the number of payments.
        </p>
        <p>
          This assumes a fixed rate, equal monthly payments, and no fees, extra payments, or
          missed payments.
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

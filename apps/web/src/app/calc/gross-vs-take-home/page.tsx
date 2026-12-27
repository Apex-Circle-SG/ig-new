import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Gross vs Take-Home Pay Calculator — Estimate Your Take-Home Pay',
  description:
    'Estimate take-home pay from gross pay minus the deduction amounts you enter. Free, no sign-up.',
  alternates: { canonical: '/calc/gross-vs-take-home/' },
};

const FAQS = [
  {
    q: 'Does this work out my tax for me?',
    a: 'No. It subtracts only the deduction amounts you enter. It does not estimate a tax rate or apply any tax rules — enter the amounts from your own pay slip or estimate.',
  },
  {
    q: 'Should I enter deductions per year or per month?',
    a: 'Per year, to match the gross pay figure. If your deductions are monthly, multiply each one by 12 first so all the figures are on the same basis.',
  },
  {
    q: 'Does this calculator save my pay?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'gross-take-home');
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
              { name: 'Gross vs take-home', path: '/calc/gross-vs-take-home/' },
            ]),
            webApplicationSchema(
              'Gross vs Take-Home Pay Calculator',
              '/calc/gross-vs-take-home/',
              'Estimate take-home pay from gross pay minus the deduction amounts you enter.',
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
        <span>Gross vs take-home</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">GROSS PAY, MINUS WHAT YOU ENTER</div>
        <h1>Gross vs take-home calculator</h1>
        <p>Estimate take-home pay from gross pay minus the deduction amounts you enter.</p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="gross-take-home" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/is-50000-a-good-salary/">Is $50,000 a good salary in the US? →</Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE ESTIMATE WORKS</div>
        <h2>Gross pay minus your deductions</h2>
        <p>
          Take-home pay equals gross pay minus total deductions. Take-home percent equals
          take-home pay divided by gross pay times 100. Enter the deduction amounts yourself —
          tax, retirement, health, and any other deductions.
        </p>
        <p>
          This is an educational estimator, not a payroll calculation. It uses only the deduction
          amounts you enter, and no tax rate is assumed.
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

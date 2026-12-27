import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Salary to Monthly Calculator — Convert Annual Salary to Monthly, Weekly & Daily Pay',
  description:
    'Break an annual salary into monthly, weekly, and daily pay using the weeks and work days you enter. Free, no sign-up.',
  alternates: { canonical: '/calc/salary-to-monthly/' },
};

const FAQS = [
  {
    q: 'Does this include taxes or deductions?',
    a: 'No. The breakdown is on gross pay only. It does not account for taxes, deductions, or unpaid leave unless you adjust the weeks and work days you enter.',
  },
  {
    q: 'How many weeks per year should I enter?',
    a: '52 if you work the full year. If you take unpaid leave, reduce the weeks to the weeks you are actually paid for, so the weekly and daily pay reflect your real schedule.',
  },
  {
    q: 'Does this calculator save my salary?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'salary-pay-periods');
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
              { name: 'Salary to monthly', path: '/calc/salary-to-monthly/' },
            ]),
            webApplicationSchema(
              'Salary to Monthly Calculator',
              '/calc/salary-to-monthly/',
              'Break an annual salary into monthly, weekly, and daily pay using the weeks and work days you enter.',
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
        <span>Salary to monthly</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">YOUR PAY, BROKEN DOWN</div>
        <h1>Salary to monthly calculator</h1>
        <p>
          Break an annual salary into monthly, weekly, and daily pay, using the weeks and work
          days you enter.
        </p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="salary-pay-periods" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/what-percentile-is-100000-a-year/">
          What percentile is $100,000 a year? →
        </Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE BREAKDOWN WORKS</div>
        <h2>One salary, three pay periods</h2>
        <p>
          Monthly pay equals annual salary divided by 12. Weekly pay equals annual salary divided
          by weeks per year. Daily pay equals annual salary divided by weeks per year times work
          days per week. Change the weeks or work days and all three answers update.
        </p>
        <p>
          The result is gross pay only. It does not account for unpaid leave unless you adjust the
          weeks, or for taxes and deductions.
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

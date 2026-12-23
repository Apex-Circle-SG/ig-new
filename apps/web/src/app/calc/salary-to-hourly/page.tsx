import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Salary to Hourly Calculator — Convert Annual Salary to Hourly Rate',
  description:
    'Convert an annual salary to an hourly rate, or an hourly rate to an annual salary, using the hours and weeks you enter. Free, no sign-up.',
  alternates: { canonical: '/calc/salary-to-hourly/' },
};

const FAQS = [
  {
    q: 'Does this include taxes or deductions?',
    a: 'No. The conversion is on gross pay only. It does not account for taxes, deductions, overtime, bonuses, or unpaid leave unless you adjust the hours and weeks you enter.',
  },
  {
    q: 'How many weeks per year should I enter?',
    a: '52 if you work the full year. If you take unpaid leave, reduce the weeks to the weeks you are actually paid for, so the hourly rate reflects your real schedule.',
  },
  {
    q: 'Does this calculator save my salary?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'salary-hourly');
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
              { name: 'Salary to hourly', path: '/calc/salary-to-hourly/' },
            ]),
            webApplicationSchema(
              'Salary to Hourly Calculator',
              '/calc/salary-to-hourly/',
              'Convert an annual salary to an hourly rate, or an hourly rate to an annual salary, using the hours and weeks you enter.',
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
        <span>Salary to hourly</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">YOUR PAY, BY THE HOUR</div>
        <h1>Salary to hourly calculator</h1>
        <p>
          Convert an annual salary to an hourly rate, or an hourly rate back to an annual salary.
        </p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="salary-hourly" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/is-50000-a-good-salary/">Is $50,000 a good salary in the US? →</Link>
      </p>
      <section>
        <div className="eyebrow">HOW THE CONVERSION WORKS</div>
        <h2>Two directions, one formula</h2>
        <p>
          Hourly rate equals annual salary divided by hours per week times weeks per year. Annual
          salary equals hourly rate times hours per week times weeks per year. Both directions use
          the hours and weeks you enter — change them and both answers update.
        </p>
        <p>
          The result is gross pay only. It does not account for taxes, deductions, overtime,
          bonuses, or unpaid leave unless you adjust the hours and weeks to match your actual
          schedule.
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

import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SiteLink as Link } from '@insightginie/ui';
import { ChevronRight } from 'lucide-react';
import { breadcrumbSchema, safeJsonLd, webApplicationSchema } from '@insightginie/seo';
import { CALCS } from '../../../lib/expanded-calculators';
import SingleCalculator from '../../../components/single-calculator';

export const metadata: Metadata = {
  title: 'Emergency Fund Calculator — How Much Emergency Fund Do I Need?',
  description:
    'Work out your emergency fund target from your monthly expenses and months of cover, and see how far your current savings get you. Free, no sign-up.',
  alternates: { canonical: '/calc/emergency-fund/' },
};

const FAQS = [
  {
    q: 'How many months of cover should I enter?',
    a: 'That is your own choice, not a rule. Three months is a common starting point, and six months is often used for a single income or irregular work. Enter the number of months you want the fund to cover.',
  },
  {
    q: 'Should I enter essential expenses or total expenses?',
    a: 'Either, as long as you are clear about what the fund needs to replace. Most people enter essential monthly spending, but the calculator uses whatever monthly amount you enter — it does not decide for you.',
  },
  {
    q: 'Does this calculator save my numbers?',
    a: 'No. Your inputs and result stay in your browser for this calculation. They are not put in a URL, sent to analytics, or saved to an account.',
  },
];

export default async function Calculator() {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const calc = CALCS.find((entry) => entry.id === 'emergency-fund-calculator');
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
              { name: 'Emergency fund', path: '/calc/emergency-fund/' },
            ]),
            webApplicationSchema(
              'Emergency Fund Calculator',
              '/calc/emergency-fund/',
              'Set an emergency-fund target from your monthly expenses and see how far your current savings get you.',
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
        <span>Emergency fund</span>
      </nav>
      <div className="calculator-heading">
        <div className="eyebrow">YOUR SAFETY NET, IN NUMBERS</div>
        <h1>Emergency fund calculator</h1>
        <p>Set a target from your monthly expenses, and see how far your current savings get you.</p>
        <div className="tool-badges">
          <span>No account needed</span>
          <span>Free</span>
        </div>
      </div>
      <SingleCalculator calcId="emergency-fund-calculator" />
      <p>
        <Link href="/calculators/expanded/">All calculators</Link> ·{' '}
        <Link href="/guides/how-much-emergency-fund-do-i-need/">
          How much emergency fund do I need? →
        </Link>
      </p>
      <section>
        <div className="eyebrow">WHAT THE NUMBERS MEAN</div>
        <h2>How the target is worked out</h2>
        <p>
          Your target is your monthly expenses multiplied by the months of cover you want. The
          shortfall is the target minus your current savings, and the cover percentage is your
          savings divided by the target. Months of cover is your own choice, not a rule — three
          months is a common starting point, and six months is often used for a single income or
          irregular work.
        </p>
        <p>
          The calculator uses the monthly amount you enter. It does not decide whether that should
          be essential spending or total spending — enter the amount the fund would need to replace.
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

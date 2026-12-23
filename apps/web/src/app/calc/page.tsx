import { SiteLink as Link } from '@insightginie/ui';
import type { Metadata } from 'next';
import { ArrowUpRight, BarChart3, Clock, PiggyBank } from 'lucide-react';
export const metadata: Metadata = {
  title: 'US Income Calculators',
  description:
    'Explore personal income with source-backed, private calculators. Start with your US individual income percentile.',
  alternates: { canonical: '/calc/' },
};
export default function Calculators() {
  return (
    <div className="shell listing-page">
      <div className="eyebrow">YOUR NUMBERS, WITH CONTEXT</div>
      <h1>Income calculators, with real US data.</h1>
      <p className="page-lead">
        Compare your individual income with a published US Census distribution. See the source,
        assumptions and limitations alongside your result.
      </p>
      <Link prefetch={false} href="/calc/individual-income-percentile/" className="catalog-card">
        <span className="feature-icon violet">
          <BarChart3 />
        </span>
        <div>
          <span className="pill available">Available now</span>
          <h2>Individual income percentile</h2>
          <p>Compare your annual income with the US population age 15 and over.</p>
        </div>
        <ArrowUpRight />
      </Link>
      <Link prefetch={false} href="/calc/emergency-fund/" className="catalog-card">
        <span className="feature-icon violet">
          <PiggyBank />
        </span>
        <div>
          <span className="pill available">Available now</span>
          <h2>Emergency fund calculator</h2>
          <p>Set an emergency-fund target from your monthly expenses and see how far your savings get you.</p>
        </div>
        <ArrowUpRight />
      </Link>
      <Link prefetch={false} href="/calc/salary-to-hourly/" className="catalog-card">
        <span className="feature-icon violet">
          <Clock />
        </span>
        <div>
          <span className="pill available">Available now</span>
          <h2>Salary to hourly</h2>
          <p>Convert an annual salary to an hourly rate, or an hourly rate to an annual salary.</p>
        </div>
        <ArrowUpRight />
      </Link>
      <section className="roadmap-note">
        <h2>Explore your next decision.</h2>
        <p>
          Model AI workflow costs, business cash runway, break-even volume, loan costs, drawdown
          recovery and portfolio concentration with our six finance tools.
        </p>
        <Link prefetch={false} href="/calculators/">
          Explore all finance tools →
        </Link>
      </section>
      <section className="roadmap-note">
        <h2>Explore the distribution behind the result</h2>
        <p>
          See the published income bands, comparison population and downloadable data used by the
          calculator before entering your own number.
        </p>
        <Link href="/data/us-income-distribution/">Explore US individual income data →</Link>
      </section>
    </div>
  );
}

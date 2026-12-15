import type { Metadata } from 'next';
import Link from 'next/link';
import GuideArticle from '../../../components/guide-article';

export const metadata: Metadata = {
  title: 'How much emergency fund do I need?',
  description:
    'An emergency fund is your essential monthly spending multiplied by the months of cover you want. Three months is a common starting point; six months suits a single income or irregular work — run your own spending in the emergency fund calculator.',
  alternates: { canonical: '/guides/how-much-emergency-fund-do-i-need/' },
};

export default function HowMuchEmergencyFundDoINeed() {
  return (
    <GuideArticle
      description={"An emergency fund is your essential monthly spending multiplied by the months of cover you want. Three months is a common starting point; six months suits a single income or irregular work — run your own spending in the emergency fund calculator."}
      canonical={"/guides/how-much-emergency-fund-do-i-need/"}
      title="How much emergency fund do I need?"
      answer={<>
        <strong>Answer first:</strong> Multiply your essential monthly spending
        by the number of months of cover you want. Three months of essential
        spending is a common starting point; six months is a common choice for
        a single income or irregular work. The figure comes from your own
        spending, not a round number — run your essential monthly spending
        through the emergency fund calculator to get your target.
      </>}
    >
      <h2>The calculation: essential spending × months of cover</h2>
      <p>
        Your fund target is essential monthly spending multiplied by the
        months of cover you choose. Essential spending is what you must pay
        to keep life running: housing, food, transport, utilities, insurance,
        and minimum debt payments. It leaves out wants — subscriptions, dining
        out, and holidays — because the fund is for covering the essentials
        when income stops, not for keeping every outgoing going.
      </p>
      <h2>A worked example</h2>
      <p>
        Suppose your essential spending is $3,000 a month. Three months of
        cover is $9,000 (3 × $3,000); six months is $18,000 (6 × $3,000).
        The example uses round illustrative numbers — your own essential
        spending is the input that matters, and the calculator does the
        multiplication for your figures.
      </p>
      <h2>How many months of cover?</h2>
      <p>
        Three months is a common starting point. Six months is a common
        choice when a household depends on one income, or when income is
        irregular, as with freelance work. The number of months is a choice
        about how much disruption the fund should cover, not something the
        calculator can decide for you — and this guide does not recommend a
        number of months for any particular person.
      </p>
      <h2>Check your own figures</h2>
      <p>
        Add up your own essential monthly spending and enter it in the
        emergency fund calculator in the calculators hub — free, no sign-up,
        calculation in your browser. It returns your fund target from your
        own figures.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>What counts as essential spending?</h3>
      <p>
        Housing, food, transport, utilities, insurance, and minimum debt
        payments — the costs that continue whether or not income does.
        Subscriptions, dining out, and holidays are not essential spending
        for this calculation, even if they are regular.
      </p>
      <h3>What if I cannot save the full target at once?</h3>
      <p>
        Build it in stages. One month of cover is a start, and the target
        stays the same while you build towards it — the calculator shows the
        target, and how fast you reach it depends on what you can set aside
        each month.
      </p>
      <h3>Does the calculator predict emergencies?</h3>
      <p>
        No. It multiplies your spending by the months of cover you choose.
        It cannot predict what will happen, when, or how much it will cost —
        it only turns your own spending into a target amount.
      </p>
      <h2>Source and limits</h2>
      <p>
        This guide uses no external income data: the fund target is your own
        essential monthly spending multiplied by the months of cover you
        choose. It assumes your spending stays steady, it does not predict
        emergencies, and the worked example uses round illustrative numbers.
        This is a planning tool, not financial advice.
      </p>
      <p>
        <Link href="/calculators/">All calculators</Link>
        {' '}· <Link href="/guides/">All guides</Link>
      </p>
    </GuideArticle>
  );
}

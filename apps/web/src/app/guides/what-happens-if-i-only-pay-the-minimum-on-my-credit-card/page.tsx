import type { Metadata } from 'next';
import Link from 'next/link';
import GuideArticle from '../../../components/guide-article';

export const metadata: Metadata = {
  title: 'What happens if I only pay the minimum on my credit card?',
  description:
    'Paying only the minimum mostly covers that month’s interest, so the balance falls slowly and the total interest can exceed the original purchase — run your own balance, rate and payment through the minimum-payment calculator.',
  alternates: { canonical: '/guides/what-happens-if-i-only-pay-the-minimum-on-my-credit-card/' },
};

export default function WhatHappensIfIOnlyPayTheMinimumOnMyCreditCard() {
  return (
    <GuideArticle
      description={"Paying only the minimum mostly covers that month’s interest, so the balance falls slowly and the total interest can exceed the original purchase — run your own balance, rate and payment through the minimum-payment calculator."}
      canonical={"/guides/what-happens-if-i-only-pay-the-minimum-on-my-credit-card/"}
      title={"What happens if I only pay the minimum on my credit card?"}
      answer={<>
        <strong>Answer first:</strong> A minimum payment mostly covers the
        interest charged that month, so only a small part of it reduces the
        balance. On a $1,000 balance at 24% APR with a fixed $25 payment, the
        first payment covers $20 of interest and only $5 of the balance — and
        paying $25 a month takes 82 months and $1,031.90 of interest in total.
        Enter your own balance, rate and payment in the minimum-payment
        calculator to see your own figures.
      </>}
    >
      <h2>The calculation: what a minimum payment covers</h2>
      <p>
        The card issuer sets the minimum payment, commonly a small percentage
        of the balance or a fixed amount, whichever is higher — the exact
        formula varies by card. Each month, interest is added to the balance
        first: roughly the balance multiplied by the annual rate divided by
        12. The payment then covers that interest, and only what is left
        over reduces the balance. When the balance is large compared with the
        payment, most of the payment is interest and the balance barely moves.
      </p>
      <h2>A worked example</h2>
      <p>
        Suppose the balance is $1,000, the rate is 24% APR, and the payment is
        a fixed $25 a month, with no new purchases and no fees. In the first
        month, interest is $20.00 ($1,000 × 24% ÷ 12), so $20 of the $25
        payment is interest and only $5 reduces the balance, leaving $995.
        After 12 months of $25 payments the balance is still $932.94 — of the
        $300 paid in the first year, $232.94 was interest and only $67.06
        reduced the balance. Paying $25 a month until the balance reaches zero
        takes 82 months, with $1,031.90 of interest in total, so $2,031.90 is
        paid for the original $1,000. The example uses round illustrative
        numbers and a fixed payment — your own rate and payment are the inputs
        that matter, and the calculator does the arithmetic for your figures.
      </p>
      <h2>Why the balance falls slowly at first</h2>
      <p>
        The interest share is largest at the start, when the balance is
        highest, and it shrinks as the balance falls — so more of each later
        payment reaches the balance. That is also why a larger payment changes
        the result so much: every extra dollar above the interest goes
        straight to the balance, and a smaller balance means less interest
        the next month. The minimum-payment calculator shows this month by
        month, so the effect of a larger payment is visible in the figures
        rather than stated as a recommendation.
      </p>
      <h2>Check your own figures</h2>
      <p>
        Enter your own balance, annual rate and monthly payment in the
        minimum-payment calculator in the calculators hub — free, no sign-up,
        calculation in your browser. It returns how long the balance takes to
        clear and how much interest is paid in total, from your own figures.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>Why does my balance barely move when I pay the minimum?</h3>
      <p>
        Because the payment covers the interest charged that month first, and
        only the remainder reduces the balance. When the balance is large
        relative to the payment, the interest is most of the payment — in the
        worked example above, $20 of the first $25 payment was interest.
      </p>
      <h3>How is the minimum payment set?</h3>
      <p>
        The card issuer sets it, commonly as a small percentage of the balance
        or a fixed amount, whichever is higher. The exact formula, the rate
        and any fees vary by card, so the figures on your own statement are
        the ones that apply to you.
      </p>
      <h3>What if I pay more than the minimum?</h3>
      <p>
        Every dollar above the interest goes to the balance, and a smaller
        balance means less interest the next month. The calculator shows how
        much a larger payment shortens the payoff time and reduces total
        interest for your own balance and rate — it does not recommend a
        payment amount for any particular person.
      </p>
      <h3>Does the calculator tell me what to do about my debt?</h3>
      <p>
        No. It turns your own balance, rate and payment into a payoff time
        and a total interest figure. It does not give debt advice, and it does
        not account for fees, penalty rates, or new purchases unless you
        include them in the figures you enter.
      </p>
      <h2>Source and limits</h2>
      <p>
        This guide uses no external income data: the figures come from your
        own balance, rate and payment. The worked example assumes a $1,000
        balance, 24% APR, a fixed $25 monthly payment, no new purchases and
        no fees — minimum-payment formulas, rates and fees vary by card, so
        your own statement is the source for your figures. This is a planning
        tool, not debt advice.
      </p>
      <p>
        <Link href="/calculators/">All calculators</Link>
        {' '}· <Link href="/guides/">All guides</Link>
      </p>
    </GuideArticle>
  );
}

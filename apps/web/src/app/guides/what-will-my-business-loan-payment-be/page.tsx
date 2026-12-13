import type { Metadata } from 'next';
import Link from 'next/link';
import GuideArticle from '../../../components/guide-article';

export const metadata: Metadata = {
  title: 'What will my business loan payment be — and how much loan can I afford?',
  description:
    'A business loan payment depends on three inputs only: loan amount, interest rate, and term. A longer term lowers the monthly payment but raises total interest. Run your own figures in the free business loan payment calculator — no sign-up, calculation in your browser.',
  alternates: { canonical: '/guides/what-will-my-business-loan-payment-be/' },
};

export default function WhatWillMyBusinessLoanPaymentBe() {
  return (
    <GuideArticle
      description={"A business loan payment depends on three inputs only: loan amount, interest rate, and term. A longer term lowers the monthly payment but raises total interest. Run your own figures in the free business loan payment calculator — no sign-up, calculation in your browser."}
      canonical={"/guides/what-will-my-business-loan-payment-be/"}
      title="What will my business loan payment be — and how much loan can I afford?"
      answer={<>
        <strong>Answer first:</strong> The monthly payment depends on three
        inputs only — loan amount, interest rate, and term. A longer term
        lowers the monthly payment but raises the total interest you pay.
        Affordability is best judged as the payment as a share of your
        average monthly revenue or cash flow, not by the loan amount alone.
      </>}
    >
      <h2>The three inputs that decide the payment</h2>
      <p>
        Every fixed-rate loan payment is set by the same three numbers: how
        much you borrow, the annual interest rate, and how many months you
        take to repay it. Each monthly payment covers that month&apos;s
        interest first, and the rest reduces the balance. Early payments are
        mostly interest; later payments are mostly principal. Nothing else
        changes the payment — fees, a deposit, or a balloon payment are
        separate from the regular monthly figure.
      </p>
      <h2>A worked example</h2>
      <p>
        Borrow $50,000 at 8% a year, repaid over 5 years (60 months). The
        monthly payment is about $1,014. Over the full term you pay about
        $60,800 in total, of which about $10,800 is interest. The same loan
        over 3 years costs about $1,567 a month but only about $6,400 in
        total interest; over 7 years it costs about $779 a month but about
        $15,500 in total interest. Shorter is cheaper overall; longer is
        easier month to month.
      </p>
      <h2>How much loan can you afford?</h2>
      <p>
        Work from the payment, not the loan amount. Take your average
        monthly revenue or cash flow over several months — a single good
        month overstates what you can safely pay — and see what share of it
        the monthly payment would take. Then check the slow months: if the
        payment still fits in a bad month, with room left for rent, wages,
        and other costs, the loan is affordable on those figures. If it only
        fits in a good month, it is not.
      </p>
      <h2>Check your own figures</h2>
      <p>
        Run your own loan amount, rate, and term in the free business loan
        payment calculator in the calculators hub — free, no sign-up,
        calculation in your browser.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>Does a longer term always cost more?</h3>
      <p>
        In total interest, yes — you pay interest for more months. The
        monthly payment is lower, so a longer term trades a smaller monthly
        bill for a larger total cost.
      </p>
      <h3>What if the rate is variable?</h3>
      <p>
        Then the payment can change when the rate changes. The figures above
        assume a fixed rate for the whole term; a variable-rate loan needs
        re-checking whenever the rate moves.
      </p>
      <h3>Is the calculator figure what the lender will charge?</h3>
      <p>
        No. Rates, fees, and terms vary by lender and by the borrower&apos;s
        credit profile, and fees are not included in the payment figure. The
        calculator gives a planning estimate for comparing options, not a
        loan offer or an approval.
      </p>
      <h2>Source and limits</h2>
      <p>
        The payment is arithmetic from the amount, rate, and term you enter.
        No rate is quoted here as if it were an offer. The result assumes a
        fixed rate, equal monthly payments, and no extra fees or missed
        payments. It is a planning estimate, not a loan approval and not
        financial advice.
      </p>
      <p>
        <Link href="/calculators/">All calculators</Link>
        {' '}· <Link href="/guides/">All guides</Link>
      </p>
    </GuideArticle>
  );
}

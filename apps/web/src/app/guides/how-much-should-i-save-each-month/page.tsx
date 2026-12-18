import type { Metadata } from 'next';
import Link from 'next/link';
import GuideArticle from '../../../components/guide-article';

export const metadata: Metadata = {
  title: 'How much should I save each month?',
  description:
    'A common starting point is the 50/30/20 split — 50% needs, 30% wants, 20% saving and debt payoff, applied to after-tax pay — then adjust the saving share to your own goal and timeline. Test your own pay in the budget splitter.',
  alternates: { canonical: '/guides/how-much-should-i-save-each-month/' },
};

export default function HowMuchShouldISaveEachMonth() {
  return (
    <GuideArticle
      description={"A common starting point is the 50/30/20 split — 50% needs, 30% wants, 20% saving and debt payoff, applied to after-tax pay — then adjust the saving share to your own goal and timeline. Test your own pay in the budget splitter."}
      canonical={"/guides/how-much-should-i-save-each-month/"}
      title="How much should I save each month?"
      answer={<>
        <strong>Answer first:</strong> A common starting point is the
        50/30/20 split of your after-tax pay: 50% for needs, 30% for wants,
        and 20% for saving and debt payoff. The 20% is the starting saving
        share, not a fixed rule — adjust it to your own goal and timeline.
        Run your own after-tax pay through the budget splitter to see what
        each share comes to in dollars.
      </>}
    >
      <h2>The calculation: the 50/30/20 split</h2>
      <p>
        The 50/30/20 split divides after-tax pay into three shares. Needs
        take 50%: housing, food, transport, utilities, insurance, and
        minimum debt payments — the costs that keep life running. Wants
        take 30%: dining out, subscriptions, holidays, and the rest of
        the spending that is nice to have but not essential. Saving and
        debt payoff take the remaining 20%: money set aside for goals
        and money paid above the minimum on debts.
      </p>
      <h2>A worked example</h2>
      <p>
        Suppose your after-tax pay is $4,000 a month. The 50/30/20 split
        gives $2,000 for needs (50% × $4,000), $1,200 for wants (30% ×
        $4,000), and $800 for saving and debt payoff (20% × $4,000).
        The example uses round illustrative numbers — your own after-tax
        pay is the input that matters, and the budget splitter does the
        arithmetic for your figures.
      </p>
      <h2>Adjusting the saving share</h2>
      <p>
        The saving share is the one to adjust first. A bigger goal or a
        shorter timeline calls for a larger share; a smaller goal or a
        longer timeline can take a smaller one. If your needs already
        take more than 50% of your pay, the split is a target to move
        towards, not a pass-or-fail test — the shares are a starting
        point for planning, and this guide does not prescribe a saving
        amount for any particular person.
      </p>
      <h2>Check your own figures</h2>
      <p>
        Enter your own after-tax pay in the budget splitter in the
        calculators hub — free, no sign-up, calculation in your browser.
        It returns the three shares from your own pay, so you can see
        what 20% actually means in dollars for you.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>Is the 50/30/20 split a rule I must follow?</h3>
      <p>
        No. It is a rule of thumb — a common starting point for dividing
        after-tax pay. Your own costs, goals, and timeline decide the
        shares that fit, and the split does not account for high-interest
        debt, which usually comes first.
      </p>
      <h3>What counts as needs, and what counts as wants?</h3>
      <p>
        Needs are housing, food, transport, utilities, insurance, and
        minimum debt payments — the costs that continue whether or not
        you spend on anything else. Wants are dining out, subscriptions,
        holidays, and other spending that is nice to have but not
        essential. The line is yours to draw: the split only asks that
        the three shares add up to your after-tax pay.
      </p>
      <h3>What if my needs already take more than 50%?</h3>
      <p>
        Then 50% for needs is a target to move towards rather than a
        figure you must hit today. Start from your actual shares, and
        use the splitter to see what a small shift — a few percent from
        wants to saving, for example — looks like in dollars.
      </p>
      <h3>Where does high-interest debt fit?</h3>
      <p>
        The 20% share covers saving and debt payoff together, and
        high-interest debt usually comes first within it — paying it
        down frees the share for saving sooner. The splitter shows the
        size of the share; it does not decide how to divide it between
        saving and debt.
      </p>
      <h2>Source and limits</h2>
      <p>
        This guide uses no external income data: the saving amount is
        your own after-tax pay multiplied by the share you choose. The
        50/30/20 split is a rule of thumb, not a prescription, and it
        does not account for high-interest debt, which usually comes
        first. The worked example uses round illustrative numbers.
        This is a planning tool, not financial advice.
      </p>
      <p>
        <Link href="/calculators/">All calculators</Link>
        {' '}· <Link href="/guides/">All guides</Link>
      </p>
    </GuideArticle>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import GuideArticle from '../../../components/guide-article';

export const metadata: Metadata = {
  title: 'How much gain do I need to recover from a loss?',
  description:
    'A 20% loss needs a 25% gain, and a 50% loss needs a 100% gain. The required gain is the loss divided by what is left — loss ÷ (1 − loss). Run your own drawdown in the free drawdown recovery calculator — no sign-up, calculation in your browser.',
  alternates: { canonical: '/guides/how-much-gain-do-i-need-to-recover-from-a-loss/' },
};

export default function HowMuchGainDoINeedToRecoverFromALoss() {
  return (
    <GuideArticle
      description={"A 20% loss needs a 25% gain, and a 50% loss needs a 100% gain. The required gain is the loss divided by what is left — loss ÷ (1 − loss). Run your own drawdown in the free drawdown recovery calculator — no sign-up, calculation in your browser."}
      canonical={"/guides/how-much-gain-do-i-need-to-recover-from-a-loss/"}
      title="How much gain do I need to recover from a loss?"
      answer={<>
        <strong>Answer first:</strong> Required gain = loss ÷ (1 − loss). A
        20% loss needs a 25% gain, a 50% loss needs a 100% gain, and a 90%
        loss needs a 900% gain. The gain is always larger than the loss,
        because it has to be earned on the smaller amount that is left.
      </>}
    >
      <h2>Why the gain is bigger than the loss</h2>
      <p>
        A loss shrinks the base the recovery is earned on. Start with $1,000
        and lose 20%, and you hold $800. A 20% gain on $800 is only $160, which
        leaves you at $960 — still short. To get back to $1,000 you need $200
        of gain on $800, which is 25%. The deeper the loss, the smaller the
        remaining base, and the steeper the climb back.
      </p>
      <h2>The formula, in plain terms</h2>
      <p>
        Divide the loss by what is left after it: loss ÷ (1 − loss). For a 10%
        loss, that is 0.10 ÷ 0.90 = 11.1%. For a 25% loss, it is 0.25 ÷ 0.75 =
        33.3%. For a 50% loss, it is 0.50 ÷ 0.50 = 100%. The table below shows
        the common cases.
      </p>
      <h2>Worked examples</h2>
      <p>
        A 10% loss needs an 11.1% gain. A 20% loss needs a 25% gain. A 30%
        loss needs a 42.9% gain. A 50% loss needs a 100% gain — the value must
        double. A 75% loss needs a 300% gain. A 90% loss needs a 900% gain.
        Each step down costs more than the last to undo, which is why avoiding
        a deep loss matters more than chasing a large gain.
      </p>
      <h2>Check your own figures</h2>
      <p>
        Enter your own drawdown in the free drawdown recovery calculator in
        the calculators hub — free, no sign-up, calculation in your browser.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>Does adding new money change the required gain?</h3>
      <p>
        Yes, in practice. New contributions raise the balance directly, so
        the investment itself has less to recover. The formula above describes
        recovery from investment gains alone, with no new money added and no
        withdrawals taken out.
      </p>
      <h3>Does this mean a loss will recover?</h3>
      <p>
        No. The formula is arithmetic on your own figures — it says how large
        a gain would have to be, not that the gain will happen. A holding can
        stay down, fall further, or never return to its earlier value.
      </p>
      <h3>Do fees and taxes change the numbers?</h3>
      <p>
        Yes. Fees and taxes reduce the amount that compounds, so the gain
        needed in practice can be higher than the formula shows. The formula
        ignores fees, taxes, contributions, and withdrawals.
      </p>
      <h2>Source and limits</h2>
      <p>
        This is arithmetic on the reader&apos;s own figures, not a prediction
        that any investment will recover, and not investment advice. It does
        not account for new contributions, withdrawals, fees, or taxes.
      </p>
      <p>
        <Link href="/calculators/">All calculators</Link>
        {' '}· <Link href="/guides/">All guides</Link>
      </p>
    </GuideArticle>
  );
}

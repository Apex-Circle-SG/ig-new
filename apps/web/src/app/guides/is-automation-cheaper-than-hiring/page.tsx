import type { Metadata } from 'next';
import Link from 'next/link';
import GuideArticle from '../../../components/guide-article';

export const metadata: Metadata = {
  title: 'Is automation cheaper than hiring? How to compare the cost',
  description:
    'Compare the fully loaded cost of a hire with the cost of automation for the same workload: salary plus benefits, overhead, and management time against tool subscription, setup, and supervision time. Run your own figures in the free cost-of-automation calculator — no sign-up, calculation in your browser.',
  alternates: { canonical: '/guides/is-automation-cheaper-than-hiring/' },
};

export default function IsAutomationCheaperThanHiring() {
  return (
    <GuideArticle
      description={"Compare the fully loaded cost of a hire with the cost of automation for the same workload: salary plus benefits, overhead, and management time against tool subscription, setup, and supervision time. Run your own figures in the free cost-of-automation calculator — no sign-up, calculation in your browser."}
      canonical={"/guides/is-automation-cheaper-than-hiring/"}
      title="Is automation cheaper than hiring? How to compare the cost"
      answer={<>
        <strong>Answer first:</strong> Compare the fully loaded cost of the
        hire (salary plus benefits, overhead, and management time) with the
        automation cost (tool subscription plus setup and supervision time)
        for the same workload — and value the hours saved at a realistic
        hourly rate, not at zero. Automation is cheaper only when its total
        cost is lower than the hire&apos;s total cost for the same work done.
      </>}
    >
      <h2>The two totals to compare</h2>
      <p>
        Put the same workload on both sides of the comparison. The hire side
        is the fully loaded cost: salary, plus benefits, plus overhead such
        as equipment and workspace, plus the management time spent recruiting,
        training, and supervising. The automation side is the tool
        subscription, plus the one-off setup time, plus the ongoing time
        spent supervising and fixing what the tool does. Comparing a bare
        salary with a bare subscription price leaves out most of the real
        cost on both sides.
      </p>
      <h2>Value the hours saved at a real hourly rate</h2>
      <p>
        The hours an automation saves are only worth something if the time
        is valued. Multiply the hours saved by a realistic hourly rate — for
        example, the loaded hourly cost of the person who would otherwise do
        the work, or the value of the work that person could do instead.
        Valuing saved hours at zero makes any tool look cheap, because the
        benefit side of the comparison disappears. The rate you choose is
        the single most important input in the comparison.
      </p>
      <h2>A worked example</h2>
      <p>
        Suppose a repetitive task takes 10 hours a week of staff time, and
        the loaded cost of that time is $40 an hour. That is about $1,730 a
        month of staff time (10 hours × 4.33 weeks × $40). Suppose an
        automation tool costs $150 a month, takes 8 hours to set up once
        ($320 at the same $40 rate), and needs 2 hours a month of supervision
        ($80). After setup, the automation costs about $230 a month against
        $1,730 of staff time — cheaper on those figures, and the one-off
        setup cost is recovered in under a month. Change any input and the
        answer can flip: a $1,500-a-month tool, or 10 hours a month of
        supervision, would make the hire cheaper.
      </p>
      <h2>Check your own figures</h2>
      <p>
        Enter your own hours, hourly value, and tool costs in the free
        cost-of-automation calculator in the calculators hub — free, no
        sign-up, calculation in your browser.
      </p>
      <h2>Frequently asked questions</h2>
      <h3>Does automation always save money?</h3>
      <p>
        No. If the tool is expensive, setup takes long, supervision is heavy,
        or only a small share of the work is truly repetitive, the hire can
        be cheaper. The comparison only works when both totals are counted
        honestly.
      </p>
      <h3>What if only part of the work can be automated?</h3>
      <p>
        Then compare only the automatable share. The rest of the work still
        needs a person, and the supervision time the tool needs still counts
        as a cost. A task that is half repetitive saves half the hours, not
        all of them.
      </p>
      <h3>Is the calculator result a recommendation to automate or hire?</h3>
      <p>
        No. It is a planning estimate from your own inputs. It does not
        judge whether a given task can be automated well, and it is not a
        hiring recommendation.
      </p>
      <h2>Source and limits</h2>
      <p>
        The result depends entirely on the reader&apos;s own inputs,
        especially how much of the work is truly repetitive. It does not prove
        that a given task can be automated well. The worked example uses
        round illustrative numbers, not quoted wage or tool-price figures.
        This is a planning estimate, not a hiring recommendation and not
        financial advice.
      </p>
      <p>
        <Link href="/calculators/">All calculators</Link>
        {' '}· <Link href="/guides/">All guides</Link>
      </p>
    </GuideArticle>
  );
}

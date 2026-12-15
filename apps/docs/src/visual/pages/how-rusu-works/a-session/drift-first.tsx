import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { StoryStop } from '@/figure/figure-story';
import { Mark } from '@/figure/flip';
import { Commit } from '@/figure/history';
import { Part } from '@/figure/part';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { ReasonNote } from '@/visual/pages/how-rusu-works/maintaining-it/keeping-the-plans-true/what-is-true-now/reason-note';
import { markOf } from '@/visual/pages/how-rusu-works/parts';

import {
  BASE_STEP,
  Chips,
  CodeGroups,
  DRIFT_LINES,
  Edges,
  FIRST_CODE,
  FIRST_EDGES,
  FIRST_TREE,
  Ground,
  type Layout,
  Links,
  NextAgents,
  Plans,
  Request,
  STORY,
  StaleRing,
  TALL,
  WIDE,
  beadAt,
  beadLeg,
  capsuleOf,
  cardLeg,
  checkOn,
  chipOf,
  codeLeg,
  driftBox,
  planLeg,
} from './scene';

const NAME = 'Drift first';

const LABEL =
  'Drift first. One project holds its plan folders at the left and its code at the right, with the history of commits under it, ending on the commit and the stamp of the session before. The plan folders hold README.md, website/ with sign-in.md and account.md, and payments/ with refunds.md, with the cursor on account.md. A commit changes the code of sign-in after its stamp, a coral bead on the history. DRIFT.md appears beside the tree, naming sign-in.md, and the plan of sign-in is marked out of date. Agent a7f2 arrives with its request, a history of refunds, which waits, and reads DRIFT.md first, because a stale plan would mislead the work. It reads the code of sign-in and brings its plan back to true. It commits and stamps sign-in again, and DRIFT.md is gone.';

const SUMMARY = 'a session starts with drift: it is reconciled before the request';

const STEPS: FigureStep[] = [
  { text: 'a commit changes the code of sign-in after its stamp' },
  { text: 'DRIFT.md names the plan of sign-in, now out of date' },
  { agent: 'a7f2', text: 'arrives with a request, and reads DRIFT.md first' },
  { agent: 'a7f2', text: 'reads the code of sign-in' },
  { agent: 'a7f2', text: 'brings the plan of sign-in back to true' },
  { agent: 'a7f2', text: 'commits and stamps it again, and DRIFT.md is gone' },
];

const WAITS = 'a stale plan would mislead the work';

const FLAGGED_STEP = 2;
const ARRIVED_STEP = 3;
const TRUE_STEP = 5;
const GONE_STEP = 6;

const AGENT = 'agent';

const DRIFT_STOP = 0;
const CODE_STOP = 1;
const PLAN_STOP = 2;
const STAMP_STOP = 4;

const STEP_STOPS = [ABSENT, ABSENT, DRIFT_STOP, CODE_STOP, PLAN_STOP, STAMP_STOP];

const CHANGED_MS = 1300;
const FIX_COMMIT_MS = 900;
const FIX_STAMP_MS = 2000;
const GONE_MS = 2300;

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    cardLeg(layout, driftBox(layout)),
    codeLeg(layout, 'signIn'),
    planLeg(layout, 'signIn'),
    beadLeg(layout, 'fixCommit'),
    beadLeg(layout, 'fixStamp'),
  ],
  exit: layout.exit,
});

const drawingOf = (layout: Layout) => {
  const signIn = capsuleOf(layout, 'signIn');
  const signInChip = chipOf(layout, 'signIn');
  const drift = driftBox(layout);
  const changed = beadAt(layout, 'changed');

  return (
    <>
      <Ground layout={layout} beads={[{ at: 'lastCommit' }, { at: 'lastStamp' }]} />
      <Part steps={[BASE_STEP]}>
        <CodeGroups layout={layout} />
        <Chips layout={layout} ids={FIRST_CODE} delay={400} />
        <Edges layout={layout} ids={FIRST_EDGES} delay={300} />
        <Links layout={layout} ids={FIRST_CODE} delay={900} />
      </Part>
      <Plans layout={layout} plans={FIRST_TREE} delay={350} steps={[BASE_STEP]} />
      <Commit {...changed} kind='changed' label='sign-in' delay={CHANGED_MS} steps={[BASE_STEP]} />
      <Part steps={[BASE_STEP]} until={FLAGGED_STEP}>
        <Ping
          x={signInChip.x + signInChip.width / 2}
          y={signInChip.y + signInChip.height / 2}
          r={signInChip.width / 2 + 6}
          delay={CHANGED_MS}
        />
      </Part>
      <Part steps={[FLAGGED_STEP]} until={TRUE_STEP}>
        <StaleRing box={signIn} />
      </Part>
      <Part steps={[FLAGGED_STEP]} until={GONE_STEP}>
        <Added step={FLAGGED_STEP} box={drift} corner={20}>
          <Sheet {...drift} owner='engine' name='DRIFT.md' lines={DRIFT_LINES} />
        </Added>
      </Part>
      <Part steps={[GONE_STEP]} until={GONE_STEP + 1}>
        <g data-act='' style={{ animation: `figure-gone 700ms ease-in ${GONE_MS}ms both` }}>
          <Sheet {...drift} owner='engine' name='DRIFT.md' lines={DRIFT_LINES} />
        </g>
      </Part>
      <Request layout={layout} steps={[ARRIVED_STEP]} />
      <ReasonNote at={layout.reason} step={ARRIVED_STEP} text={WAITS} />
      <Part steps={[GONE_STEP]}>
        <Commit {...beadAt(layout, 'fixCommit')} delay={FIX_COMMIT_MS} />
        <Commit {...beadAt(layout, 'fixStamp')} kind='stamp' delay={FIX_STAMP_MS} />
      </Part>
      <OnArrival actor={AGENT} stop={DRIFT_STOP}>
        <ReadSweep {...drift} corner={20} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <ReadSweep {...signInChip} corner={9} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={PLAN_STOP} still={<Mark {...markOf(signIn)} kind='holds' />}>
        {checkOn(signIn)}
      </OnArrival>
      <Actor
        id={AGENT}
        route={agentRoute(layout)}
        stepStops={STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <NextAgents layout={layout} stepCount={STEPS.length} path={['root', 'payments', 'refunds']} code='refunds' />
    </>
  );
};

export const DriftFirst = () => (
  <StoryStop story={STORY} index={0} name={NAME} steps={STEPS}>
    <Figure
      label={LABEL}
      summary={SUMMARY}
      steps={STEPS}
      wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
      tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
      isNarrated={false}
    />
  </StoryStop>
);

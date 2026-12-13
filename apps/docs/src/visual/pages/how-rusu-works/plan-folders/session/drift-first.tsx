import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Mark } from '@/figure/flip';
import { Commit } from '@/figure/history';
import { Part } from '@/figure/part';
import { type PlanState, PlanTree } from '@/figure/plan-tree';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { type Box, markOf } from '@/visual/pages/how-rusu-works/parts';

import {
  BASE_STEP,
  Ground,
  type Layout,
  NextAgents,
  type PlanId,
  TALL,
  WIDE,
  beadAt,
  capsuleOf,
  checkOn,
  chipOf,
  codeLeg,
  lastSession,
  planLeg,
  planOf,
  standLeg,
} from './scene';

const LABEL =
  'The start of a session. The project holds a website with sign-in and account, and payments with refunds, and its plan folders hold the same tree, with the cursor on account. The code of sign-in changes in a commit after its plan was last stamped, and DRIFT.md appears in the plan folders, while the plan of sign-in is marked out of date. Agent a7f2 arrives with a request, and goes to DRIFT.md before anything else. It reads the code of sign-in and brings its plan back to true. DRIFT.md is struck and gone, and only then can the request start. Agent after agent then walks down the tree, to the code and its plan, and out through a commit and a stamp.';

const SUMMARY = 'a session starts with drift: it is reconciled before the request';

const STEPS: FigureStep[] = [
  { text: 'the code of sign-in changes after its plan was stamped' },
  { text: 'DRIFT.md flags the plan of sign-in' },
  { agent: 'a7f2', text: 'arrives with a request, and goes to DRIFT.md first' },
  { agent: 'a7f2', text: 'reads the code of sign-in' },
  { agent: 'a7f2', text: 'brings the plan of sign-in back to true' },
  { agent: 'a7f2', text: 'DRIFT.md is gone, and the request can start' },
];

const FLAGGED_STEP = 2;
const TRUE_STEP = 5;
const GONE_STEP = 6;
const AFTER_STEPS = STEPS.length + 1;

const AGENT = 'agent';

const DRIFT_STOP = 0;
const CODE_STOP = 1;
const PLAN_STOP = 2;
const GONE_STOP = 3;

const STEP_STOPS = [ABSENT, ABSENT, DRIFT_STOP, CODE_STOP, PLAN_STOP, GONE_STOP];

const DRIFT_FILE = 'DRIFT.md';
const DRIFT_CORNER = 13;
const STALE_GAP = 4;
const GONE_AFTER_MS = 900;
const CHANGED_MS = 1300;

const driftBox = (layout: Layout): Box => ({ ...layout.drift, width: fileWidth(DRIFT_FILE), height: 44 });

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    standLeg(layout.driftStand),
    codeLeg(layout, 'signIn'),
    planLeg(layout, 'signIn'),
    standLeg(layout.driftStand),
  ],
  exit: layout.exit,
});

const StaleRing = ({ box }: { box: Box }) => (
  <>
    <rect
      x={box.x - STALE_GAP}
      y={box.y - STALE_GAP}
      width={box.width + STALE_GAP * 2}
      height={box.height + STALE_GAP * 2}
      rx={box.height / 2 + STALE_GAP}
      fill='none'
      strokeWidth='1.6'
      strokeDasharray='4 5'
      className='stroke-coral'
    />
    <Mark {...markOf(box)} kind='stale' />
  </>
);

const drawingOf = (layout: Layout) => {
  const plan = (id: PlanId, state: PlanState, isCursor = false) => planOf(layout, id, state, isCursor);
  const signIn = capsuleOf(layout, 'signIn');
  const signInChip = chipOf(layout, 'signIn');
  const drift = driftBox(layout);

  return (
    <>
      <Ground layout={layout} />
      <PlanTree
        plans={[
          plan('root', 'started'),
          plan('website', 'started'),
          plan('payments', 'done'),
          plan('signIn', 'done'),
          plan('account', 'started', true),
          plan('refunds', 'done'),
        ]}
        delay={300}
        steps={[BASE_STEP]}
      />
      <Commit
        {...beadAt(layout, layout.changed)}
        kind='changed'
        label='sign-in'
        delay={CHANGED_MS}
        steps={[BASE_STEP]}
      />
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
        <Added step={FLAGGED_STEP} box={drift} corner={DRIFT_CORNER}>
          <FileCard {...layout.drift} name={DRIFT_FILE} owner='agent' />
        </Added>
      </Part>
      <Part steps={[TRUE_STEP]} until={GONE_STEP}>
        <FileCard {...layout.drift} name={DRIFT_FILE} owner='agent' />
      </Part>
      <Part steps={[GONE_STEP]} until={AFTER_STEPS}>
        <g data-act='' style={{ animation: `figure-gone 700ms ease-in ${GONE_AFTER_MS}ms both` }}>
          <FileCard {...layout.drift} name={DRIFT_FILE} owner='agent' state='struck' />
        </g>
      </Part>
      <OnArrival actor={AGENT} stop={DRIFT_STOP}>
        <ReadSweep {...drift} corner={DRIFT_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <ReadSweep {...signInChip} corner={9} />
      </OnArrival>
      <OnArrival
        actor={AGENT}
        stop={PLAN_STOP}
        still={
          <Part steps={[TRUE_STEP]}>
            <Mark {...markOf(signIn)} kind='holds' />
          </Part>
        }
      >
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
      <NextAgents layout={layout} stepCount={STEPS.length} beads={lastSession(layout)} />
    </>
  );
};

export const DriftFirst = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

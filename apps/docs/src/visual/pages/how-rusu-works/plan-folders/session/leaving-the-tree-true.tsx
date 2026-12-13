import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Mark } from '@/figure/flip';
import { Commit, type CommitKind, HoldsRing, Landing } from '@/figure/history';
import { Part } from '@/figure/part';
import { type PlanState, PlanTree } from '@/figure/plan-tree';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import {
  BASE_STEP,
  Change,
  Cursor,
  Ground,
  type Layout,
  NextAgents,
  type PlanId,
  TALL,
  WIDE,
  beadAt,
  beadLeg,
  capsuleOf,
  pingOn,
  planLeg,
  planOf,
  standBefore,
  standLeg,
} from './scene';

const LABEL =
  'Leaving the tree true. The project holds a website with sign-in and account, and payments with refunds and a ledger, and its plan folders hold the same tree, with the ledger a folder of store and view, all in progress, and the cursor on the ledger. Agent a7f2 has done its work. It sets the markers on what it worked: store, view and the ledger are done. It carries the change up the tree: payments is done again, and the cursor moves on to account. It commits the code and the plans, a commit at the end of the history. It stamps coverage last, a second commit with a mint ring. A last check finds no drift. Agent after agent then walks down the tree, to the code and its plan, and out through a commit and a stamp.';

const SUMMARY = 'a session ends in a fixed order: the markers, a commit, and the stamp last';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'has done its work on the ledger and its parts' },
  { agent: 'a7f2', text: 'sets the markers on what it worked' },
  { agent: 'a7f2', text: 'carries them up the tree, and moves the cursor' },
  { agent: 'a7f2', text: 'commits the code and the plans' },
  { agent: 'a7f2', text: 'stamps coverage last' },
  { agent: 'a7f2', text: 'a last check finds no drift' },
];

const MARKERS_STEP = 2;
const CARRIED_STEP = 3;
const CHECKED_STEP = 6;

const AGENT = 'agent';

const PARTS_STOP = 0;
const LEDGER_STOP = 1;
const PAYMENTS_STOP = 2;
const COMMIT_STOP = 3;
const STAMP_STOP = 4;
const CHECK_STOP = 5;

const STEP_STOPS = [PARTS_STOP, LEDGER_STOP, PAYMENTS_STOP, COMMIT_STOP, STAMP_STOP, CHECK_STOP];

const CHECK_INSET = { x: 58, y: 22 };

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    planLeg(layout, 'view'),
    planLeg(layout, 'ledger'),
    planLeg(layout, 'payments'),
    beadLeg(layout, layout.commit),
    beadLeg(layout, layout.stamp),
    standLeg(layout.driftStand),
  ],
  exit: layout.exit,
});

interface NewCommitProps {
  layout: Layout;
  stop: number;
  at: number;
  kind: CommitKind;
  label: string;
}

const NewCommit = ({ layout, stop, at, kind, label }: NewCommitProps) => {
  const commit = <Commit {...beadAt(layout, at)} kind={kind} label={label} />;
  return (
    <OnArrival actor={AGENT} stop={stop} still={commit}>
      {commit}
      <Landing from={standBefore(layout, at)} to={beadAt(layout, at)} isStamp={kind === 'stamp'} />
    </OnArrival>
  );
};

const drawingOf = (layout: Layout) => {
  const plan = (id: PlanId, state: PlanState, isCursor = false) => planOf(layout, id, state, isCursor);
  const check = { x: layout.drift.x + CHECK_INSET.x, y: layout.drift.y + CHECK_INSET.y };

  return (
    <>
      <Ground layout={layout} />
      <WorkChip {...layout.chips.ledger} name='ledger' delay={750} steps={[BASE_STEP]} />
      <PlanTree
        plans={[
          plan('root', 'started'),
          plan('website', 'started'),
          plan('payments', 'started'),
          plan('signIn', 'done'),
          plan('account', 'started'),
          plan('refunds', 'done'),
          plan('ledger', 'started'),
          plan('store', 'started'),
          plan('view', 'started'),
        ]}
        delay={300}
        steps={[BASE_STEP]}
      />
      <Cursor layout={layout} plan={{ id: 'ledger', state: 'started' }} from={BASE_STEP} until={MARKERS_STEP} />
      <Change step={MARKERS_STEP} box={capsuleOf(layout, 'store')} plans={[plan('store', 'done')]} />
      <Change step={MARKERS_STEP} box={capsuleOf(layout, 'view')} plans={[plan('view', 'done')]} />
      <Change
        step={MARKERS_STEP}
        until={CARRIED_STEP}
        box={capsuleOf(layout, 'ledger')}
        plans={[plan('ledger', 'done', true)]}
      />
      <Part steps={[CARRIED_STEP]}>
        <PlanTree plans={[plan('ledger', 'done')]} />
      </Part>
      <Change step={CARRIED_STEP} box={capsuleOf(layout, 'payments')} plans={[plan('payments', 'done')]} />
      <Cursor layout={layout} plan={{ id: 'account', state: 'started' }} from={CARRIED_STEP} />
      <OnArrival actor={AGENT} stop={LEDGER_STOP}>
        {pingOn(capsuleOf(layout, 'ledger'))}
      </OnArrival>
      <OnArrival actor={AGENT} stop={PAYMENTS_STOP}>
        {pingOn(capsuleOf(layout, 'payments'))}
      </OnArrival>
      <NewCommit layout={layout} stop={COMMIT_STOP} at={layout.commit} kind='work' label='commit' />
      <NewCommit layout={layout} stop={STAMP_STOP} at={layout.stamp} kind='stamp' label='stamp' />
      <HoldsRing {...beadAt(layout, layout.stamp)} delay={300} steps={[CHECKED_STEP]} />
      <OnArrival
        actor={AGENT}
        stop={CHECK_STOP}
        still={
          <Part steps={[CHECKED_STEP]}>
            <Mark {...check} kind='holds' />
          </Part>
        }
      >
        <PopCheck {...check} />
      </OnArrival>
      <Actor
        id={AGENT}
        route={agentRoute(layout)}
        stepStops={STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <NextAgents layout={layout} stepCount={STEPS.length} beads={{ commit: layout.commit, stamp: layout.stamp }} />
    </>
  );
};

export const LeavingTheTreeTrue = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

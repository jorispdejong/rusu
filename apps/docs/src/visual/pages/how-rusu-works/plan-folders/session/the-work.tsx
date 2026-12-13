import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Part } from '@/figure/part';
import { type PlanState, PlanTree } from '@/figure/plan-tree';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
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
  capsuleOf,
  chipOf,
  codeLeg,
  lastSession,
  planLeg,
  planOf,
  unionOf,
} from './scene';

const LABEL =
  'The work, and the tree reshaped. The project holds a website with sign-in and account, and payments with refunds, and its plan folders hold the same tree, with a framed plan for the ledger under payments and the cursor on it. Agent a7f2 starts from the plan of the ledger. It works on the code of the ledger, which appears in payments, and on its plan, which is now in progress. The ledger grows parts of its own, store and view, so its plan file becomes a folder with a plan for each part. The agent works on each part, code and plan together. The tree now has the shape the agent would carve today, and reads as though it was always so. Agent after agent then walks down the tree, to the code and its plan, and out through a commit and a stamp.';

const SUMMARY = 'the code and its plan are worked together, and the tree takes the shape the work reveals';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'starts from the plan of the ledger' },
  { agent: 'a7f2', text: 'works on the code of the ledger' },
  { agent: 'a7f2', text: 'and on its plan, together' },
  { agent: 'a7f2', text: 'the ledger grows parts: its plan becomes a folder' },
  { agent: 'a7f2', text: 'works on each part, code and plan together' },
];

const CODE_STEP = 2;
const PLAN_STEP = 3;
const GROWN_STEP = 4;
const PARTS_STEP = 5;

const AGENT = 'agent';

const READ_STOP = 0;
const CODE_STOP = 1;
const PLAN_STOP = 2;
const PARTS_STOP = 3;
const PARTS_CODE_STOP = 4;

const STEP_STOPS = [READ_STOP, CODE_STOP, PLAN_STOP, PARTS_STOP, PARTS_CODE_STOP];

const CHIP_CORNER = 9;

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    planLeg(layout, 'ledger'),
    codeLeg(layout, 'ledger'),
    planLeg(layout, 'ledger'),
    planLeg(layout, 'store'),
    codeLeg(layout, 'ledger'),
  ],
  exit: layout.exit,
});

const drawingOf = (layout: Layout) => {
  const plan = (id: PlanId, state: PlanState, isCursor = false) => planOf(layout, id, state, isCursor);
  const ledger = capsuleOf(layout, 'ledger');
  const store = capsuleOf(layout, 'store');
  const view = capsuleOf(layout, 'view');
  const ledgerChip = chipOf(layout, 'ledger');

  return (
    <>
      <Ground layout={layout} />
      <PlanTree
        plans={[
          plan('root', 'started'),
          plan('website', 'started'),
          plan('payments', 'started'),
          plan('signIn', 'done'),
          plan('account', 'started'),
          plan('refunds', 'done'),
          plan('ledger', 'open'),
        ]}
        delay={300}
        steps={[BASE_STEP]}
      />
      <Part steps={[CODE_STEP]}>
        <Added step={CODE_STEP} box={ledgerChip} corner={CHIP_CORNER}>
          <WorkChip {...layout.chips.ledger} name='ledger' />
        </Added>
      </Part>
      <Change step={PLAN_STEP} box={ledger} plans={[plan('ledger', 'started')]} />
      <Change
        step={GROWN_STEP}
        box={unionOf([ledger, store, view])}
        plans={[plan('ledger', 'started'), plan('store', 'open'), plan('view', 'open')]}
      />
      <Change step={PARTS_STEP} box={store} plans={[plan('store', 'started')]} />
      <Change step={PARTS_STEP} box={view} plans={[plan('view', 'started')]} />
      <Cursor layout={layout} plan={{ id: 'ledger', state: 'open' }} from={BASE_STEP} until={PLAN_STEP} />
      <Cursor layout={layout} plan={{ id: 'ledger', state: 'started' }} from={PLAN_STEP} />
      <OnArrival actor={AGENT} stop={READ_STOP}>
        <ReadSweep {...ledger} corner={ledger.height / 2} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <Flash {...ledgerChip} corner={CHIP_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={PARTS_CODE_STOP}>
        <Flash {...ledgerChip} corner={CHIP_CORNER} />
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

export const TheWorkAndTheTreeReshaped = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

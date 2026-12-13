import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Part } from '@/figure/part';
import { type PlanState, PlanTree } from '@/figure/plan-tree';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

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
  lastSession,
  pingOn,
  planLeg,
  planOf,
  standLeg,
  unionOf,
} from './scene';

const LABEL =
  'A request that no plan holds yet. The project holds a website with sign-in and account, and payments with refunds, and its plan folders hold the same tree, with the cursor on account. Agent a7f2 arrives with a second request, for a history of refunds. It reads down the tree to payments, and no plan holds the request: its place under payments stands empty. It places a plan for it there first, the ledger, framed and open, with What & why and an Approach that reads TBD, and payments is in progress again. The cursor moves from account to the ledger. No work starts before the request has a place. Agent after agent then walks down the tree, to the code and its plan, and out through a commit and a stamp.';

const SUMMARY = 'a request no plan holds is placed in the tree before any work starts';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'arrives with a second request: a history of refunds' },
  { agent: 'a7f2', text: 'reads down the tree, and no plan holds it' },
  { agent: 'a7f2', text: 'places a plan for it under payments, framed' },
  { agent: 'a7f2', text: 'the cursor moves to it, before any work starts' },
];

const EMPTY_STEP = 2;
const PLACED_STEP = 3;
const CURSOR_STEP = 4;

const AGENT = 'agent';

const ENTRY_STOP = 0;
const ROOT_STOP = 1;
const PAYMENTS_STOP = 2;
const LEDGER_STOP = 3;

const STEP_STOPS = [ENTRY_STOP, PAYMENTS_STOP, LEDGER_STOP, LEDGER_STOP];

const EMPTY_DASH = '5 5';
const NOTE_DROP = 52;

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [standLeg(layout.entry), planLeg(layout, 'root'), planLeg(layout, 'payments'), planLeg(layout, 'ledger')],
  exit: layout.exit,
});

const EmptySlot = ({ box }: { box: Box }) => (
  <rect
    x={box.x}
    y={box.y}
    width={box.width}
    height={box.height}
    rx={box.height / 2}
    fill='none'
    strokeWidth='1.5'
    strokeDasharray={EMPTY_DASH}
    className='stroke-ink/35'
  />
);

const drawingOf = (layout: Layout) => {
  const plan = (id: PlanId, state: PlanState, isCursor = false) => planOf(layout, id, state, isCursor);
  const ledger = capsuleOf(layout, 'ledger');
  const payments = capsuleOf(layout, 'payments');

  return (
    <>
      <Ground layout={layout} />
      <PlanTree
        plans={[
          plan('root', 'started'),
          plan('website', 'started'),
          plan('payments', 'done'),
          plan('signIn', 'done'),
          plan('account', 'started'),
          plan('refunds', 'done'),
        ]}
        delay={300}
        steps={[BASE_STEP]}
      />
      <Cursor layout={layout} plan={{ id: 'account', state: 'started' }} from={BASE_STEP} until={CURSOR_STEP} />
      <Part steps={[EMPTY_STEP]} until={PLACED_STEP}>
        <EmptySlot box={ledger} />
      </Part>
      <Change
        step={PLACED_STEP}
        box={unionOf([payments, ledger])}
        plans={[plan('payments', 'started'), plan('ledger', 'open')]}
      />
      <Part steps={[PLACED_STEP]}>
        <FigureText
          x={layout.tree.ledger.x}
          y={layout.tree.ledger.y + NOTE_DROP}
          kind='mono'
          anchor='middle'
          className='fill-ink/55'
          delay={600}
        >
          TBD
        </FigureText>
      </Part>
      <Cursor layout={layout} plan={{ id: 'ledger', state: 'open' }} from={CURSOR_STEP} />
      <OnArrival actor={AGENT} stop={ROOT_STOP}>
        {pingOn(capsuleOf(layout, 'root'))}
      </OnArrival>
      <OnArrival actor={AGENT} stop={PAYMENTS_STOP}>
        {pingOn(payments)}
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

export const ARequestNoPlanHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

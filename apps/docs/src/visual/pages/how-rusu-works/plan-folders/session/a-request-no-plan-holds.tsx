import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Figure } from '@/figure/figure';
import { StoryStop } from '@/figure/figure-story';
import { Part } from '@/figure/part';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import {
  BASE_STEP,
  Chips,
  CodeGroups,
  Edges,
  FIRST_CODE,
  FIRST_EDGES,
  FIRST_TREE,
  Ground,
  LEDGER_LINES,
  type Layout,
  Links,
  NextAgents,
  Plans,
  Request,
  STORY,
  TALL,
  WIDE,
  capsuleOf,
  cardLeg,
  ledgerBox,
  pingOn,
  planLeg,
} from './scene';

const NAME = 'A request no plan holds yet';

const LABEL =
  'A request no plan holds yet. The same project, with the request, a history of refunds, placed under payments/. Agent a7f2 finds no plan under payments/ that holds it: the row under refunds.md stands empty, a dashed outline. It places the request in the tree first: ledger.md appears there, framed and open, and its frame stands beside the tree, What & why, a history of refunds, and an Approach that reads TBD. payments/ is in progress again, and the cursor moves from account.md to ledger.md. No work starts before the request has a place.';

const SUMMARY = 'a request no plan holds is placed in the tree before any work';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'finds no plan under payments/ that holds the request' },
  { agent: 'a7f2', text: 'places it there: ledger.md, framed, its Approach TBD' },
  { agent: 'a7f2', text: 'payments/ is in progress again' },
  { agent: 'a7f2', text: 'the cursor moves to ledger.md' },
];

const PLACED_STEP = 2;
const STARTED_STEP = 3;
const CURSOR_STEP = 4;

const AGENT = 'agent';

const PAYMENTS_STOP = 0;
const CARD_STOP = 1;
const AGAIN_STOP = 2;
const LEDGER_STOP = 3;

const STEP_STOPS = [PAYMENTS_STOP, CARD_STOP, AGAIN_STOP, LEDGER_STOP];

const EMPTY_DASH = '5 5';

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    planLeg(layout, 'payments'),
    cardLeg(layout, ledgerBox(layout)),
    planLeg(layout, 'payments'),
    planLeg(layout, 'ledger'),
  ],
  exit: layout.exit,
});

const EmptySlot = ({ box }: { box: Box }) => (
  <rect
    {...box}
    rx={box.height / 2}
    fill='none'
    strokeWidth='1.5'
    strokeDasharray={EMPTY_DASH}
    className='stroke-ink/40'
  />
);

const drawingOf = (layout: Layout) => {
  const ledger = capsuleOf(layout, 'ledger');
  const payments = capsuleOf(layout, 'payments');
  const card = ledgerBox(layout);

  return (
    <>
      <Ground
        layout={layout}
        beads={[{ at: 'lastCommit' }, { at: 'lastStamp' }, { at: 'changed' }, { at: 'fixCommit' }, { at: 'fixStamp' }]}
      />
      <Part steps={[BASE_STEP]}>
        <CodeGroups layout={layout} />
        <Chips layout={layout} ids={FIRST_CODE} delay={400} />
        <Edges layout={layout} ids={FIRST_EDGES} delay={300} />
        <Links layout={layout} ids={FIRST_CODE} delay={900} />
        <Request layout={layout} />
      </Part>
      <Plans
        layout={layout}
        plans={FIRST_TREE.filter(plan => plan.id !== 'payments' && plan.id !== 'account')}
        delay={350}
        steps={[BASE_STEP]}
      />
      <Plans
        layout={layout}
        plans={[{ id: 'payments', state: 'done' }]}
        delay={350}
        steps={[BASE_STEP]}
        until={STARTED_STEP}
      />
      <Plans
        layout={layout}
        plans={[{ id: 'account', state: 'started', isCursor: true }]}
        delay={350}
        steps={[BASE_STEP]}
        until={CURSOR_STEP}
      />
      <Part steps={[BASE_STEP]} until={PLACED_STEP}>
        <EmptySlot box={ledger} />
      </Part>
      <Part steps={[PLACED_STEP]}>
        <Edges layout={layout} ids={['ledger']} />
        <Added step={PLACED_STEP} box={card} corner={20}>
          <Sheet
            {...card}
            owner='project'
            name='ledger.md'
            note='plan'
            lines={[...LEDGER_LINES, { text: 'TBD', kind: 'mono' }]}
            delay={300}
          />
        </Added>
      </Part>
      <Part steps={[PLACED_STEP]} until={CURSOR_STEP}>
        <Added step={PLACED_STEP} box={ledger} corner={15}>
          <Plans layout={layout} plans={[{ id: 'ledger', state: 'open' }]} />
        </Added>
      </Part>
      <Part steps={[STARTED_STEP]}>
        <Added step={STARTED_STEP} box={payments} corner={15}>
          <Plans layout={layout} plans={[{ id: 'payments', state: 'started' }]} />
        </Added>
      </Part>
      <Part steps={[CURSOR_STEP]}>
        <Plans
          layout={layout}
          plans={[
            { id: 'account', state: 'started' },
            { id: 'ledger', state: 'open', isCursor: true },
          ]}
        />
      </Part>
      <OnArrival actor={AGENT} stop={PAYMENTS_STOP}>
        {pingOn(payments)}
      </OnArrival>
      <OnArrival actor={AGENT} stop={AGAIN_STOP}>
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
      <NextAgents layout={layout} stepCount={STEPS.length} path={['root', 'payments', 'ledger']} />
    </>
  );
};

export const ARequestNoPlanHolds = () => (
  <StoryStop story={STORY} index={2} name={NAME} steps={STEPS}>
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

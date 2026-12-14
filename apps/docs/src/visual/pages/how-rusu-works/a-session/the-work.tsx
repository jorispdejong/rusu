import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Figure } from '@/figure/figure';
import { StoryStop } from '@/figure/figure-story';
import { Part } from '@/figure/part';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Outgrown } from '@/visual/pages/how-rusu-works/what-a-project-holds/plan-folders/project-picture';
import { grow } from '@/visual/pages/how-rusu-works/what-a-project-holds/plan-folders/scene';

import {
  BASE_STEP,
  Chips,
  CodeGroups,
  Edges,
  FIRST_CODE,
  FIRST_EDGES,
  Ground,
  LEDGER_FOLDER,
  LEDGER_LINES,
  type Layout,
  LedgerGroup,
  Links,
  type Marked,
  NextAgents,
  Plans,
  Request,
  STORY,
  TALL,
  WIDE,
  capsuleOf,
  chipOf,
  codeLeg,
  flashOn,
  ledgerBox,
  planLeg,
} from './scene';

const NAME = 'The work, and the tree reshaped';

const LABEL =
  'The work, and the tree reshaped. The same project, with ledger.md framed under payments/ and the cursor on it. Agent a7f2 writes the code of the ledger, which appears in payments/, linked to ledger.md. It works on the plan with it: ledger.md turns in progress, and its Approach TBD is written. The code of the ledger grows two parts, store and view, and outgrows its one plan, ringed in coral. So ledger.md becomes the folder ledger/ with store.md and view.md, each linked to its piece. The agent works on each part, code and plan together, and the tree reads as though it was always this shape.';

const SUMMARY = 'the code and its plan are worked together, and the tree takes the shape the work needs';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'writes the code of the ledger' },
  { agent: 'a7f2', text: 'and its plan, which turns in progress' },
  { agent: 'a7f2', text: 'the code of the ledger grows two parts, store and view' },
  { agent: 'a7f2', text: 'so ledger.md becomes ledger/ with store.md and view.md' },
  { agent: 'a7f2', text: 'works on each part, code and plan together' },
];

const PLAN_STEP = 2;
const GROWN_STEP = 3;
const SPLIT_STEP = 4;
const PARTS_STEP = 5;

const AGENT = 'agent';

const CODE_STOP = 0;
const PLAN_STOP = 1;
const GROWN_STOP = 2;
const FOLDER_STOP = 3;
const VIEW_STOP = 5;

const STEP_STOPS = [CODE_STOP, PLAN_STOP, GROWN_STOP, FOLDER_STOP, VIEW_STOP];

const WRITE_MS = 1300;

const TREE: Marked[] = [
  { id: 'root', state: 'started' },
  { id: 'website', state: 'started' },
  { id: 'signIn', state: 'done' },
  { id: 'account', state: 'started' },
  { id: 'payments', state: 'started' },
  { id: 'refunds', state: 'done' },
];

const agentRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    codeLeg(layout, 'ledger', 'below'),
    planLeg(layout, 'ledger'),
    codeLeg(layout, 'ledger'),
    planLeg(layout, 'ledger', LEDGER_FOLDER),
    codeLeg(layout, 'store'),
    codeLeg(layout, 'view', 'below'),
  ],
  exit: layout.exit,
});

const drawingOf = (layout: Layout) => {
  const ledger = capsuleOf(layout, 'ledger');
  const folder = capsuleOf(layout, 'ledger', LEDGER_FOLDER);
  const card = ledgerBox(layout);

  return (
    <>
      <Ground
        layout={layout}
        beads={[{ at: 'lastCommit' }, { at: 'lastStamp' }, { at: 'changed' }, { at: 'fixCommit' }, { at: 'fixStamp' }]}
      />
      <Part steps={[BASE_STEP]}>
        <CodeGroups layout={layout} isGrown />
        <Chips layout={layout} ids={FIRST_CODE} delay={400} />
        <Edges layout={layout} ids={[...FIRST_EDGES, 'ledger']} delay={300} />
        <Links layout={layout} ids={FIRST_CODE} delay={900} />
        <Request layout={layout} />
      </Part>
      <Plans layout={layout} plans={TREE} delay={350} steps={[BASE_STEP]} />
      <Part steps={[BASE_STEP]} until={GROWN_STEP}>
        <Chips layout={layout} ids={['ledger']} delay={WRITE_MS} />
        <Links layout={layout} ids={['ledger']} delay={WRITE_MS + 300} />
      </Part>
      <Plans
        layout={layout}
        plans={[{ id: 'ledger', state: 'open', isCursor: true }]}
        delay={350}
        steps={[BASE_STEP]}
        until={PLAN_STEP}
      />
      <Part steps={[PLAN_STEP]} until={SPLIT_STEP}>
        <Added step={PLAN_STEP} box={ledger} corner={15}>
          <Plans layout={layout} plans={[{ id: 'ledger', state: 'started', isCursor: true }]} />
        </Added>
      </Part>
      <Part steps={[BASE_STEP]} until={SPLIT_STEP}>
        <Sheet
          {...card}
          owner='project'
          name='ledger.md'
          note='plan'
          lines={[
            ...LEDGER_LINES,
            {
              text: 'a store, then a view',
              kind: 'note',
              change: { step: PLAN_STEP, before: { text: 'TBD', kind: 'mono' } },
            },
          ]}
          delay={300}
        />
      </Part>
      <Part steps={[GROWN_STEP]}>
        <LedgerGroup layout={layout} delay={200} />
        <Chips layout={layout} ids={['store', 'view']} delay={500} />
      </Part>
      <Part steps={[GROWN_STEP]} until={SPLIT_STEP}>
        <Outgrown box={grow(layout.groups.ledger, 4)} corner={16} delay={900} />
        <Outgrown box={grow(ledger, 5)} corner={20} delay={1200} />
      </Part>
      <Part steps={[SPLIT_STEP]}>
        <Added step={SPLIT_STEP} box={folder} corner={15}>
          <Plans layout={layout} plans={[{ id: 'ledger', label: LEDGER_FOLDER, state: 'started', isCursor: true }]} />
        </Added>
        <Edges layout={layout} ids={['store', 'view']} delay={300} />
        <Links layout={layout} ids={['store', 'view']} delay={900} />
      </Part>
      <Plans
        layout={layout}
        plans={[
          { id: 'store', state: 'open' },
          { id: 'view', state: 'open' },
        ]}
        delay={400}
        steps={[SPLIT_STEP]}
        until={PARTS_STEP}
      />
      <Part steps={[PARTS_STEP]}>
        <Plans
          layout={layout}
          plans={[
            { id: 'store', state: 'started' },
            { id: 'view', state: 'started' },
          ]}
        />
      </Part>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        {flashOn(chipOf(layout, 'ledger'))}
      </OnArrival>
      <OnStep at={[PARTS_STEP]}>{flashOn(chipOf(layout, 'store'))}</OnStep>
      <OnArrival actor={AGENT} stop={VIEW_STOP}>
        {flashOn(chipOf(layout, 'view'))}
      </OnArrival>
      <Actor
        id={AGENT}
        route={agentRoute(layout)}
        stepStops={STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <NextAgents
        layout={layout}
        stepCount={STEPS.length}
        path={['root', 'payments', 'ledger', 'store']}
        code='store'
        labels={{ ledger: LEDGER_FOLDER }}
      />
    </>
  );
};

export const TheWorkAndTheTreeReshaped = () => (
  <StoryStop story={STORY} index={3} name={NAME} steps={STEPS}>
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

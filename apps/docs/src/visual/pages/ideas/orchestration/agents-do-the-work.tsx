import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { Choice } from '@/figure/drawings/choice';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import {
  ASSISTANT,
  FIRST_ROW,
  type Row,
  USER_LABEL,
  agentSpot,
  childRow,
  routeInto,
  routeThrough,
  rowBelow,
  rowIn,
  stopsFrom,
  straight,
  workSpot,
} from './parts';

const LABEL =
  'Agents do the work. The shop holds an open plan, switch-databases.md. Orchestration stands beside it, with the surface on top. Orchestration starts an agent in the shop. The agent works on the plan and meets something only the user can decide: keep the old orders? The question goes to the surface, where orchestration adds that it recommends yes. The user answers yes. The answer goes back into the shop, where the plan is settled, and the question leaves the surface.';

const SUMMARY = 'an agent works in the project, asks only what it must, and leaves the answer in the plan';

const WORKER = '3c9e';

const STEPS: FigureStep[] = [
  { text: 'the shop holds a plan that is still open' },
  { text: 'is started in the shop by orchestration', agent: WORKER },
  { text: 'has a question that only the user can answer', agent: WORKER },
  { text: 'the user answers on the surface, where orchestration recommends yes' },
  { text: 'folds the answer into the plan, and the question leaves the surface', agent: WORKER },
];

const OPEN_STEP = 1;
const START_STEP = 2;
const QUESTION_STEP = 3;
const ANSWER_STEP = 4;
const SETTLED_STEP = 5;

const QUESTION = 'keep the old orders?';
const ANSWER = 'old orders kept';

type Layout = {
  width: number;
  height: number;
  user: Point;
  surface: Box;
  orchestration: Box;
  shop: Box;
  choice: Point;
  recommends: Point;
  carries: Bend;
  asks: Bend;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 352,
  user: { x: 58, y: 110 },
  surface: { x: 138, y: 16, width: 430, height: 176 },
  orchestration: { x: 138, y: 270, width: 430, height: 64 },
  shop: { x: 650, y: 78, width: 282, height: 204 },
  choice: { x: 460, y: 126 },
  recommends: { x: 170, y: 147 },
  carries: straight({ x: 353, y: 262 }, { x: 353, y: 200 }),
  asks: straight({ x: 130, y: 110 }, { x: 90, y: 110 }),
  pools: [
    { at: { x: 340, y: 120 }, r: 260, colour: 'mint' },
    { at: { x: 790, y: 220 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 732,
  user: { x: 180, y: 34 },
  surface: { x: 6, y: 132, width: 348, height: 182 },
  orchestration: { x: 6, y: 382, width: 348, height: 64 },
  shop: { x: 6, y: 510, width: 348, height: 204 },
  choice: { x: 246, y: 244 },
  recommends: { x: 24, y: 265 },
  carries: straight({ x: 180, y: 374 }, { x: 180, y: 322 }),
  asks: straight({ x: 180, y: 124 }, { x: 180, y: 90 }),
  pools: [
    { at: { x: 180, y: 230 }, r: 240, colour: 'mint' },
    { at: { x: 180, y: 640 }, r: 230, colour: 'cyan' },
  ],
};

interface QuestionDrawingProps {
  from: Row;
  to: Row;
  layout: Layout;
}

const QuestionDrawing = ({ from, to, layout }: QuestionDrawingProps) => {
  const standing = <FolderRow {...to} name={QUESTION} owner='agent' nameKind='thing' note='shop' />;

  return (
    <Part steps={[QUESTION_STEP, ANSWER_STEP]} until={SETTLED_STEP}>
      <StepGate at={[QUESTION_STEP]} otherwise={standing}>
        <Travel from={from} to={to} delay={300}>
          {standing}
        </Travel>
      </StepGate>
      <Part steps={[ANSWER_STEP]}>
        <FigureText {...layout.recommends} kind='note' delay={150}>
          orchestration recommends yes
        </FigureText>
        <Choice {...layout.choice} delay={900} />
      </Part>
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const { surface, orchestration, shop } = layout;
  const onSurface = rowIn(surface, FIRST_ROW);
  const first = rowIn(shop, FIRST_ROW);
  const plan = rowBelow(first, 1);
  const outcome = childRow(first, 2);
  const planRow = <FolderRow {...plan} name='switch-databases.md' owner='project' />;

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...shop} name='shop/' steps={[OPEN_STEP]} />
      <FolderRow {...first} name='_rusu/' owner='engine' delay={200} steps={[OPEN_STEP]} />
      <Part steps={[OPEN_STEP, START_STEP, SETTLED_STEP]}>
        <StepGate from={SETTLED_STEP} otherwise={planRow}>
          <FolderRow {...plan} name='switch-databases.md' owner='project' state='holds' />
        </StepGate>
      </Part>
      <Place {...orchestration} name='orchestration' delay={300} steps={[OPEN_STEP]} />
      <Place {...surface} name='the surface' delay={500} steps={[OPEN_STEP]} />
      <Flow {...layout.carries} owner='agent' delay={1200} steps={[QUESTION_STEP]} />
      <QuestionDrawing from={plan} to={onSurface} layout={layout} />
      <User {...layout.user} label={USER_LABEL} delay={700} steps={[OPEN_STEP]} />
      <Flow {...layout.asks} owner='agent' delay={1500} steps={[QUESTION_STEP]} />
      <Part steps={[SETTLED_STEP]}>
        <Travel from={onSurface} to={outcome} delay={300}>
          <FolderRow {...outcome} name={ANSWER} owner='user' nameKind='thing' />
        </Travel>
      </Part>
      <Actor
        id={ASSISTANT}
        route={routeInto(orchestration)}
        stepStops={stopsFrom(STEPS.length, OPEN_STEP)}
        rest='stay'
        restStop={0}
        names={[ASSISTANT]}
        delay={0}
      />
      <Actor
        id={WORKER}
        route={routeThrough(agentSpot(orchestration), [agentSpot(shop), workSpot(outcome)])}
        stepStops={[ABSENT, 0, 0, 0, 1]}
        rest='stay'
        restStop={1}
        names={[WORKER]}
        delay={0}
      />
    </>
  );
};

export const AgentsDoTheWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

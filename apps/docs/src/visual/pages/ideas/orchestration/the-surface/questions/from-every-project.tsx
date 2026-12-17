import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Choice } from '@/figure/drawings/choice';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import {
  type Box,
  type Row,
  USER_LABEL,
  routeInto,
  rowIn,
  stopsFrom,
  straight,
} from '@/visual/pages/ideas/orchestration/parts';

const LABEL =
  'From every project. Agents work in shop, in move-abroad and on the one-offs. Each has a question for the user, and all of them come together in one list called questions. The shop asks: keep the old orders? That one brings answers. Move-abroad asks for the budget, and the user writes it. The one-offs ask whether the holiday plan is good, and bring the plan. The user answers yes to the shop. The question leaves the list, and an agent brings the answer into the shop, where the old orders are kept. The other two still wait.';

const SUMMARY = 'every question comes together in one list, and leaves it once you answered';

const STEPS: FigureStep[] = [
  { text: 'agents work in every project and on every one-off' },
  { text: 'their questions come together in one list' },
  { text: 'some bring answers or a plan, and some you write' },
  { text: 'you answer' },
  { text: 'the question leaves the list, and an agent brings your answer to the project' },
];

const WORK_STEP = 1;
const LIST_STEP = 2;
const KIND_STEP = 3;
const ANSWER_STEP = 4;
const SETTLED_STEP = 5;

const FIRST_ROW = 54;
const ITEM_STEP = 84;
const KIND_DROP = 60;
const CHOICE_DROP = 45;
const CHOICE_INSET = 92;

type Source = { name: string; agent: string; item: string; kind: string; outcome?: string };

const SOURCES: Source[] = [
  { name: 'shop/', agent: 'a7f2', item: 'keep the old orders?', kind: 'yes or no', outcome: 'old orders kept' },
  { name: 'move-abroad/', agent: '3c9e', item: 'what is your budget?', kind: 'you write' },
  { name: 'one-offs/', agent: 'd07b', item: 'holiday plan good?', kind: 'a plan to look at' },
];

type Layout = {
  width: number;
  height: number;
  boxes: Box[];
  list: Box;
  user: Point;
  flows: Bend[];
  pools: PoolSpot[];
};

const WIDE_BOX = { x: 8, width: 270, height: 108 };
const WIDE_TOPS = [16, 138, 260];

const WIDE: Layout = {
  width: 940,
  height: 386,
  boxes: WIDE_TOPS.map(y => ({ ...WIDE_BOX, y })),
  list: { x: 378, y: 34, width: 446, height: 316 },
  user: { x: 884, y: 180 },
  flows: WIDE_TOPS.map((y, index) => straight({ x: 288, y: y + 54 }, { x: 368, y: 108 + index * ITEM_STEP })),
  pools: [
    { at: { x: 620, y: 180 }, r: 280, colour: 'mint' },
    { at: { x: 160, y: 250 }, r: 230, colour: 'cyan' },
  ],
};

const TALL_TOPS = [16, 136, 256];

const TALL: Layout = {
  width: 360,
  height: 836,
  boxes: TALL_TOPS.map(y => ({ x: 6, y, width: 348, height: 108 })),
  list: { x: 6, y: 418, width: 348, height: 316 },
  user: { x: 180, y: 774 },
  flows: [straight({ x: 180, y: 370 }, { x: 180, y: 410 })],
  pools: [
    { at: { x: 180, y: 580 }, r: 250, colour: 'mint' },
    { at: { x: 180, y: 190 }, r: 220, colour: 'cyan' },
  ],
};

interface ItemDrawingProps {
  source: Source;
  from: Row;
  to: Row;
  order: number;
}

const ItemDrawing = ({ source, from, to, order }: ItemDrawingProps) => {
  const leaves = source.outcome ? SETTLED_STEP : undefined;
  const standing = <FolderRow {...to} name={source.item} owner='agent' nameKind='thing' note={source.name} />;

  return (
    <>
      <Part steps={[LIST_STEP, KIND_STEP, ANSWER_STEP, ...(leaves ? [] : [SETTLED_STEP])]} until={leaves}>
        <StepGate at={[LIST_STEP]} otherwise={standing}>
          <Travel from={from} to={to} delay={200 + order * 250}>
            {standing}
          </Travel>
        </StepGate>
      </Part>
      <Part steps={[KIND_STEP, ANSWER_STEP]} until={leaves}>
        <FigureText x={to.x + 30} y={to.y + KIND_DROP} kind='note' delay={order * 200}>
          {source.kind}
        </FigureText>
      </Part>
      {source.outcome && (
        <>
          <Part steps={[ANSWER_STEP]} until={SETTLED_STEP}>
            <Choice x={to.x + to.width - CHOICE_INSET} y={to.y + CHOICE_DROP} delay={500} />
          </Part>
          <Part steps={[SETTLED_STEP]}>
            <Travel from={to} to={from} delay={300}>
              <FolderRow {...from} name={source.outcome} owner='user' nameKind='thing' state='holds' />
            </Travel>
          </Part>
        </>
      )}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const placed = SOURCES.flatMap((source, order) => {
    const box = layout.boxes[order];
    return box ? [{ source, box, order }] : [];
  });
  const first = rowIn(layout.list, FIRST_ROW);

  return (
    <>
      <Pools pools={layout.pools} />
      {placed.map(({ source, box, order }) => (
        <Place key={source.name} {...box} name={source.name} delay={order * 160} steps={[WORK_STEP]} />
      ))}
      <Place {...layout.list} name='questions' steps={[LIST_STEP]} />
      <User {...layout.user} label={USER_LABEL} delay={200} steps={[LIST_STEP]} />
      {layout.flows.map((flow, index) => (
        <Flow key={flow.to.y} {...flow} owner='agent' delay={900 + index * 250} steps={[LIST_STEP]} />
      ))}
      {placed.map(({ source, box, order }) => (
        <ItemDrawing
          key={source.name}
          source={source}
          from={rowIn(box, FIRST_ROW)}
          to={{ ...first, y: first.y + order * ITEM_STEP }}
          order={order}
        />
      ))}
      {placed.map(({ source, box, order }) => (
        <Actor
          key={source.agent}
          id={source.agent}
          route={routeInto(box)}
          stepStops={stopsFrom(STEPS.length, WORK_STEP)}
          rest='stay'
          restStop={0}
          delay={order * 160}
        />
      ))}
    </>
  );
};

export const FromEveryProject = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

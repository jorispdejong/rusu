import { TypedLine } from '@/figure/acts/typed-line';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Ping, ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { type PlanState, PlanTree } from '@/figure/drawings/plan-tree';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import type { ExamplePlanId } from '@/visual/pages/for-humans/example';
import { capsuleBox } from '@/visual/pages/for-humans/parts';

import { MARKED, type Scene, SceneBase, TREE_ORDER, capsuleOf, middleOf, sceneOf, treeOf } from './scene';

const LABEL =
  'The README of a plan folder. It starts from the plan folders, a tree of plans beside the project, with payments/ open beside it, holding README.md, MEMORY.md and refunds.md. The sections of README.md fill in one at a time. Intent holds What and why, the problem, and Approach, the solution, which reads TBD until it is known. Plans lists each child with its marker: refunds.md is in progress. The tree takes the colour of each marker. The markers are not started, in progress, done, blocked, and an optional extra. Cursor points at what is next, refunds.md, and a ring marks refunds in the tree. Open threads holds the unknowns. Agent after agent reads the README and follows its cursor to refunds.';

const SUMMARY = 'a README states the problem and its solution, marks each child plan and points at what is next';

const STEPS: FigureStep[] = [
  { text: 'payments/README.md, the entry point of the folder' },
  { text: 'What & why holds the problem' },
  { text: 'Approach holds the solution, and reads TBD until it is known' },
  { text: 'Plans lists each child with its marker, and the tree takes its colour' },
  { text: 'the markers: not started, in progress, done, blocked and an optional extra' },
  { text: 'Cursor points at what is next: refunds.md' },
  { text: 'Open threads holds the unknowns' },
];

const README_STEP = 1;
const WHAT_STEP = 2;
const APPROACH_STEP = 3;
const PLANS_STEP = 4;
const MARKERS_STEP = 5;
const CURSOR_STEP = 6;
const THREADS_STEP = 7;

const ALL_STEPS = STEPS.map((_, index) => index + 1);

const AGENT = 'reader';

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const README_STOP = 0;
const CHILD_STOP = 1;

const STEP_STOPS = STEPS.map(() => ABSENT);

const ENTRY = '[~] refunds.md';

const MARKERS: Array<{ label: string; meaning: string; state: PlanState; isExtra?: boolean }> = [
  { label: '[ ]', meaning: 'not started', state: 'open' },
  { label: '[~]', meaning: 'in progress', state: 'started' },
  { label: '[x]', meaning: 'done', state: 'done' },
  { label: '[!]', meaning: 'blocked', state: 'blocked' },
  { label: '[+]', meaning: 'optional extra', state: 'open', isExtra: true },
];

const SECTION_INSET = 26;
const ENTRY_INSET = 40;
const ROW_CORNER = 12;
type LegendColumns = { first: number; second: number };

const LEGEND_DROP = 189;
const LEGEND_ROW = 34;
const LEGEND_COLUMNS = 2;
const LEGEND_COLUMN_AT: Record<'wide' | 'tall', LegendColumns> = {
  wide: { first: 10, second: 160 },
  tall: { first: 22, second: 186 },
};
const MEANING_GAP = 10;
const MEANING_DROP = 20;
const OUTLINE_WITH_LEGEND = 300;

type Sections = {
  whatWhy: number;
  approach: number;
  intentRule: number;
  plans: number;
  entry: number;
  plansRule: number;
  cursor: number;
  cursorRule: number;
  threads: number;
};

const SECTIONS: Sections = {
  whatWhy: 76,
  approach: 102,
  intentRule: 116,
  plans: 138,
  entry: 162,
  plansRule: 176,
  cursor: 198,
  cursorRule: 212,
  threads: 234,
};

const SHEET_HEIGHT = 250;

type Layout = {
  width: number;
  height: number;
  scene: Scene;
  legendColumns: LegendColumns;
  folder: Box;
  sheet: Box;
  memory: Box;
  child: Box;
  route: Route;
};

const rowAt = (x: number, y: number, width: number): Box => ({ x, y, width, height: ROW_HEIGHT });

const WIDE: Layout = {
  width: 940,
  height: 380,
  scene: sceneOf('wide', { x: 14, y: 40 }, { x: 640, y: 104 }, OUTLINE_WITH_LEGEND),
  legendColumns: LEGEND_COLUMN_AT.wide,
  folder: { x: 350, y: 14, width: 276, height: 352 },
  sheet: { x: 364, y: 60, width: 248, height: SHEET_HEIGHT },
  memory: rowAt(364, 318, 120),
  child: rowAt(492, 318, 120),
  route: {
    from: { x: 636, y: -40 },
    legs: [
      { to: { x: 636, y: 185 }, via: { x: 644, y: 60 }, tag: 'above' },
      { to: { x: 636, y: 338 }, via: { x: 646, y: 260 }, tag: 'below' },
    ],
    exit: { x: 636, y: 440 },
  },
};

const TALL: Layout = {
  width: 360,
  height: 872,
  scene: sceneOf('tall', { x: 6, y: 18 }, { x: 6, y: 702 }, OUTLINE_WITH_LEGEND),
  legendColumns: LEGEND_COLUMN_AT.tall,
  folder: { x: 6, y: 336, width: 348, height: 352 },
  sheet: { x: 22, y: 382, width: 300, height: SHEET_HEIGHT },
  memory: rowAt(22, 640, 146),
  child: rowAt(176, 640, 146),
  route: {
    from: { x: 400, y: 360 },
    legs: [
      { to: { x: 338, y: 506 }, via: { x: 380, y: 420 }, tag: 'above' },
      { to: { x: 338, y: 660 }, via: { x: 352, y: 580 }, tag: 'below' },
    ],
    exit: { x: 400, y: 760 },
  },
};

const legendOf = (layout: Layout) => {
  const { outline } = layout.scene;

  return MARKERS.map((marker, index) => {
    const column = index % LEGEND_COLUMNS === 0 ? layout.legendColumns.first : layout.legendColumns.second;
    const left = outline.x + column;
    const y = outline.y + LEGEND_DROP + Math.floor(index / LEGEND_COLUMNS) * LEGEND_ROW;
    const half = capsuleBox({ x: 0, y, label: marker.label }).width / 2;

    return {
      ...marker,
      plan: { id: `marker-${index}`, label: marker.label, x: left + half, y, state: marker.state },
      meaningAt: { x: left + half * 2 + MEANING_GAP, y: y + MEANING_DROP },
    };
  });
};

interface ReadmeSectionsProps {
  sheet: Box;
}

const ReadmeSections = ({ sheet }: ReadmeSectionsProps) => {
  const left = sheet.x + SECTION_INSET;
  const right = sheet.x + sheet.width - SECTION_INSET;
  const row = (key: keyof Sections) => sheet.y + SECTIONS[key];
  const rule = (key: keyof Sections) => (
    <line
      x1={left}
      x2={right}
      y1={row(key)}
      y2={row(key)}
      strokeDasharray='2 5'
      strokeLinecap='round'
      className='stroke-ink/15'
    />
  );

  return (
    <>
      <Part steps={[WHAT_STEP]}>
        <FigureText x={left} y={row('whatWhy')}>
          What &amp; why
        </FigureText>
        <FigureText x={right} y={row('whatWhy')} kind='note' anchor='end'>
          the problem
        </FigureText>
      </Part>
      <Part steps={[APPROACH_STEP]}>
        <FigureText x={left} y={row('approach')}>
          Approach
        </FigureText>
        <TypedLine x={right - 26} y={row('approach')} text='TBD' delay={300} className='fill-ink/60' />
      </Part>
      {rule('intentRule')}
      <Part steps={[PLANS_STEP]}>
        <FigureText x={left} y={row('plans')}>
          Plans
        </FigureText>
        <TypedLine x={sheet.x + ENTRY_INSET} y={row('entry')} text={ENTRY} delay={300} />
      </Part>
      {rule('plansRule')}
      <Part steps={[CURSOR_STEP]}>
        <FigureText x={left} y={row('cursor')}>
          Cursor
        </FigureText>
        <FigureText x={right} y={row('cursor')} kind='mono' anchor='end' className='fill-coral font-semibold'>
          refunds.md
        </FigureText>
      </Part>
      {rule('cursorRule')}
      <Part steps={[THREADS_STEP]}>
        <FigureText x={left} y={row('threads')}>
          Open threads
        </FigureText>
        <FigureText x={right} y={row('threads')} kind='note' anchor='end'>
          the unknowns
        </FigureText>
      </Part>
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { scene, sheet } = layout;
  const refunds = capsuleOf(scene, 'refunds');
  const refundsMiddle = middleOf(refunds);
  const fromPlans = ALL_STEPS.filter(step => step >= PLANS_STEP);
  const fromCursor = ALL_STEPS.filter(step => step >= CURSOR_STEP);

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} steps={[README_STEP]} />
      <PlanTree plans={treeOf(scene, TREE_ORDER)} delay={300} steps={[README_STEP]} />
      {TREE_ORDER.map((id: ExamplePlanId) => (
        <Added key={id} step={PLANS_STEP} box={capsuleOf(scene, id)} corner={15}>
          <PlanTree plans={treeOf(scene, [id], MARKED)} steps={fromPlans} />
        </Added>
      ))}
      <PlanTree plans={treeOf(scene, ['refunds'], MARKED, 'refunds')} steps={fromCursor} />
      {legendOf(layout).map(({ plan, meaning, meaningAt, isExtra }) => (
        <Added key={plan.id} step={MARKERS_STEP} box={capsuleBox(plan)} corner={15}>
          <g opacity={isExtra ? 0.55 : 1}>
            <PlanTree plans={[plan]} steps={[MARKERS_STEP]} />
          </g>
          <Part steps={[MARKERS_STEP]}>
            <FigureText x={meaningAt.x} y={meaningAt.y} kind='note'>
              {meaning}
            </FigureText>
          </Part>
        </Added>
      ))}
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={ALL_STEPS}>
        <Sheet {...sheet} name='README.md' owner='project' delay={200}>
          <ReadmeSections sheet={sheet} />
        </Sheet>
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={350} steps={[README_STEP]} />
        <FolderRow {...layout.child} name='refunds.md' owner='project' delay={400} steps={[README_STEP]} />
      </FolderCard>
      <OnArrival actor={AGENT} stop={README_STOP}>
        <ReadSweep {...sheet} corner={20} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CHILD_STOP}>
        <ReadSweep {...layout.child} corner={ROW_CORNER} />
        <Ping x={refundsMiddle.x} y={refundsMiddle.y} r={refunds.width / 2 + 6} delay={300} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const TheReadme = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

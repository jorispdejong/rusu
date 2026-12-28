import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_CORNER } from '@/figure/drawings/folder-row';
import { CAPSULE_CORNER, PlanTree } from '@/figure/drawings/plan-tree';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box } from '@/figure/look/point';
import { stepsFrom } from '@/figure/player/step-sequence';
import { Added } from '@/visual/pages/for-humans/added';
import { AGENT_NAMES, EXAMPLE_ORDER } from '@/visual/pages/for-humans/example';

import { LEGEND_COLUMN_AT, type LegendColumns, MarkerLegend } from './marker-legend';
import { ReadmeSections } from './readme-sections';
import { CURSOR_STEP, PLANS_STEP, README_STEP } from './readme-steps';
import { MARKED, PlanPing, type Scene, SceneBase, capsuleOf, rowAt, sceneOf, treeOf } from './scene';

const LABEL =
  'The README of a plan folder. It starts from the plan folders, a tree of plans inside the project, beside its code, with payments/ open beside it, holding README.md, MEMORY.md and refunds.md. The sections of README.md fill in one at a time. Intent holds What and why, the problem, and Approach, the solution, which reads TBD until it is known. Plans lists each child with its marker: refunds.md is in progress. The tree takes the colour of each marker. The markers are not started, in progress, done, blocked, and an optional extra. Cursor points at what is next, refunds.md, and a ring marks refunds in the tree. Open threads holds the unknowns. Agent after agent reads the README and follows its cursor to refunds.';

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

const ALL_STEPS = stepsFrom(1, STEPS.length);

const AGENT = 'reader';

const README_STOP = 0;
const CHILD_STOP = 1;

const STEP_STOPS = STEPS.map(() => ABSENT);

const OUTLINE_WITH_LEGEND = 300;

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

const WIDE_CANVAS = { width: 940, height: 418 };

const WIDE: Layout = {
  ...WIDE_CANVAS,
  scene: sceneOf('wide', WIDE_CANVAS, { x: 14, y: 74 }, { x: 640, y: 138 }, OUTLINE_WITH_LEGEND),
  legendColumns: LEGEND_COLUMN_AT.wide,
  folder: { x: 350, y: 48, width: 276, height: 352 },
  sheet: { x: 364, y: 94, width: 248, height: SHEET_HEIGHT },
  memory: rowAt(364, 352, 120),
  child: rowAt(492, 352, 120),
  route: {
    from: { x: 636, y: -40 },
    legs: [
      { to: { x: 636, y: 219 }, via: { x: 644, y: 94 }, tag: 'above' },
      { to: { x: 636, y: 372 }, via: { x: 646, y: 294 }, tag: 'below' },
    ],
    exit: { x: 636, y: 474 },
  },
};

const TALL_CANVAS = { width: 360, height: 924 };

const TALL: Layout = {
  ...TALL_CANVAS,
  scene: sceneOf('tall', TALL_CANVAS, { x: 10, y: 62 }, { x: 10, y: 746 }, OUTLINE_WITH_LEGEND),
  legendColumns: LEGEND_COLUMN_AT.tall,
  folder: { x: 10, y: 380, width: 340, height: 352 },
  sheet: { x: 22, y: 426, width: 300, height: SHEET_HEIGHT },
  memory: rowAt(22, 684, 146),
  child: rowAt(176, 684, 146),
  route: {
    from: { x: 400, y: 404 },
    legs: [
      { to: { x: 338, y: 550 }, via: { x: 380, y: 464 }, tag: 'above' },
      { to: { x: 338, y: 704 }, via: { x: 352, y: 624 }, tag: 'below' },
    ],
    exit: { x: 400, y: 804 },
  },
};

const drawingOf = (layout: Layout) => {
  const { scene, sheet } = layout;
  const refunds = capsuleOf(scene, 'refunds');
  const fromPlans = stepsFrom(PLANS_STEP, STEPS.length);
  const fromCursor = stepsFrom(CURSOR_STEP, STEPS.length);

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} steps={[README_STEP]} />
      <PlanTree plans={treeOf(scene, EXAMPLE_ORDER)} delay={300} steps={[README_STEP]} />
      {EXAMPLE_ORDER.map(id => (
        <Added key={id} step={PLANS_STEP} box={capsuleOf(scene, id)} corner={CAPSULE_CORNER}>
          <PlanTree plans={treeOf(scene, [id], MARKED)} steps={fromPlans} />
        </Added>
      ))}
      <PlanTree plans={treeOf(scene, ['refunds'], MARKED, 'refunds')} steps={fromCursor} />
      <MarkerLegend outline={scene.outline} columns={layout.legendColumns} />
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={ALL_STEPS}>
        <Sheet {...sheet} name='README.md' owner='project' delay={200}>
          <ReadmeSections sheet={sheet} />
        </Sheet>
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={350} steps={[README_STEP]} />
        <FolderRow {...layout.child} name='refunds.md' owner='project' delay={400} steps={[README_STEP]} />
      </FolderCard>
      <OnArrival actor={AGENT} stop={README_STOP}>
        <ReadSweep {...sheet} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CHILD_STOP}>
        <ReadSweep {...layout.child} corner={ROW_CORNER} />
        <PlanPing capsule={refunds} delay={300} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={AGENT_NAMES} />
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

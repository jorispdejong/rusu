import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { stepsFrom } from '@/figure/player/step-sequence';
import { Added } from '@/visual/pages/for-humans/added';
import type { ExamplePlanId } from '@/visual/pages/for-humans/example';
import { CAPSULE_CORNER } from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/scope-ring';

import { PlansEntry, entryBox } from './plans-entry';
import { MARKED, PlanPing, type Scene, SceneBase, TREE_ORDER, capsuleOf, rowAt, sceneOf, treeOf } from './scene';

const LABEL =
  'A status travels up the tree. It starts from the plan folders, a tree of plans inside the project, beside its code, each plan in the colour of its marker: refunds is in progress, and so are payments and the root. payments/ stands open beside the tree, its README listing refunds.md as in progress. An agent finishes refunds and marks it done in the README, and refunds fills in the tree. Payments has no open child left, so the agent marks it done too. The root stays in progress, because account is not done yet, and the walk up stops there. A second agent reads from the root and goes down only into what is still open: the website, then account. Agent after agent carries a marker up the same way.';

const SUMMARY = 'a marker travels up the tree, until it reaches a plan whose own status does not change';

const STEPS: FigureStep[] = [
  { text: 'refunds is in progress, so payments and the root are too' },
  { agent: 'a7f2', text: 'finished refunds, and marked it done in the README of payments' },
  { agent: 'a7f2', text: 'payments has no open child left, so it is done too' },
  { agent: 'a7f2', text: 'the root stays in progress, because account is not done yet' },
  { agent: '3c9e', text: 'reads from the root down only into what is still open' },
];

const REFUNDS_STEP = 2;
const PAYMENTS_STEP = 3;
const READ_STEP = 5;

const ALL_STEPS = stepsFrom(1, STEPS.length);

const KEEPER = 'keeper';
const KEEPER_NAMES = ['a7f2', 'e41b', 'c2d7'];
const README_STOP = 0;
const PAYMENTS_STOP = 1;
const ROOT_STOP = 2;
const KEEPER_STOPS = [ABSENT, README_STOP, PAYMENTS_STOP, ROOT_STOP, ROOT_STOP];

const READER = 'reader';
const READER_NAMES = ['3c9e', '9b05', 'f6a1'];
const READ_PATH: ExamplePlanId[] = ['root', 'website', 'account'];
const READER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, READ_PATH.length - 1];
const READER_DELAY = 1600;

const OUTLINE_WITH_NOTE = 226;
const NOTE_INSET = 18;
const NOTE_DROP = 214;
const READ_NOTE = 'goes down only into what is open';

type Layout = {
  width: number;
  height: number;
  scene: Scene;
  folder: Box;
  sheet: Box;
  memory: Box;
  child: Box;
  keeper: Route;
  reader: Route;
};

const WIDE_CANVAS = { width: 940, height: 324 };

const WIDE_SCENE = sceneOf('wide', WIDE_CANVAS, { x: 14, y: 74 }, { x: 640, y: 80 }, OUTLINE_WITH_NOTE);

const WIDE: Layout = {
  ...WIDE_CANVAS,
  scene: WIDE_SCENE,
  folder: { x: 350, y: 48, width: 276, height: 234 },
  sheet: { x: 364, y: 94, width: 248, height: 122 },
  memory: rowAt(364, 226, 120),
  child: rowAt(492, 226, 120),
  keeper: {
    from: { x: 338, y: -40 },
    legs: [
      { to: { x: 338, y: 200 }, via: { x: 342, y: 94 }, tag: 'below' },
      { to: { x: 328, y: 171 }, via: { x: 346, y: 184 }, tag: 'above' },
      { to: { x: 226, y: 111 }, via: { x: 290, y: 124 }, tag: 'right' },
    ],
    exit: { x: 300, y: -40 },
    exitVia: { x: 250, y: 54 },
  },
  reader: {
    from: { x: 60, y: -40 },
    legs: [
      { to: { x: 118, y: 111 }, via: { x: 90, y: 64 }, tag: 'left' },
      { to: { x: 60, y: 171 }, via: { x: 80, y: 134 }, tag: 'left' },
      { to: { x: 170, y: 262 }, via: { x: 110, y: 266 }, tag: 'left' },
    ],
    exit: { x: 170, y: 354 },
  },
};

const TALL_CANVAS = { width: 360, height: 744 };

const TALL_SCENE = sceneOf('tall', TALL_CANVAS, { x: 10, y: 62 }, { x: 10, y: 564 }, OUTLINE_WITH_NOTE);

const TALL: Layout = {
  ...TALL_CANVAS,
  scene: TALL_SCENE,
  folder: { x: 10, y: 310, width: 340, height: 236 },
  sheet: { x: 22, y: 356, width: 316, height: 122 },
  memory: rowAt(22, 488, 154),
  child: rowAt(184, 488, 154),
  keeper: {
    from: { x: 400, y: 458 },
    legs: [
      { to: { x: 346, y: 462 }, via: { x: 380, y: 468 }, tag: 'above' },
      { to: { x: 326, y: 159 }, via: { x: 372, y: 294 }, tag: 'below' },
      { to: { x: 234, y: 99 }, via: { x: 300, y: 114 }, tag: 'right' },
    ],
    exit: { x: 400, y: -30 },
    exitVia: { x: 330, y: 54 },
  },
  reader: {
    from: { x: -40, y: 84 },
    legs: [
      { to: { x: 126, y: 99 }, via: { x: 60, y: 74 }, tag: 'left' },
      { to: { x: 52, y: 159 }, via: { x: 80, y: 124 }, tag: 'left' },
      { to: { x: 162, y: 249 }, via: { x: 100, y: 254 }, tag: 'left' },
    ],
    exit: { x: 162, y: 344 },
  },
};

const drawingOf = (layout: Layout) => {
  const { scene, sheet } = layout;
  const refunds = capsuleOf(scene, 'refunds');
  const payments = capsuleOf(scene, 'payments');
  const root = capsuleOf(scene, 'root');

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} steps={ALL_STEPS} />
      <PlanTree plans={treeOf(scene, TREE_ORDER, MARKED)} delay={300} steps={ALL_STEPS} />
      <Added step={REFUNDS_STEP} box={refunds} corner={CAPSULE_CORNER}>
        <PlanTree
          plans={treeOf(scene, ['refunds'], { refunds: 'done' })}
          steps={stepsFrom(REFUNDS_STEP, STEPS.length)}
        />
      </Added>
      <Added step={PAYMENTS_STEP} box={payments} corner={CAPSULE_CORNER}>
        <PlanTree
          plans={treeOf(scene, ['payments'], { payments: 'done' })}
          steps={stepsFrom(PAYMENTS_STEP, STEPS.length)}
        />
      </Added>
      <Part steps={[READ_STEP]}>
        <FigureText x={scene.outline.x + NOTE_INSET} y={scene.outline.y + NOTE_DROP} kind='note'>
          {READ_NOTE}
        </FigureText>
      </Part>
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={ALL_STEPS}>
        <Sheet {...sheet} name='README.md' owner='project' delay={200}>
          <PlansEntry sheet={sheet} actor={KEEPER} stop={README_STOP} step={REFUNDS_STEP} />
        </Sheet>
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={350} />
        <FolderRow {...layout.child} name='refunds.md' owner='project' delay={400} />
      </FolderCard>
      <OnArrival actor={KEEPER} stop={README_STOP}>
        <Flash {...entryBox(sheet)} corner={8} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={PAYMENTS_STOP}>
        <PlanPing capsule={payments} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={ROOT_STOP}>
        <PlanPing capsule={root} />
      </OnArrival>
      {READ_PATH.map((id, stop) => (
        <OnArrival key={id} actor={READER} stop={stop}>
          <PlanPing capsule={capsuleOf(scene, id)} />
        </OnArrival>
      ))}
      <Actor id={KEEPER} route={layout.keeper} stepStops={KEEPER_STOPS} names={KEEPER_NAMES} />
      <Actor id={READER} route={layout.reader} stepStops={READER_STOPS} names={READER_NAMES} delay={READER_DELAY} />
    </>
  );
};

export const AStatusTravelsUp = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

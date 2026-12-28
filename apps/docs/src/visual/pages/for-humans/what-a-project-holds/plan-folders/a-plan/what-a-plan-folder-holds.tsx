import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { stepsFrom } from '@/figure/player/step-sequence';
import { Added } from '@/visual/pages/for-humans/added';
import { CAPSULE_CORNER } from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/scope-ring';

import { PlanPing, READER_NAMES, type Scene, SceneBase, TREE_ORDER, capsuleOf, rowAt, sceneOf, treeOf } from './scene';

const LABEL =
  'What a plan folder holds. It starts from the plan folders, a tree of plans inside the project, beside its code: the README, then website and payments, then sign-in, account and refunds. The plan payments opens beside the tree. It has a part of its own, so it is a plan folder, payments/. The folder holds README.md, its entry point, which an agent reads first. Beside it stands MEMORY.md. Last comes its child plan, refunds.md, which is the plan refunds in the tree. Agent after agent reads the README and walks on to refunds.md.';

const SUMMARY = 'a plan folder holds its README, its memory and its child plans';

const STEPS: FigureStep[] = [
  { text: 'the plan folders: a tree of plans inside the project, beside its code' },
  { text: 'payments has a part of its own, so its plan is a plan folder: payments/' },
  { text: 'README.md is the entry point of the folder' },
  { text: 'MEMORY.md stands beside it' },
  { text: 'refunds.md is its child plan, the plan refunds in the tree' },
];

const TREE_STEP = 1;
const FOLDER_STEP = 2;
const README_STEP = 3;
const MEMORY_STEP = 4;
const CHILD_STEP = 5;

const FROM_FOLDER = stepsFrom(FOLDER_STEP, STEPS.length);

const AGENT = 'reader';

const README_STOP = 0;
const CHILD_STOP = 1;

const STEP_STOPS = STEPS.map(() => ABSENT);

const ROW_CORNER = 12;

type Layout = {
  width: number;
  height: number;
  scene: Scene;
  folder: Box;
  readme: Box;
  memory: Box;
  childCaps: Point;
  child: Box;
  opens: { from: Point; via: Point; to: Point };
  route: Route;
};

const WIDE_CANVAS = { width: 940, height: 302 };

const WIDE_FOLDER: Box = { x: 350, y: 48, width: 276, height: 236 };

const WIDE_SCENE = sceneOf('wide', WIDE_CANVAS, { x: 14, y: 74 }, { x: 640, y: 80 });

const WIDE: Layout = {
  ...WIDE_CANVAS,
  scene: WIDE_SCENE,
  folder: WIDE_FOLDER,
  readme: rowAt(366, 100, 244),
  memory: rowAt(366, 148, 244),
  childCaps: { x: 370, y: 214 },
  child: rowAt(366, 226, 244),
  opens: { from: { x: 318, y: 171 }, via: { x: 336, y: 146 }, to: { x: 346, y: 120 } },
  route: {
    from: { x: 636, y: -40 },
    legs: [
      { to: { x: 636, y: 120 }, via: { x: 640, y: 54 }, tag: 'above' },
      { to: { x: 636, y: 246 }, via: { x: 644, y: 184 }, tag: 'below' },
    ],
    exit: { x: 636, y: 354 },
  },
};

const TALL_CANVAS = { width: 360, height: 712 };

const TALL_FOLDER: Box = { x: 10, y: 276, width: 340, height: 236 };

const TALL_SCENE = sceneOf('tall', TALL_CANVAS, { x: 10, y: 62 }, { x: 10, y: 532 });

const TALL: Layout = {
  ...TALL_CANVAS,
  scene: TALL_SCENE,
  folder: TALL_FOLDER,
  readme: rowAt(22, 328, 290),
  memory: rowAt(22, 376, 290),
  childCaps: { x: 26, y: 442 },
  child: rowAt(22, 454, 290),
  opens: { from: { x: 316, y: 159 }, via: { x: 346, y: 234 }, to: { x: 300, y: 294 } },
  route: {
    from: { x: 400, y: 294 },
    legs: [
      { to: { x: 334, y: 348 }, via: { x: 380, y: 314 }, tag: 'above' },
      { to: { x: 334, y: 474 }, via: { x: 350, y: 414 }, tag: 'below' },
    ],
    exit: { x: 400, y: 524 },
  },
};

const drawingOf = (layout: Layout) => {
  const { scene } = layout;
  const payments = capsuleOf(scene, 'payments');
  const refunds = capsuleOf(scene, 'refunds');

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} steps={[TREE_STEP]} />
      <PlanTree plans={treeOf(scene, TREE_ORDER)} delay={300} steps={[TREE_STEP]} />
      <Added step={FOLDER_STEP} box={payments} corner={CAPSULE_CORNER}>
        <PlanTree plans={treeOf(scene, ['payments'])} steps={FROM_FOLDER} />
      </Added>
      <Added step={CHILD_STEP} box={refunds} corner={CAPSULE_CORNER}>
        <PlanTree plans={treeOf(scene, ['refunds'])} steps={[CHILD_STEP]} />
      </Added>
      <Flow {...layout.opens} owner='project' delay={200} steps={FROM_FOLDER} />
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={FROM_FOLDER}>
        <Added step={README_STEP} box={layout.readme} corner={ROW_CORNER}>
          <FolderRow {...layout.readme} name='README.md' owner='project' note='entry point' steps={[README_STEP]} />
        </Added>
        <Added step={MEMORY_STEP} box={layout.memory} corner={ROW_CORNER}>
          <FolderRow {...layout.memory} name='MEMORY.md' owner='project' steps={[MEMORY_STEP]} />
        </Added>
        <Part steps={[CHILD_STEP]}>
          <FigureText x={layout.childCaps.x} y={layout.childCaps.y} kind='caps' className='fill-ink/50'>
            child plans
          </FigureText>
        </Part>
        <Added step={CHILD_STEP} box={layout.child} corner={ROW_CORNER}>
          <FolderRow {...layout.child} name='refunds.md' owner='project' steps={[CHILD_STEP]} />
        </Added>
      </FolderCard>
      <OnArrival actor={AGENT} stop={README_STOP}>
        <ReadSweep {...layout.readme} corner={ROW_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CHILD_STOP}>
        <ReadSweep {...layout.child} corner={ROW_CORNER} />
        <PlanPing capsule={refunds} delay={300} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={READER_NAMES} />
    </>
  );
};

export const WhatAPlanFolderHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

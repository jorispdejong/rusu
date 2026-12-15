import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Ping, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import { type Scene, SceneBase, TREE_ORDER, capsuleOf, middleOf, sceneOf, treeOf } from './scene';

const LABEL =
  'What a plan folder holds. It starts from the plan folders, a tree of plans beside the project: the README, then website and payments, then sign-in, account and refunds. The plan payments opens beside the tree. It has a part of its own, so it is a plan folder, payments/. The folder holds README.md, its entry point, which an agent reads first. Beside it stands MEMORY.md. Last comes its child plan, refunds.md, which is the plan refunds in the tree. Agent after agent reads the README and walks on to refunds.md.';

const SUMMARY = 'a plan folder holds its README, its memory and its child plans';

const STEPS: FigureStep[] = [
  { text: 'the plan folders: a tree of plans beside the project' },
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

const FROM_FOLDER = [FOLDER_STEP, README_STEP, MEMORY_STEP, CHILD_STEP];

const AGENT = 'reader';

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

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

const rowAt = (x: number, y: number, width: number): Box => ({ x, y, width, height: ROW_HEIGHT });

const WIDE_FOLDER: Box = { x: 350, y: 14, width: 276, height: 236 };

const WIDE_SCENE = sceneOf('wide', { x: 14, y: 40 }, { x: 640, y: 46 });

const WIDE: Layout = {
  width: 940,
  height: 264,
  scene: WIDE_SCENE,
  folder: WIDE_FOLDER,
  readme: rowAt(366, 66, 244),
  memory: rowAt(366, 114, 244),
  childCaps: { x: 370, y: 180 },
  child: rowAt(366, 192, 244),
  opens: { from: { x: 318, y: 137 }, via: { x: 336, y: 112 }, to: { x: 346, y: 86 } },
  route: {
    from: { x: 636, y: -40 },
    legs: [
      { to: { x: 636, y: 86 }, via: { x: 640, y: 20 }, tag: 'above' },
      { to: { x: 636, y: 212 }, via: { x: 644, y: 150 }, tag: 'below' },
    ],
    exit: { x: 636, y: 320 },
  },
};

const TALL_FOLDER: Box = { x: 6, y: 232, width: 348, height: 236 };

const TALL_SCENE = sceneOf('tall', { x: 6, y: 18 }, { x: 6, y: 488 });

const TALL: Layout = {
  width: 360,
  height: 660,
  scene: TALL_SCENE,
  folder: TALL_FOLDER,
  readme: rowAt(22, 284, 290),
  memory: rowAt(22, 332, 290),
  childCaps: { x: 26, y: 398 },
  child: rowAt(22, 410, 290),
  opens: { from: { x: 316, y: 115 }, via: { x: 346, y: 190 }, to: { x: 300, y: 250 } },
  route: {
    from: { x: 400, y: 250 },
    legs: [
      { to: { x: 334, y: 304 }, via: { x: 380, y: 270 }, tag: 'above' },
      { to: { x: 334, y: 430 }, via: { x: 350, y: 370 }, tag: 'below' },
    ],
    exit: { x: 400, y: 480 },
  },
};

const drawingOf = (layout: Layout) => {
  const { scene } = layout;
  const payments = capsuleOf(scene, 'payments');
  const refunds = capsuleOf(scene, 'refunds');
  const refundsMiddle = middleOf(refunds);

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} steps={[TREE_STEP]} />
      <PlanTree plans={treeOf(scene, TREE_ORDER)} delay={300} steps={[TREE_STEP]} />
      <Added step={FOLDER_STEP} box={payments} corner={15}>
        <PlanTree plans={treeOf(scene, ['payments'])} steps={FROM_FOLDER} />
      </Added>
      <Added step={CHILD_STEP} box={refunds} corner={15}>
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
        <Ping x={refundsMiddle.x} y={refundsMiddle.y} r={refunds.width / 2 + 6} delay={300} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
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

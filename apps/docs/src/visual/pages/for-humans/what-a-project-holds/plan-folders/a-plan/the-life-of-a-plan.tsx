import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { CAPSULE_CORNER, type PlanState, PlanTree } from '@/figure/drawings/plan-tree';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { AGENT_NAMES, EXAMPLE_ORDER } from '@/visual/pages/for-humans/example';
import type { ExamplePlanId } from '@/visual/pages/for-humans/example';
import { chipBox } from '@/visual/pages/for-humans/parts';
import { CHIP_CORNER, CHIP_HEIGHT, chipWidth } from '@/visual/pages/for-humans/work-group';

import { FINISHED_STEP, FLIGHT_STEP, FROM_FINISHED, VANISHED_STEP, WRITTEN_STEP } from './life-steps';
import { LifeWork } from './life-work';
import { PlanSections, PlanStateTag } from './plan-sections';
import { MARKED, type Scene, SceneBase, capsuleOf, rowAt, sceneOf, treeOf } from './scene';

const LABEL =
  'The life of a plan. It starts from the plan folders, a tree of plans inside the project, beside its code, with payments/ open beside it, holding README.md, MEMORY.md and refunds.md. refunds.md goes through three states. Framed, it holds What and why, the problem that customers want their money back, its Approach reads TBD, and it has no steps yet. In progress, the Approach and the steps grow together: pay back to the card, then send a receipt, and refunds turns in progress in the tree. Finished, every step is done, and refunds turns done. A finished plan is its own documentation: if the code of refunds vanished from the project, an agent could write it again from the plan. Agent after agent reads refunds.md and writes refunds from it.';

const SUMMARY = 'a plan grows from a problem to a finished plan that the code can be written from';

const STEPS: FigureStep[] = [
  { text: 'framed: refunds.md holds the problem, its Approach reads TBD, and it has no steps' },
  { text: 'in progress: the Approach and the steps grow together' },
  { text: 'finished: every step is done' },
  { text: 'if the code of refunds vanished from the project' },
  { agent: 'a7f2', text: 'wrote the code of refunds again from its plan' },
];

const AGENT = 'writer';

const PLAN_STOP = 0;
const CODE_STOP = 1;

const STEP_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, CODE_STOP];

const FRAMED: Partial<Record<ExamplePlanId, PlanState>> = { ...MARKED, payments: 'open', refunds: 'open' };
const IN_FLIGHT: Partial<Record<ExamplePlanId, PlanState>> = { payments: 'started', refunds: 'started' };
const FINISHED: Partial<Record<ExamplePlanId, PlanState>> = { payments: 'done', refunds: 'done' };

const SHEET_HEIGHT = 246;

const NOTE_GAP = 10;
const NOTE_DROP = 20;
const VANISHED = 'vanished';
const WRITTEN = 'written again from the plan';

type Layout = {
  width: number;
  height: number;
  scene: Scene;
  folder: Box;
  readme: Box;
  memory: Box;
  sheet: Box;
  rewrite: { from: Point; via: Point; to: Point };
  writtenNote: Point & { anchor: 'start' | 'end' };
  route: Route;
};

const WIDE_CANVAS = { width: 940, height: 418 };

const WIDE_SCENE = sceneOf('wide', WIDE_CANVAS, { x: 14, y: 126 }, { x: 640, y: 138 });

const WIDE_CHIP = WIDE_SCENE.work.chips.refunds;

const WIDE: Layout = {
  ...WIDE_CANVAS,
  scene: WIDE_SCENE,
  folder: { x: 350, y: 48, width: 276, height: 352 },
  readme: rowAt(364, 94, 120),
  memory: rowAt(492, 94, 120),
  sheet: { x: 364, y: 144, width: 248, height: SHEET_HEIGHT },
  rewrite: {
    from: { x: 612, y: 354 },
    via: { x: 740, y: 384 },
    to: { x: WIDE_CHIP.x + 40, y: WIDE_CHIP.y + CHIP_HEIGHT + 2 },
  },
  writtenNote: { x: 680, y: 388, anchor: 'start' },
  route: {
    from: { x: 636, y: -40 },
    legs: [
      { to: { x: 636, y: 267 }, via: { x: 644, y: 134 }, tag: 'above' },
      { to: { x: WIDE_CHIP.x + 92, y: WIDE_CHIP.y + 15 }, via: { x: 760, y: 334 }, tag: 'right' },
    ],
    exit: { x: 980, y: 364 },
  },
};

const TALL_CANVAS = { width: 360, height: 856 };

const TALL_SCENE = sceneOf('tall', TALL_CANVAS, { x: 10, y: 62 }, { x: 10, y: 676 });

const TALL_CHIP = TALL_SCENE.work.chips.refunds;

const TALL: Layout = {
  ...TALL_CANVAS,
  scene: TALL_SCENE,
  folder: { x: 10, y: 276, width: 340, height: 360 },
  readme: rowAt(22, 322, 154),
  memory: rowAt(184, 322, 154),
  sheet: { x: 22, y: 372, width: 316, height: SHEET_HEIGHT },
  rewrite: {
    from: { x: 300, y: 618 },
    via: { x: 280, y: 788 },
    to: { x: TALL_CHIP.x + 80, y: TALL_CHIP.y + 15 },
  },
  writtenNote: { x: 282, y: 661, anchor: 'end' },
  route: {
    from: { x: 400, y: 424 },
    legs: [
      { to: { x: 346, y: 495 }, via: { x: 380, y: 464 }, tag: 'above' },
      { to: { x: TALL_CHIP.x + 92, y: TALL_CHIP.y + 15 }, via: { x: 330, y: 768 }, tag: 'right' },
    ],
    exit: { x: 400, y: 888 },
  },
};

const drawingOf = (layout: Layout) => {
  const { scene, sheet, writtenNote } = layout;
  const growing = ['payments', 'refunds'] as const;
  const refunds = scene.work.chips.refunds;

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} hasWork={false} />
      <LifeWork scene={scene} />
      <PlanTree plans={treeOf(scene, EXAMPLE_ORDER, FRAMED)} delay={300} />
      {growing.map(id => (
        <Part key={`flight-${id}`} steps={[FLIGHT_STEP]} until={FINISHED_STEP}>
          <Added step={FLIGHT_STEP} box={capsuleOf(scene, id)} corner={CAPSULE_CORNER}>
            <PlanTree plans={treeOf(scene, [id], IN_FLIGHT)} />
          </Added>
        </Part>
      ))}
      {growing.map(id => (
        <Added key={`done-${id}`} step={FINISHED_STEP} box={capsuleOf(scene, id)} corner={CAPSULE_CORNER}>
          <PlanTree plans={treeOf(scene, [id], FINISHED)} steps={FROM_FINISHED} />
        </Added>
      ))}
      <FolderCard {...layout.folder} name='payments/' delay={100}>
        <FolderRow {...layout.readme} name='README.md' owner='project' delay={250} />
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={300} />
        <Sheet {...sheet} name='refunds.md' owner='project' delay={350}>
          <PlanSections sheet={sheet} />
          <PlanStateTag sheet={sheet} />
        </Sheet>
      </FolderCard>
      <Flow {...layout.rewrite} owner='project' delay={200} steps={[WRITTEN_STEP]} />
      <Part steps={[VANISHED_STEP]} until={WRITTEN_STEP}>
        <FigureText x={refunds.x + chipWidth('refunds') + NOTE_GAP} y={refunds.y + NOTE_DROP} kind='note'>
          {VANISHED}
        </FigureText>
      </Part>
      <Part steps={[WRITTEN_STEP]}>
        <FigureText {...writtenNote} kind='note' delay={400}>
          {WRITTEN}
        </FigureText>
      </Part>
      <OnArrival actor={AGENT} stop={PLAN_STOP}>
        <ReadSweep {...sheet} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <Flash {...chipBox(scene.work.chips.refunds, 'refunds')} corner={CHIP_CORNER} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={AGENT_NAMES} />
    </>
  );
};

export const TheLifeOfAPlan = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

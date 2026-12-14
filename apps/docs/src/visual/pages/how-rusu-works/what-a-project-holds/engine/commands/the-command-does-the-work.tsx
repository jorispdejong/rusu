import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox, cardBox, chipBox } from '@/visual/pages/how-rusu-works/parts';

type Bend = { from: Point; to: Point; via: Point };

type Scene = {
  width: number;
  height: number;
  project: Box;
  code: Point;
  folder: Box;
  manual: Row;
  plans: { outline: Box; plan: Row; written: Point };
  hooks: { outline: Box; after: Row };
  program: { place: Box; cover: Point; drift: Point };
  namesCommand: Bend;
  runsCommand: Bend;
  worker: { from: Point; manual: Leg; chip: Leg; exit: Point };
};

const LABEL =
  'A manual says when, a command does the work. A project holds the code file refunds.ts and _rusu/, with the manual closing out and the plan folders, which hold the plan refunds.md. The rusu program stands outside the project. Agent a7f2 has changed refunds.ts and its plan. Before its first commit it opens closing out. The manual names the command rusu coverage add, and says when to run it. Agent a7f2 runs the command. The command writes coverage.json beside the plan, the same way every time, and no agent edits that file by hand. After the commit, a git hook runs rusu drift check, and no agent decides to.';

const SUMMARY = 'a manual says when a command runs, and the command does the mechanical work';

const STEPS: FigureStep[] = [
  { text: 'a project, with refunds.ts, the manual closing out and the plan refunds.md' },
  { agent: 'a7f2', text: 'changed refunds.ts, and opens closing out before its first commit' },
  { text: 'the manual names rusu coverage add, and says when to run it' },
  { agent: 'a7f2', text: 'runs rusu coverage add' },
  { text: 'the command writes coverage.json, the same way every time, and nobody edits it by hand' },
  { text: 'after the commit, a hook runs rusu drift check, and no agent decides to' },
];

const PROJECT_STEP = 1;
const NAMED_STEP = 3;
const WRITE_STEP = 5;
const HOOK_STEP = 6;

const WORKER = 'worker';
const WORKER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];
const AT_MANUAL = 0;
const AT_CHIP = 1;
const WORKER_STOPS = [ABSENT, AT_MANUAL, AT_MANUAL, AT_CHIP, AT_CHIP, AT_CHIP];

const CODE = 'refunds.ts';
const PLAN = 'refunds.md';
const WRITTEN = 'coverage.json';
const COVER = 'rusu coverage add';
const DRIFT = 'rusu drift check';

const BLOCK_CORNER = 10;
const CARD_CORNER = 13;
const CHIP_CORNER = 20;

const WIDE: Scene = {
  width: 940,
  height: 364,
  project: { x: 20, y: 14, width: 620, height: 336 },
  code: { x: 44, y: 150 },
  folder: { x: 220, y: 40, width: 400, height: 186 },
  manual: { x: 240, y: 76, width: 360 },
  plans: {
    outline: { x: 232, y: 134, width: 376, height: 74 },
    plan: { x: 244, y: 150, width: 160 },
    written: { x: 418, y: 148 },
  },
  hooks: { outline: { x: 44, y: 256, width: 576, height: 72 }, after: { x: 60, y: 274, width: 264 } },
  program: { place: { x: 664, y: 14, width: 256, height: 336 }, cover: { x: 680, y: 120 }, drift: { x: 680, y: 272 } },
  namesCommand: { from: { x: 600, y: 94 }, to: { x: 680, y: 140 }, via: { x: 650, y: 100 } },
  runsCommand: { from: { x: 324, y: 292 }, to: { x: 680, y: 292 }, via: { x: 500, y: 292 } },
  worker: {
    from: { x: -40, y: 110 },
    manual: { to: { x: 150, y: 94 }, tag: 'above' },
    chip: { to: { x: 790, y: 94 }, tag: 'above' },
    exit: { x: 990, y: 60 },
  },
};

const TALL: Scene = {
  width: 360,
  height: 672,
  project: { x: 6, y: 6, width: 348, height: 450 },
  code: { x: 200, y: 26 },
  folder: { x: 14, y: 90, width: 332, height: 262 },
  manual: { x: 30, y: 134, width: 260 },
  plans: {
    outline: { x: 22, y: 200, width: 316, height: 136 },
    plan: { x: 34, y: 220, width: 292 },
    written: { x: 34, y: 274 },
  },
  hooks: { outline: { x: 18, y: 372, width: 324, height: 68 }, after: { x: 30, y: 388, width: 300 } },
  program: { place: { x: 6, y: 476, width: 348, height: 186 }, cover: { x: 24, y: 600 }, drift: { x: 24, y: 540 } },
  namesCommand: { from: { x: 290, y: 152 }, to: { x: 241, y: 620 }, via: { x: 372, y: 400 } },
  runsCommand: { from: { x: 200, y: 424 }, to: { x: 200, y: 540 }, via: { x: 200, y: 482 } },
  worker: {
    from: { x: 400, y: 60 },
    manual: { to: { x: 316, y: 152 }, tag: 'above' },
    chip: { to: { x: 266, y: 620 }, tag: 'right' },
    exit: { x: 400, y: 640 },
  },
};

const workerRoute = (scene: Scene): Route => ({
  from: scene.worker.from,
  legs: [scene.worker.manual, scene.worker.chip],
  exit: scene.worker.exit,
});

const writtenBox = (scene: Scene): Box => ({
  ...cardBox(scene.plans.written, WRITTEN),
  width: fileWidth(WRITTEN, 'holds'),
});

const drawingOf = (scene: Scene) => {
  const { plans, hooks, program } = scene;

  return (
    <>
      <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.6} colour='blue' />
      <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <FileCard {...scene.code} name={CODE} owner='project' delay={300} steps={[PROJECT_STEP]} />
      <FolderCard {...scene.folder} name='_rusu/' delay={200} steps={[PROJECT_STEP]}>
        <Block
          {...scene.manual}
          name='closing out'
          nameKind='thing'
          owner='engine'
          delay={400}
          steps={[PROJECT_STEP]}
        />
        <OwnerOutline {...plans.outline} owner='plans' label='plan folders' delay={500} steps={[PROJECT_STEP]} />
        <FolderRow {...plans.plan} name={PLAN} owner='project' delay={600} steps={[PROJECT_STEP]} />
      </FolderCard>
      <OwnerOutline {...hooks.outline} owner='engine' label='git hooks' delay={500} steps={[PROJECT_STEP]} />
      <Block
        {...hooks.after}
        name='after a commit'
        nameKind='thing'
        owner='engine'
        delay={650}
        steps={[PROJECT_STEP]}
      />
      <Place {...program.place} name='the rusu program' isOutside steps={[PROJECT_STEP]} />
      <Flow {...scene.namesCommand} owner='engine' delay={200} steps={[NAMED_STEP]} />
      <CommandChip {...program.cover} command={COVER} delay={700} steps={[NAMED_STEP]} />
      <Part steps={[WRITE_STEP]}>
        <Travel from={program.cover} to={plans.written} delay={300}>
          <FileCard {...plans.written} name={WRITTEN} owner='project' state='holds' />
        </Travel>
      </Part>
      <Flow {...scene.runsCommand} owner='engine' delay={200} steps={[HOOK_STEP]} />
      <CommandChip {...program.drift} command={DRIFT} delay={700} steps={[HOOK_STEP]} />
      <OnStep at={[HOOK_STEP]}>
        <Flash {...blockBox(hooks.after)} corner={BLOCK_CORNER} />
      </OnStep>
      <OnArrival actor={WORKER} stop={AT_MANUAL}>
        <ReadSweep {...blockBox(scene.manual)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={WORKER} stop={AT_CHIP}>
        <Flash {...chipBox(program.cover, COVER)} corner={CHIP_CORNER} />
      </OnArrival>
      <OnStep at={[WRITE_STEP]}>
        <Flash {...writtenBox(scene)} corner={CARD_CORNER} />
      </OnStep>
      <Actor id={WORKER} route={workerRoute(scene)} stepStops={WORKER_STOPS} names={WORKER_NAMES} />
    </>
  );
};

export const TheCommandDoesTheWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Flow, Track } from '@/figure/flow';
import { Part } from '@/figure/part';
import { PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { sheetHeight } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { EXAMPLE_LEAVES, type ExamplePlanId } from '@/visual/pages/how-rusu-works/example';
import { KeptMark } from '@/visual/pages/how-rusu-works/kept-mark';
import { type Box, markOf, standBy } from '@/visual/pages/how-rusu-works/parts';

import {
  FIRST_STEP,
  PlanFolders,
  Pools,
  Project,
  SCENES,
  type Scene,
  type SceneName,
  Work,
  type WorkPart,
  capsuleOf,
  chipOf,
  codePath,
  planOf,
} from './scene';

const LABEL =
  'Why plan folders exist. On the left stands the project, its own work still empty, and on the right the plan folders. Agent a7f2 has a task too large for one session, and the plan folders give it one plan, README.md, as a place to work it. The plan opens as a sheet with What & why and Approach, where ideas are written down and tried. a7f2 leaves, and agent 3c9e arrives knowing nothing and reads the sheet to carry the work on. The plan splits into website.md and payments.md, so a7f2 works on one and 3c9e on the other at the same time. website.md leans on payments.md, so one agent waits on the other. So each part is split until it stands on its own, with each fact in one place: website.md becomes the folder website/ with sign-in.md and account.md, and payments.md the folder payments/ with refunds.md. A plan with parts of its own is a plan folder, and a plan with none is a plan file. The code of each plan file lands in the project in a place of its own, joined to its plan. An agent changes the code of refunds, and refunds.md is flagged as out of sync. An agent brings refunds.md back in line, and the flag turns to a check. Agent after agent does the same as the code changes.';

const SUMMARY =
  'a large task gets a folder to be worked in, split into parts that stand alone, and kept in sync with its code';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'has a task too large for one session, and a plan to work it in: README.md' },
  { agent: 'a7f2', text: 'writes down what & why and an approach, and tries ideas' },
  { agent: '3c9e', text: 'arrives knowing nothing, and reads on from where a7f2 left' },
  { text: 'the plan splits, so two agents work on its parts at once' },
  { text: 'website.md leans on payments.md, so one agent waits on the other' },
  { text: 'each part is split until it stands alone, each fact in one place' },
  { text: 'the code of each plan file lands in a place of its own' },
  { agent: 'e41b', text: 'changes the code of refunds, and refunds.md is flagged as out of sync' },
  { agent: 'e41b', text: 'brings refunds.md back in line' },
];

const WRITE_STEP = 2;
const SPLIT_STEP = 4;
const LEAN_STEP = 5;
const ALONE_STEP = 6;
const CODE_STEP = 7;
const CHANGE_STEP = 8;

const WRITER = 'writer';
const COLD = 'cold';
const KEEPER = 'keeper';

const ROOT_STOP = 0;
const FIRST_PART_STOP = 1;
const ALONE_STOP = 2;

const WRITER_STOPS = [ROOT_STOP, ROOT_STOP, ABSENT, FIRST_PART_STOP, FIRST_PART_STOP, ALONE_STOP];
const COLD_STOPS = [ABSENT, ABSENT, ROOT_STOP, FIRST_PART_STOP, FIRST_PART_STOP, ALONE_STOP];

const CODE_STOP = 0;
const PLAN_STOP = 1;
const KEEPER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, CODE_STOP, PLAN_STOP];

const KEEPER_NAMES = ['e41b', '9b05', '5d10', '7a3c'];

const CAPSULE_CORNER = 15;
const LINE_PERIOD_MS = 3600;
const STAND_GAP = 14;
const CHECK_CLEARANCE = 28;

const SHEET_LINES = [
  { text: 'What & why', kind: 'name' as const },
  { text: 'Approach', kind: 'name' as const },
];

type Comings = { writer: Point; cold: Point; keeper: Point; exit: Point; keeperExit: Point };

type Story = {
  scene: Scene;
  sheet: { x: number; y: number; width: number };
  comings: Comings;
  syncSide: 'left' | 'right';
};

const STORIES: Record<SceneName, Story> = {
  wide: {
    scene: SCENES.wide,
    syncSide: 'right',
    sheet: { x: 580, y: 84, width: 200 },
    comings: {
      writer: { x: 990, y: 40 },
      cold: { x: 990, y: 140 },
      keeper: { x: -40, y: 300 },
      exit: { x: 990, y: 120 },
      keeperExit: { x: 990, y: 230 },
    },
  },
  tall: {
    scene: SCENES.tall,
    syncSide: 'left',
    sheet: { x: 86, y: 292, width: 220 },
    comings: {
      writer: { x: 400, y: 236 },
      cold: { x: 400, y: 340 },
      keeper: { x: -40, y: 180 },
      exit: { x: 400, y: 300 },
      keeperExit: { x: 400, y: 470 },
    },
  },
};

const PARTS: Array<{ parent: ExamplePlanId; parts: ExamplePlanId[] }> = [
  { parent: 'website', parts: ['signIn', 'account'] },
  { parent: 'payments', parts: ['refunds'] },
];

const standLeft = (box: Box): Point => ({ x: box.x - STAND_GAP, y: box.y + box.height / 2 });

const sheetBox = (story: Story): Box => ({ ...story.sheet, height: sheetHeight(story.sheet, SHEET_LINES) });

const writerRoute = ({ scene, comings }: Story): Route => ({
  from: comings.writer,
  legs: [
    { to: standBy(capsuleOf(scene, 'root')), tag: 'right' },
    { to: standLeft(capsuleOf(scene, 'website', 'website.md')), tag: 'left' },
    { to: standLeft(capsuleOf(scene, 'website')), tag: 'left' },
  ],
  exit: comings.exit,
});

const coldRoute = (story: Story): Route => ({
  from: story.comings.cold,
  legs: [
    { to: standBy(sheetBox(story)), tag: 'right' },
    { to: standBy(capsuleOf(story.scene, 'payments', 'payments.md')), tag: 'right' },
    { to: standBy(capsuleOf(story.scene, 'payments')), tag: 'right' },
  ],
  exit: story.comings.exit,
});

const syncLeg = ({ scene, syncSide }: Story): Route['legs'][number] => {
  const refunds = capsuleOf(scene, 'refunds');
  if (syncSide === 'left') return { to: standLeft(refunds), tag: 'left' };
  return { to: { x: refunds.x + refunds.width + CHECK_CLEARANCE, y: refunds.y + refunds.height / 2 }, tag: 'right' };
};

const keeperRoute = (story: Story): Route => ({
  from: story.comings.keeper,
  legs: [{ to: standBy(chipOf(story.scene, 'refunds')), tag: 'right' }, syncLeg(story)],
  exit: story.comings.keeperExit,
});

const leanOf = (scene: Scene): { from: Point; to: Point; via: Point } => {
  const website = capsuleOf(scene, 'website', 'website.md');
  const payments = capsuleOf(scene, 'payments', 'payments.md');
  const from = { x: website.x + website.width / 2, y: website.y + website.height + 4 };
  const to = { x: payments.x + payments.width / 2, y: payments.y + payments.height + 4 };
  return { from, to, via: { x: (from.x + to.x) / 2, y: from.y + 44 } };
};

const ADDED_AT: Partial<Record<WorkPart, number>> = {
  website: CODE_STEP,
  payments: CODE_STEP,
  signIn: CODE_STEP,
  account: CODE_STEP,
  refunds: CODE_STEP,
};

const drawingOf = (name: SceneName) => {
  const story = STORIES[name];
  const { scene } = story;
  const plan = (id: ExamplePlanId, label?: string) => planOf(scene, id, label);
  const capsule = (id: ExamplePlanId, label?: string) => capsuleOf(scene, id, label);
  const sheet = sheetBox(story);
  const refunds = capsule('refunds');

  return (
    <>
      <Pools scene={scene} />
      <Project scene={scene} />
      <PlanFolders scene={scene} />
      {EXAMPLE_LEAVES.map(leaf => (
        <Track
          key={leaf.id}
          d={codePath(scene, leaf.id)}
          owner='project'
          comets={1}
          periodMs={LINE_PERIOD_MS}
          steps={[CODE_STEP]}
        />
      ))}
      <Work scene={scene} addedAt={ADDED_AT} />
      <PlanTree plans={[plan('root')]} delay={300} steps={[FIRST_STEP]} />
      <Part steps={[WRITE_STEP]} until={SPLIT_STEP}>
        <Added step={WRITE_STEP} box={sheet} corner={20}>
          <Sheet {...story.sheet} owner='project' name='README.md' lines={SHEET_LINES} />
        </Added>
      </Part>
      <OnArrival actor={COLD} stop={ROOT_STOP}>
        <ReadSweep {...sheet} corner={20} />
      </OnArrival>
      <Part steps={[SPLIT_STEP]} until={ALONE_STEP}>
        <Added step={SPLIT_STEP} box={capsule('website', 'website.md')} corner={CAPSULE_CORNER}>
          <PlanTree plans={[plan('root'), plan('website', 'website.md')]} />
        </Added>
        <Added step={SPLIT_STEP} box={capsule('payments', 'payments.md')} corner={CAPSULE_CORNER}>
          <PlanTree plans={[plan('root'), plan('payments', 'payments.md')]} />
        </Added>
      </Part>
      <Part steps={[LEAN_STEP]} until={ALONE_STEP}>
        <Flow {...leanOf(scene)} owner='agent' delay={200} />
      </Part>
      {PARTS.map(group => (
        <Added key={group.parent} step={ALONE_STEP} box={capsule(group.parent)} corner={CAPSULE_CORNER}>
          <PlanTree
            plans={[plan('root'), plan(group.parent), ...group.parts.map(id => plan(id))]}
            delay={200}
            steps={[ALONE_STEP]}
          />
        </Added>
      ))}
      <OnArrival actor={KEEPER} stop={CODE_STOP}>
        <Flash {...chipOf(scene, 'refunds')} corner={9} />
      </OnArrival>
      <Part steps={[CHANGE_STEP]}>
        <KeptMark
          actor={KEEPER}
          stop={PLAN_STOP}
          behindAt={CODE_STOP}
          box={refunds}
          corner={CAPSULE_CORNER}
          mark={markOf(refunds)}
        />
      </Part>
      <Actor
        id={WRITER}
        route={writerRoute(story)}
        stepStops={WRITER_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <Actor id={COLD} route={coldRoute(story)} stepStops={COLD_STOPS} rest='stay' restStop={ABSENT} names={['3c9e']} />
      <Actor id={KEEPER} route={keeperRoute(story)} stepStops={KEEPER_STOPS} names={KEEPER_NAMES} />
    </>
  );
};

export const WhyPlanFolders = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: SCENES.wide.width, height: SCENES.wide.lanedHeight, drawing: drawingOf('wide') }}
    tall={{ width: SCENES.tall.width, height: SCENES.tall.lanedHeight, drawing: drawingOf('tall') }}
    isNarrated={false}
  />
);

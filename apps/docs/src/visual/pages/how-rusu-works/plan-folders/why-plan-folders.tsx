import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow, Track } from '@/figure/flow';
import { Part } from '@/figure/part';
import { PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine } from '@/figure/typed-line';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { EXAMPLE_LEAVES, type ExamplePlanId } from '@/visual/pages/how-rusu-works/example';
import { KeptMark } from '@/visual/pages/how-rusu-works/kept-mark';
import { type Box, chipBox, markOf, standBy } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import {
  FIRST_STEP,
  PlanFolders,
  Pools,
  Project,
  SCENES,
  type Scene,
  Work,
  type WorkPart,
  capsuleOf,
  chipOf,
  codePath,
  planOf,
} from './scene';

const LABEL =
  'Why plan folders exist, told through the needs that shaped them. Agent a7f2 has a task too large for one session, and the plan folders give it a place to work: one plan, README.md, open as an empty sheet beside the project. It types an idea, try idea-a, and tries it in the project. It strikes the idea, types try idea-b, and tries that instead. a7f2 leaves, and the sheet gets a frame, What & why and Approach, so an agent that knows nothing can follow. Agent 3c9e arrives, reads the sheet and carries on. a7f2 comes back, and two agents crowd one plan. So the plan splits into website.md and payments.md, one agent on each. website.md leans on payments.md and is blocked, so a7f2 waits on 3c9e. So each part is split until it stands alone, with each fact in one place: website.md becomes the folder website/ with sign-in.md and account.md, and payments.md the folder payments/ with refunds.md. A plan with parts of its own is a plan folder, and a plan with none is a plan file. The code follows the split: the code of each plan file lands in the project in a place of its own, joined to its plan. An agent changes the code of refunds, and refunds.md is flagged as out of sync. The agent brings refunds.md back in line, and the flag turns to a check. Agent after agent does the same as the code changes.';

const SUMMARY =
  'the plan folders, shaped need by need: a place to work, cold agents, many agents, parts that stand alone, kept in sync';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'has a task too large for one session, and a place to work it: README.md' },
  { agent: 'a7f2', text: 'writes an idea in the plan, and tries it in the project' },
  { agent: 'a7f2', text: 'strikes it, writes a better one, and tries that' },
  { text: 'a7f2 leaves, so the plan gets a frame a cold agent can follow' },
  { agent: '3c9e', text: 'arrives knowing nothing, reads the plan, and carries on' },
  { agent: 'a7f2', text: 'comes back, and two agents crowd one plan' },
  { text: 'the plan splits, one part for each agent' },
  { agent: 'a7f2', text: 'waits: website.md leans on payments.md' },
  { text: 'each part is split until it stands alone, each fact in one place' },
  { text: 'the code follows the split' },
  { agent: 'e41b', text: 'changes the code of refunds, and refunds.md is flagged' },
  { agent: 'e41b', text: 'brings refunds.md back in line' },
];

const TRY_STEP = 2;
const RETRY_STEP = 3;
const FRAME_STEP = 4;
const CROWD_STEP = 6;
const SPLIT_STEP = 7;
const LEAN_STEP = 8;
const ALONE_STEP = 9;
const CODE_STEP = 10;
const CHANGE_STEP = 11;

const WRITER = 'writer';
const RETURNER = 'returner';
const COLD = 'cold';
const KEEPER = 'keeper';

const AT_ROOT = 0;
const AT_TRY = 1;
const AT_TRY_AGAIN = 3;
const WRITER_STOPS = [AT_ROOT, AT_TRY, AT_TRY_AGAIN];

const AT_CROWD = 0;
const AT_WEBSITE = 1;
const RETURNER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_CROWD, AT_WEBSITE, AT_WEBSITE];

const AT_SHEET = 0;
const AT_PAYMENTS = 2;
const COLD_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, AT_SHEET, 1, AT_PAYMENTS, AT_PAYMENTS];

const AT_CODE = 0;
const AT_PLAN = 1;
const KEEPER_STOPS = [...Array.from({ length: CHANGE_STEP - 1 }, () => ABSENT), AT_CODE, AT_PLAN];

const KEEPER_NAMES = ['e41b', '9b05', '5d10', '7a3c'];

const CAPSULE_CORNER = 15;
const SHEET_CORNER = 20;
const LINE_PERIOD_MS = 3600;
const STAND_GAP = 14;
const SHEET_HEIGHT = 122;
const FIRST_ROW = 76;
const ROW_GAP = 26;
const ROW_INSET = 30;
const NOTE_INDENT = 104;

type Layout = {
  scene: Scene;
  sheet: { x: number; y: number; width: number };
  tryAt: Point;
  stands: {
    root: Leg;
    crowd: Leg;
    website: Leg;
    payments: Leg;
    refunds: Leg;
  };
  comings: { writer: Point; cold: Point; keeper: Point; exit: Point; keeperExit: Point };
};

const standLeft = (box: Box): Point => ({ x: box.x - STAND_GAP, y: box.y + box.height / 2 });

const grownRight = (box: Box): Box => ({ ...box, width: box.width + STAND_GAP });

const TALL_SCENE: Scene = {
  width: 360,
  height: 486,
  project: { x: 6, y: 284, width: 348, height: 192 },
  work: { x: 16, y: 326, width: 300, height: 140 },
  groups: {
    website: { x: 24, y: 334, width: 284, height: 82 },
    payments: { x: 24, y: 424, width: 284, height: 36 },
  },
  chips: { signIn: { x: 222, y: 341 }, account: { x: 222, y: 379 }, refunds: { x: 222, y: 427 } },
  outline: { x: 6, y: 18, width: 348, height: 232 },
  tree: {
    root: { x: 180, y: 40 },
    website: { x: 100, y: 96 },
    payments: { x: 280, y: 96 },
    signIn: { x: 70, y: 152 },
    account: { x: 190, y: 152 },
    refunds: { x: 280, y: 206 },
  },
  lanes: {
    refunds: { below: 258, beside: 338 },
    account: { below: 266, beside: 328 },
    signIn: { below: 274, beside: 318 },
  },
  lanedHeight: 486,
  pools: [
    { at: { x: 180, y: 140 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 390 }, r: 200, colour: 'cyan' },
  ],
};

const WIDE_SCENE = SCENES.wide;

const LAYOUTS = {
  wide: {
    scene: WIDE_SCENE,
    sheet: { x: 560, y: 84, width: 240 },
    tryAt: { x: 140, y: 232 },
    stands: {
      root: { to: standBy(capsuleOf(WIDE_SCENE, 'root')), tag: 'right' },
      crowd: { to: standLeft(capsuleOf(WIDE_SCENE, 'root')), tag: 'left' },
      website: { to: standLeft(capsuleOf(WIDE_SCENE, 'website', 'website.md')), tag: 'left' },
      payments: { to: standBy(capsuleOf(WIDE_SCENE, 'payments', 'payments.md')), tag: 'right' },
      refunds: { to: standBy(grownRight(capsuleOf(WIDE_SCENE, 'refunds'))), tag: 'right' },
    },
    comings: {
      writer: { x: 990, y: 40 },
      cold: { x: 990, y: 150 },
      keeper: { x: -40, y: 300 },
      exit: { x: 990, y: 120 },
      keeperExit: { x: 990, y: 230 },
    },
  },
  tall: {
    scene: TALL_SCENE,
    sheet: { x: 60, y: 84, width: 240 },
    tryAt: { x: 60, y: 380 },
    stands: {
      root: { to: standBy(capsuleOf(TALL_SCENE, 'root')), tag: 'right' },
      crowd: { to: standLeft(capsuleOf(TALL_SCENE, 'root')), tag: 'left' },
      website: { to: { x: 100, y: 150 }, tag: 'left' },
      payments: { to: { x: 280, y: 150 }, tag: 'right' },
      refunds: { to: standLeft(capsuleOf(TALL_SCENE, 'refunds')), tag: 'left' },
    },
    comings: {
      writer: { x: 400, y: 55 },
      cold: { x: 400, y: 145 },
      keeper: { x: -40, y: 442 },
      exit: { x: 400, y: 200 },
      keeperExit: { x: 400, y: 300 },
    },
  },
} satisfies Record<string, Layout>;

const sheetBox = (layout: Layout): Box => ({ ...layout.sheet, height: SHEET_HEIGHT });

const tryBox = (layout: Layout, name: string): Box => chipBox(layout.tryAt, name);

const writerRoute = (layout: Layout): Route => {
  const tried = { to: standBy(tryBox(layout, 'idea-a')), tag: 'right' as const };
  return {
    from: layout.comings.writer,
    legs: [layout.stands.root, tried, layout.stands.root, tried],
    exit: layout.comings.exit,
  };
};

const returnerRoute = (layout: Layout): Route => ({
  from: layout.comings.writer,
  legs: [layout.stands.crowd, layout.stands.website],
  exit: layout.comings.exit,
});

const coldRoute = (layout: Layout): Route => ({
  from: layout.comings.cold,
  legs: [{ to: standBy(sheetBox(layout)), tag: 'right' }, layout.stands.root, layout.stands.payments],
  exit: layout.comings.exit,
});

const keeperRoute = (layout: Layout): Route => ({
  from: layout.comings.keeper,
  legs: [{ to: standBy(chipOf(layout.scene, 'refunds')), tag: 'right' }, layout.stands.refunds],
  exit: layout.comings.keeperExit,
});

const leanOf = (scene: Scene): { from: Point; to: Point; via: Point } => {
  const website = capsuleOf(scene, 'website', 'website.md');
  const payments = capsuleOf(scene, 'payments', 'payments.md');
  const from = { x: website.x + website.width + 4, y: website.y + website.height / 2 };
  const to = { x: payments.x - 6, y: payments.y + payments.height / 2 };
  return { from, to, via: { x: (from.x + to.x) / 2, y: from.y } };
};

const ADDED_AT: Partial<Record<WorkPart, number>> = {
  website: CODE_STEP,
  payments: CODE_STEP,
  signIn: CODE_STEP,
  account: CODE_STEP,
  refunds: CODE_STEP,
};

const PARTS: Array<{ parent: ExamplePlanId; parts: ExamplePlanId[] }> = [
  { parent: 'website', parts: ['signIn', 'account'] },
  { parent: 'payments', parts: ['refunds'] },
];

interface TriedProps {
  layout: Layout;
  name: string;
  step: number;
  until: number;
}

const Tried = ({ layout, name, step, until }: TriedProps) => (
  <Part steps={[step]} until={until}>
    <Added step={step} box={tryBox(layout, name)} corner={9}>
      <WorkChip {...layout.tryAt} name={name} />
    </Added>
  </Part>
);

const drawingOf = (layout: Layout) => {
  const { scene } = layout;
  const plan = (id: ExamplePlanId, label?: string) => planOf(scene, id, label);
  const capsule = (id: ExamplePlanId, label?: string) => capsuleOf(scene, id, label);
  const sheet = sheetBox(layout);
  const rowX = sheet.x + ROW_INSET;
  const firstRow = sheet.y + FIRST_ROW;
  const secondRow = firstRow + ROW_GAP;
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
      <Tried layout={layout} name='idea-a' step={TRY_STEP} until={RETRY_STEP} />
      <Tried layout={layout} name='idea-b' step={RETRY_STEP} until={CODE_STEP} />
      <PlanTree plans={[plan('root')]} delay={300} steps={[FIRST_STEP]} />
      <OnStep at={[CROWD_STEP]}>
        <Flash {...capsule('root')} corner={CAPSULE_CORNER + 3} />
      </OnStep>
      <Part steps={[FIRST_STEP]} until={SPLIT_STEP}>
        <Sheet {...layout.sheet} height={SHEET_HEIGHT} owner='project' name='README.md' delay={500} />
        <Part steps={[TRY_STEP]} until={RETRY_STEP}>
          <TypedLine x={rowX} y={firstRow} text='try idea-a' />
        </Part>
        <Part steps={[RETRY_STEP]} until={FRAME_STEP}>
          <Rewrite x={rowX} y={firstRow} before='try idea-a' after='try idea-b' />
        </Part>
        <Part steps={[FRAME_STEP]}>
          <Added step={FRAME_STEP} box={{ ...sheet, y: firstRow - 18, height: ROW_GAP + 26 }} corner={12}>
            <FigureText x={rowX} y={firstRow}>
              What & why
            </FigureText>
            <FigureText x={rowX + NOTE_INDENT} y={firstRow} kind='note'>
              a large task
            </FigureText>
            <FigureText x={rowX} y={secondRow}>
              Approach
            </FigureText>
            <FigureText x={rowX + NOTE_INDENT} y={secondRow} kind='mono'>
              idea-b
            </FigureText>
          </Added>
        </Part>
      </Part>
      <OnArrival actor={COLD} stop={AT_SHEET}>
        <ReadSweep {...sheet} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={WRITER} stop={AT_TRY}>
        <Flash {...tryBox(layout, 'idea-a')} corner={9} />
      </OnArrival>
      <Part steps={[SPLIT_STEP]} until={LEAN_STEP}>
        <Added step={SPLIT_STEP} box={capsule('website', 'website.md')} corner={CAPSULE_CORNER}>
          <PlanTree plans={[plan('root'), plan('website', 'website.md')]} />
        </Added>
      </Part>
      <Part steps={[LEAN_STEP]} until={ALONE_STEP}>
        <PlanTree plans={[plan('root'), { ...plan('website', 'website.md'), state: 'blocked' }]} />
        <Flow {...leanOf(scene)} owner='agent' delay={150} />
      </Part>
      <Part steps={[SPLIT_STEP]} until={ALONE_STEP}>
        <Added step={SPLIT_STEP} box={capsule('payments', 'payments.md')} corner={CAPSULE_CORNER}>
          <PlanTree plans={[plan('root'), plan('payments', 'payments.md')]} />
        </Added>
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
      <OnArrival actor={KEEPER} stop={AT_CODE}>
        <Flash {...chipOf(scene, 'refunds')} corner={9} />
      </OnArrival>
      <Part steps={[CHANGE_STEP]}>
        <KeptMark
          actor={KEEPER}
          stop={AT_PLAN}
          behindAt={AT_CODE}
          box={refunds}
          corner={CAPSULE_CORNER}
          mark={markOf(refunds)}
        />
      </Part>
      <Actor
        id={WRITER}
        route={writerRoute(layout)}
        stepStops={WRITER_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <Actor
        id={RETURNER}
        route={returnerRoute(layout)}
        stepStops={RETURNER_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <Actor
        id={COLD}
        route={coldRoute(layout)}
        stepStops={COLD_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['3c9e']}
      />
      <Actor id={KEEPER} route={keeperRoute(layout)} stepStops={KEEPER_STOPS} names={KEEPER_NAMES} />
    </>
  );
};

export const WhyPlanFolders = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE_SCENE.width, height: WIDE_SCENE.lanedHeight, drawing: drawingOf(LAYOUTS.wide) }}
    tall={{ width: TALL_SCENE.width, height: TALL_SCENE.lanedHeight, drawing: drawingOf(LAYOUTS.tall) }}
    isNarrated={false}
  />
);

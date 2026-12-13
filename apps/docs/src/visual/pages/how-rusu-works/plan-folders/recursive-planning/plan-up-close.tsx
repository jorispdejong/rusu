import { Actor } from '@/figure/actor';
import { OnArrival, OnLap } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import { type PlanState, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import {
  type ExamplePlanId,
  ExampleWork,
  type ExampleWorkLayout,
  exampleLabel,
  examplePlan,
} from '@/visual/pages/how-rusu-works/example';
import { KeptMark } from '@/visual/pages/how-rusu-works/kept-mark';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox, markOf } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'One plan up close. It starts from the plan folders as the page before leaves them: a tree of plans, the README, then website and payments, then sign-in, account and refunds, beside the project. The plan payments opens up close: it is a plan folder, which holds its README.md, its MEMORY.md and its child plans. Its one child, refunds, has no children of its own, so it is a single plan file, refunds.md. The README marks the status of each child, here refunds as in progress, and the tree fills in: sign-in, account and the website are done, refunds and payments are under way. The cursor of the README points at refunds, what is next, and a ring marks it in the tree. refunds.md says what is true of refunds now: refunds go to the card. It is bound to the code of refunds in the project. An agent changes that code so refunds go to store credit, and refunds.md is flagged as out of date. The agent comes back to the plan, strikes the old sentence and writes what is true now, and the flag turns to a check. Agent after agent does the same.';

const SUMMARY = 'a plan holds what one part is, marks where its work stands, and stays true to its code';

const STEPS: FigureStep[] = [
  { text: 'the plan folders: a tree of plans beside the project' },
  { text: 'payments up close: a plan folder, with its README, its memory and its child plans' },
  { text: 'refunds has no children, so its plan is one file: refunds.md' },
  { text: 'the README marks each child, and the tree shows where the work stands' },
  { text: 'its cursor points at what is next: refunds' },
  { text: 'refunds.md states what is true now, and is bound to the code of refunds' },
  { agent: 'a7f2', text: 'changed the code of refunds, and its plan fell out of date' },
  { agent: 'a7f2', text: 'rewrote refunds.md to what is true now, and it holds again' },
];

const TREE_STEP = 1;
const FOLDER_STEP = 2;
const FILE_STEP = 3;
const MARKS_STEP = 4;
const CURSOR_STEP = 5;
const BOUND_STEP = 6;
const CHANGE_STEP = 7;
const KEPT_STEP = 8;

const AGENT = 'keeper';

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const CODE_STOP = 0;
const PLAN_STOP = 1;

const STOP_AT_STEP: Record<number, number> = { [CHANGE_STEP]: CODE_STOP, [KEPT_STEP]: PLAN_STOP };

const STEP_STOPS = STEPS.map((_, index) => STOP_AT_STEP[index + 1] ?? ABSENT);

const STATES: Record<ExamplePlanId, PlanState> = {
  root: 'started',
  website: 'done',
  payments: 'started',
  signIn: 'done',
  account: 'done',
  refunds: 'started',
};

const TREE_ORDER: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

const TO_CARD = 'refunds go to the card';
const TO_CREDIT = 'refunds go to store credit';

const LINE_SIZE = 14;
const LINE_DROP = 76;
const LINE_INSET = 30;
const README_FIRST_ROW = 80;
const README_ROW_GAP = 30;
const README_INSET = 30;

type Layout = {
  width: number;
  height: number;
  outline: Box;
  tree: Record<ExamplePlanId, Point>;
  folder: Box;
  readme: Box;
  memory: { x: number; y: number; width: number };
  file: Box;
  project: Box;
  work: ExampleWorkLayout;
  bond: { from: Point; via: Point; to: Point };
  route: Route;
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 370,
  outline: { x: 14, y: 90, width: 316, height: 196 },
  tree: {
    root: { x: 172, y: 112 },
    website: { x: 120, y: 172 },
    payments: { x: 266, y: 172 },
    signIn: { x: 70, y: 232 },
    account: { x: 170, y: 232 },
    refunds: { x: 266, y: 232 },
  },
  folder: { x: 352, y: 14, width: 270, height: 346 },
  readme: { x: 368, y: 62, width: 238, height: 132 },
  memory: { x: 368, y: 204, width: 238 },
  file: { x: 368, y: 256, width: 238, height: 90 },
  project: { x: 646, y: 14, width: 280, height: 172 },
  work: {
    groups: {
      website: { x: 660, y: 64, width: 252, height: 44 },
      payments: { x: 660, y: 120, width: 252, height: 44 },
    },
    chips: { signIn: { x: 738, y: 71 }, account: { x: 823, y: 71 }, refunds: { x: 746, y: 127 } },
  },
  bond: { from: { x: 606, y: 318 }, via: { x: 790, y: 318 }, to: { x: 785, y: 160 } },
  route: {
    from: { x: 900, y: 430 },
    legs: [
      { to: { x: 842, y: 142 }, via: { x: 940, y: 260 }, tag: 'right' },
      { to: { x: 640, y: 262 }, via: { x: 760, y: 230 }, tag: 'right' },
    ],
    exit: { x: 980, y: 330 },
    exitVia: { x: 800, y: 300 },
  },
  pools: { mint: { x: 487, y: 200 }, cyan: { x: 170, y: 190 } },
};

const TALL: Layout = {
  width: 360,
  height: 748,
  outline: { x: 6, y: 18, width: 348, height: 196 },
  tree: {
    root: { x: 180, y: 40 },
    website: { x: 112, y: 100 },
    payments: { x: 264, y: 100 },
    signIn: { x: 62, y: 160 },
    account: { x: 162, y: 160 },
    refunds: { x: 264, y: 160 },
  },
  folder: { x: 6, y: 232, width: 348, height: 332 },
  readme: { x: 22, y: 278, width: 270, height: 126 },
  memory: { x: 22, y: 412, width: 270 },
  file: { x: 22, y: 460, width: 270, height: 90 },
  project: { x: 6, y: 578, width: 348, height: 162 },
  work: {
    groups: {
      website: { x: 16, y: 624, width: 328, height: 44 },
      payments: { x: 16, y: 680, width: 328, height: 44 },
    },
    chips: { signIn: { x: 108, y: 631 }, account: { x: 195, y: 631 }, refunds: { x: 116, y: 687 } },
  },
  bond: { from: { x: 292, y: 520 }, via: { x: 330, y: 610 }, to: { x: 155, y: 687 } },
  route: {
    from: { x: 420, y: 790 },
    legs: [
      { to: { x: 222, y: 702 }, via: { x: 330, y: 770 }, tag: 'right' },
      { to: { x: 318, y: 486 }, via: { x: 360, y: 600 }, tag: 'above' },
    ],
    exit: { x: 420, y: 420 },
    exitVia: { x: 380, y: 440 },
  },
  pools: { mint: { x: 180, y: 400 }, cyan: { x: 180, y: 120 } },
};

const capsuleOf = (layout: Layout, id: ExamplePlanId): Box =>
  capsuleBox({ ...layout.tree[id], label: exampleLabel(id) });

const treeOf = (layout: Layout, ids: ExamplePlanId[], isMarked: boolean, cursor?: ExamplePlanId) =>
  ids.map(id => ({
    ...examplePlan(id, layout.tree),
    state: isMarked ? STATES[id] : ('open' as const),
    isCursor: id === cursor,
  }));

interface ReadmeLinesProps {
  readme: Box;
}

const ReadmeLines = ({ readme }: ReadmeLinesProps) => {
  const left = readme.x + README_INSET;
  const right = readme.x + readme.width - 20;
  const plans = readme.y + README_FIRST_ROW;
  const cursor = plans + README_ROW_GAP;

  return (
    <>
      <FigureText x={left} y={plans} delay={300}>
        Plans
      </FigureText>
      <FigureText x={left} y={cursor} delay={360}>
        Cursor
      </FigureText>
      <Part steps={[MARKS_STEP]}>
        <Added step={MARKS_STEP} box={{ x: right - 128, y: plans - 18, width: 132, height: 26 }} corner={8}>
          <FigureText x={right} y={plans} kind='mono' anchor='end'>
            <tspan className='fill-ink/50'>[~]</tspan> refunds.md
          </FigureText>
        </Added>
      </Part>
      <Part steps={[CURSOR_STEP]}>
        <Added step={CURSOR_STEP} box={{ x: right - 90, y: cursor - 18, width: 94, height: 26 }} corner={8}>
          <FigureText x={right} y={cursor} kind='mono' anchor='end' className='fill-coral font-semibold'>
            refunds.md
          </FigureText>
        </Added>
      </Part>
    </>
  );
};

interface PlanLineProps {
  file: Box;
}

const PlanLine = ({ file }: PlanLineProps) => {
  const spot = { x: file.x + LINE_INSET, y: file.y + LINE_DROP, size: LINE_SIZE };
  const still = (text: string) => (
    <text x={spot.x} y={spot.y} className='fill-ink font-text font-medium' style={{ fontSize: LINE_SIZE }}>
      {text}
    </text>
  );

  return (
    <>
      <StepGate until={KEPT_STEP}>{still(TO_CARD)}</StepGate>
      <OnArrival actor={AGENT} stop={PLAN_STOP} still={still(TO_CREDIT)}>
        <OnLap actor={AGENT} stop={PLAN_STOP} laps={2} lap={0}>
          <Rewrite {...spot} before={TO_CARD} after={TO_CREDIT} look='text' delay={500} />
        </OnLap>
        <OnLap actor={AGENT} stop={PLAN_STOP} laps={2} lap={1}>
          <Rewrite {...spot} before={TO_CREDIT} after={TO_CARD} look='text' delay={500} />
        </OnLap>
      </OnArrival>
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { readme, file } = layout;
  const refundsChip = chipBox(layout.work.chips.refunds, 'refunds');

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={240} colour='mint' />
      <Place {...layout.project} name='project' delay={100} steps={[TREE_STEP]} />
      <ExampleWork layout={layout.work} groupSteps={[TREE_STEP]} leafSteps={[TREE_STEP]} delay={200} />
      <OwnerOutline {...layout.outline} owner='plans' label='plan folders' delay={100} steps={[TREE_STEP]} />
      <Part steps={[TREE_STEP]} until={MARKS_STEP}>
        <Added step={FOLDER_STEP} box={capsuleOf(layout, 'payments')} corner={15}>
          <Added step={FILE_STEP} box={capsuleOf(layout, 'refunds')} corner={15}>
            <PlanTree plans={treeOf(layout, TREE_ORDER, false)} delay={300} />
          </Added>
        </Added>
      </Part>
      <Part steps={[MARKS_STEP]}>
        <PlanTree plans={treeOf(layout, TREE_ORDER, true)} />
      </Part>
      <Part steps={[CURSOR_STEP]}>
        <PlanTree plans={treeOf(layout, ['refunds'], true, 'refunds')} />
      </Part>
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={[FOLDER_STEP]}>
        <Sheet {...readme} name='README.md' owner='project' delay={250}>
          <ReadmeLines readme={readme} />
        </Sheet>
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={400} />
      </FolderCard>
      <Part steps={[FILE_STEP, BOUND_STEP, KEPT_STEP]}>
        <Added step={FILE_STEP} box={file} corner={20}>
          <Sheet {...file} name='refunds.md' owner='project' delay={150}>
            <PlanLine file={file} />
          </Sheet>
        </Added>
      </Part>
      <Flow {...layout.bond} owner='project' delay={200} steps={[BOUND_STEP]} />
      <KeptMark actor={AGENT} stop={PLAN_STOP} behindAt={CODE_STOP} box={file} corner={20} mark={markOf(file)} />
      <OnArrival actor={AGENT} stop={CODE_STOP}>
        <Flash {...refundsChip} corner={9} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={PLAN_STOP}>
        <ReadSweep {...file} corner={20} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const PlanUpClose = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

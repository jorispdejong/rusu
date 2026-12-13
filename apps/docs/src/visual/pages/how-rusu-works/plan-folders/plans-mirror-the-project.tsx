import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Ping, PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Place } from '@/figure/place';
import { PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import {
  type ExamplePlanId,
  ExampleWork,
  type ExampleWorkLayout,
  exampleLabel,
  examplePlan,
} from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'The plan folders mirror the project. It starts from the project as the first page leaves it: a website folder with sign-in and account, and a payments folder with refunds. The plan folders hold one plan, the README, for the whole project. It splits into a plan for the website and one for payments, each lighting up with its folder, and those split into a plan for sign-in, account and refunds. Then an agent asked to work on refunds reads down the tree: the README, then payments, then refunds. It works on refunds in the project, comes back to its plan and leaves it true, and a check pops in. Agent after agent does the same.';

const SUMMARY = 'the plans form a tree that mirrors the project, and an agent reads down it to its work';

const STEPS: FigureStep[] = [
  { text: 'the project: a website with sign-in and account, and payments with refunds' },
  { text: 'the plan folders hold one plan for the whole project' },
  { text: 'it splits into a plan for each part: the website and payments' },
  { text: 'and those split again, down to sign-in, account and refunds' },
  { agent: 'a7f2', text: 'asked to work on refunds, reads down the tree to its plan' },
  { agent: 'a7f2', text: 'works on refunds, and leaves its plan true' },
];

const PROJECT_STEP = 1;
const ROOT_STEP = 2;
const GROUPS_STEP = 3;
const LEAVES_STEP = 4;

const AGENT = 'reader';

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const READ_PATH: ExamplePlanId[] = ['root', 'payments', 'refunds'];

const REFUNDS_PLAN_STOP = READ_PATH.length - 1;
const REFUNDS_WORK_STOP = READ_PATH.length;
const REFUNDS_KEPT_STOP = READ_PATH.length + 1;

const STEP_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, REFUNDS_PLAN_STOP, REFUNDS_KEPT_STOP];

type Layout = {
  width: number;
  height: number;
  project: Box;
  work: ExampleWorkLayout;
  outline: Box;
  tree: Record<ExamplePlanId, Point>;
  workStand: Point;
  from: Point;
  exit: Point;
  pools: { cyan: Point; mint: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 240,
  project: { x: 20, y: 30, width: 380, height: 180 },
  work: {
    groups: {
      website: { x: 36, y: 80, width: 348, height: 44 },
      payments: { x: 36, y: 136, width: 348, height: 44 },
    },
    chips: { signIn: { x: 118, y: 87 }, account: { x: 205, y: 87 }, refunds: { x: 126, y: 143 } },
  },
  outline: { x: 440, y: 30, width: 480, height: 180 },
  tree: {
    root: { x: 680, y: 48 },
    website: { x: 590, y: 106 },
    payments: { x: 790, y: 106 },
    signIn: { x: 540, y: 164 },
    account: { x: 640, y: 164 },
    refunds: { x: 790, y: 164 },
  },
  workStand: { x: 240, y: 158 },
  from: { x: 680, y: -40 },
  exit: { x: 980, y: 180 },
  pools: { cyan: { x: 210, y: 120 }, mint: { x: 680, y: 120 } },
};

const TALL: Layout = {
  width: 360,
  height: 410,
  project: { x: 6, y: 6, width: 348, height: 170 },
  work: {
    groups: {
      website: { x: 16, y: 54, width: 328, height: 44 },
      payments: { x: 16, y: 110, width: 328, height: 44 },
    },
    chips: { signIn: { x: 108, y: 61 }, account: { x: 195, y: 61 }, refunds: { x: 116, y: 117 } },
  },
  outline: { x: 16, y: 200, width: 328, height: 196 },
  tree: {
    root: { x: 180, y: 220 },
    website: { x: 130, y: 280 },
    payments: { x: 274, y: 280 },
    signIn: { x: 82, y: 344 },
    account: { x: 178, y: 344 },
    refunds: { x: 274, y: 344 },
  },
  workStand: { x: 222, y: 132 },
  from: { x: 400, y: 190 },
  exit: { x: 400, y: 190 },
  pools: { cyan: { x: 180, y: 90 }, mint: { x: 180, y: 300 } },
};

const capsuleOf = (layout: Layout, id: ExamplePlanId): Box =>
  capsuleBox({ ...layout.tree[id], label: exampleLabel(id) });

const standBeside = (box: Box): Point => ({ x: box.x + box.width + 14, y: box.y + box.height / 2 });

const readerRoute = (layout: Layout): Route => {
  const refunds = standBeside(capsuleOf(layout, 'refunds'));
  return {
    from: layout.from,
    legs: [
      ...READ_PATH.map(id => ({ to: standBeside(capsuleOf(layout, id)), tag: 'right' as const })),
      { to: layout.workStand, tag: 'right' },
      { to: refunds, tag: 'right' },
    ],
    exit: layout.exit,
  };
};

const drawingOf = (layout: Layout) => {
  const plan = (id: ExamplePlanId) => examplePlan(id, layout.tree);
  const refunds = capsuleOf(layout, 'refunds');

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={240} colour='mint' />
      <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <ExampleWork
        layout={layout.work}
        groupSteps={[PROJECT_STEP]}
        leafSteps={[PROJECT_STEP]}
        groupAddedAt={GROUPS_STEP}
        leafAddedAt={LEAVES_STEP}
        delay={250}
      />
      <OwnerOutline {...layout.outline} owner='plans' label='plan folders' delay={100} steps={[ROOT_STEP]} />
      <PlanTree plans={[plan('root')]} delay={300} steps={[ROOT_STEP]} />
      <Added step={GROUPS_STEP} box={capsuleOf(layout, 'website')} corner={15}>
        <Added step={GROUPS_STEP} box={capsuleOf(layout, 'payments')} corner={15}>
          <PlanTree plans={[plan('root'), plan('website'), plan('payments')]} delay={300} steps={[GROUPS_STEP]} />
        </Added>
      </Added>
      <Added step={LEAVES_STEP} box={capsuleOf(layout, 'signIn')} corner={15}>
        <Added step={LEAVES_STEP} box={capsuleOf(layout, 'account')} corner={15}>
          <Added step={LEAVES_STEP} box={refunds} corner={15}>
            <PlanTree
              plans={[plan('website'), plan('payments'), plan('signIn'), plan('account'), plan('refunds')]}
              delay={300}
              steps={[LEAVES_STEP]}
            />
          </Added>
        </Added>
      </Added>
      {READ_PATH.map((id, stop) => {
        const box = capsuleOf(layout, id);
        return (
          <OnArrival key={id} actor={AGENT} stop={stop}>
            <Ping x={box.x + box.width / 2} y={box.y + box.height / 2} r={box.width / 2 + 6} />
          </OnArrival>
        );
      })}
      <OnArrival actor={AGENT} stop={REFUNDS_WORK_STOP}>
        <Flash {...chipBox(layout.work.chips.refunds, 'refunds')} corner={9} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={REFUNDS_KEPT_STOP}>
        <PopCheck x={refunds.x + refunds.width - 4} y={refunds.y + 2} />
      </OnArrival>
      <Actor id={AGENT} route={readerRoute(layout)} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const PlansMirrorTheProject = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

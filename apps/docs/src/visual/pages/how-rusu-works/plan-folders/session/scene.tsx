import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Ping, PopCheck } from '@/figure/effects';
import { Commit, Landing, Rail } from '@/figure/history';
import type { TagSide } from '@/figure/name-tag';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import { type Plan, type PlanState, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { type ExampleLeaf, type ExamplePlanId, exampleLabel, examplePlan } from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox, openPlan } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip, WorkGroup } from '@/visual/pages/how-rusu-works/work-group';

export type GrownPlanId = 'ledger' | 'store' | 'view';

export type PlanId = ExamplePlanId | GrownPlanId;

export type CodeId = ExampleLeaf | 'ledger';

export type Stand = { at: Point; tag: TagSide };

export type Layout = {
  width: number;
  height: number;
  project: Box;
  groups: { website: Box; payments: Box };
  chips: Record<CodeId, Point>;
  plans: Box;
  tree: Record<PlanId, Point>;
  drift: Point;
  folderFiles: { readme: Point; memory: Point; width: number };
  history: Box;
  rail: { from: number; to: number; y: number };
  earlier: number[];
  lastCommit: number;
  lastStamp: number;
  changed: number;
  commit: number;
  stamp: number;
  planStands: Record<PlanId, Stand>;
  codeStands: Record<CodeId, Stand>;
  entry: Stand;
  searchStand: Stand;
  driftStand: Stand;
  from: Point;
  exit: Point;
  pools: { cyan: Point; mint: Point; cyanR: number; mintR: number };
};

export const WIDE: Layout = {
  width: 940,
  height: 392,
  project: { x: 20, y: 30, width: 380, height: 230 },
  groups: {
    website: { x: 36, y: 104, width: 348, height: 44 },
    payments: { x: 36, y: 176, width: 348, height: 44 },
  },
  chips: {
    signIn: { x: 118, y: 111 },
    account: { x: 205, y: 111 },
    refunds: { x: 126, y: 183 },
    ledger: { x: 215, y: 183 },
  },
  plans: { x: 440, y: 30, width: 480, height: 230 },
  tree: {
    root: { x: 680, y: 46 },
    website: { x: 570, y: 100 },
    payments: { x: 795, y: 100 },
    signIn: { x: 520, y: 154 },
    account: { x: 620, y: 154 },
    refunds: { x: 735, y: 154 },
    ledger: { x: 855, y: 154 },
    store: { x: 790, y: 208 },
    view: { x: 868, y: 208 },
  },
  drift: { x: 782, y: 40 },
  folderFiles: { readme: { x: 672, y: 208 }, memory: { x: 796, y: 208 }, width: 116 },
  history: { x: 20, y: 282, width: 900, height: 96 },
  rail: { from: 50, to: 890, y: 318 },
  earlier: [120, 210, 300],
  lastCommit: 390,
  lastStamp: 480,
  changed: 620,
  commit: 620,
  stamp: 740,
  planStands: {
    root: { at: { x: 734, y: 61 }, tag: 'right' },
    website: { at: { x: 628, y: 115 }, tag: 'right' },
    payments: { at: { x: 858, y: 115 }, tag: 'right' },
    signIn: { at: { x: 460, y: 169 }, tag: 'below' },
    account: { at: { x: 678, y: 169 }, tag: 'above' },
    refunds: { at: { x: 678, y: 169 }, tag: 'above' },
    ledger: { at: { x: 909, y: 169 }, tag: 'above' },
    store: { at: { x: 740, y: 223 }, tag: 'left' },
    view: { at: { x: 914, y: 223 }, tag: 'above' },
  },
  codeStands: {
    signIn: { at: { x: 157, y: 96 }, tag: 'right' },
    account: { at: { x: 244, y: 96 }, tag: 'right' },
    refunds: { at: { x: 165, y: 166 }, tag: 'right' },
    ledger: { at: { x: 250, y: 166 }, tag: 'right' },
  },
  entry: { at: { x: 420, y: 40 }, tag: 'above' },
  searchStand: { at: { x: 466, y: 66 }, tag: 'right' },
  driftStand: { at: { x: 768, y: 62 }, tag: 'left' },
  from: { x: 680, y: -40 },
  exit: { x: 980, y: 330 },
  pools: { cyan: { x: 210, y: 160 }, mint: { x: 680, y: 160 }, cyanR: 200, mintR: 240 },
};

export const TALL: Layout = {
  width: 360,
  height: 632,
  project: { x: 6, y: 6, width: 348, height: 170 },
  groups: {
    website: { x: 16, y: 54, width: 328, height: 44 },
    payments: { x: 16, y: 110, width: 328, height: 44 },
  },
  chips: {
    signIn: { x: 108, y: 61 },
    account: { x: 195, y: 61 },
    refunds: { x: 116, y: 117 },
    ledger: { x: 205, y: 117 },
  },
  plans: { x: 6, y: 200, width: 348, height: 296 },
  tree: {
    root: { x: 150, y: 222 },
    website: { x: 96, y: 278 },
    payments: { x: 262, y: 278 },
    signIn: { x: 56, y: 334 },
    account: { x: 158, y: 334 },
    refunds: { x: 214, y: 390 },
    ledger: { x: 306, y: 390 },
    store: { x: 236, y: 446 },
    view: { x: 312, y: 446 },
  },
  drift: { x: 230, y: 210 },
  folderFiles: { readme: { x: 112, y: 440 }, memory: { x: 232, y: 440 }, width: 112 },
  history: { x: 6, y: 518, width: 348, height: 104 },
  rail: { from: 20, to: 340, y: 556 },
  earlier: [36, 84],
  lastCommit: 132,
  lastStamp: 188,
  changed: 262,
  commit: 248,
  stamp: 312,
  planStands: {
    root: { at: { x: 204, y: 237 }, tag: 'right' },
    website: { at: { x: 154, y: 293 }, tag: 'right' },
    payments: { at: { x: 325, y: 293 }, tag: 'above' },
    signIn: { at: { x: 56, y: 380 }, tag: 'below' },
    account: { at: { x: 158, y: 380 }, tag: 'below' },
    refunds: { at: { x: 156, y: 405 }, tag: 'left' },
    ledger: { at: { x: 342, y: 364 }, tag: 'above' },
    store: { at: { x: 186, y: 461 }, tag: 'left' },
    view: { at: { x: 312, y: 488 }, tag: 'left' },
  },
  codeStands: {
    signIn: { at: { x: 147, y: 47 }, tag: 'right' },
    account: { at: { x: 234, y: 47 }, tag: 'right' },
    refunds: { at: { x: 155, y: 103 }, tag: 'right' },
    ledger: { at: { x: 240, y: 103 }, tag: 'right' },
  },
  entry: { at: { x: 330, y: 188 }, tag: 'left' },
  searchStand: { at: { x: 28, y: 240 }, tag: 'right' },
  driftStand: { at: { x: 210, y: 232 }, tag: 'below' },
  from: { x: 400, y: 190 },
  exit: { x: 400, y: 600 },
  pools: { cyan: { x: 180, y: 90 }, mint: { x: 180, y: 350 }, cyanR: 180, mintR: 210 },
};

export const BASE_STEP = 1;

const GROWN: Record<GrownPlanId, { label: string; parent: PlanId }> = {
  ledger: { label: 'ledger', parent: 'payments' },
  store: { label: 'store', parent: 'ledger' },
  view: { label: 'view', parent: 'ledger' },
};

const isGrown = (id: PlanId): id is GrownPlanId => id in GROWN;

export const labelOf = (id: PlanId): string => (isGrown(id) ? GROWN[id].label : exampleLabel(id));

export const planOf = (layout: Layout, id: PlanId, state: PlanState, isCursor = false): Plan => {
  const plan = isGrown(id)
    ? openPlan(id, GROWN[id].label, layout.tree[id], GROWN[id].parent)
    : examplePlan(id, layout.tree);
  return { ...plan, state, isCursor };
};

export const capsuleOf = (layout: Layout, id: PlanId): Box => capsuleBox({ ...layout.tree[id], label: labelOf(id) });

export const chipOf = (layout: Layout, id: CodeId): Box => chipBox(layout.chips[id], id === 'signIn' ? 'sign-in' : id);

export const beadAt = (layout: Layout, x: number): Point => ({ x, y: layout.rail.y });

export const standBefore = (layout: Layout, x: number): Point => ({ x: x - 30, y: layout.rail.y - 30 });

export const planLeg = (layout: Layout, id: PlanId): Leg => ({
  to: layout.planStands[id].at,
  tag: layout.planStands[id].tag,
});

export const codeLeg = (layout: Layout, id: CodeId): Leg => ({
  to: layout.codeStands[id].at,
  tag: layout.codeStands[id].tag,
});

export const beadLeg = (layout: Layout, x: number): Leg => ({ to: standBefore(layout, x), tag: 'above' });

export const standLeg = (stand: Stand): Leg => ({ to: stand.at, tag: stand.tag });

export const unionOf = (boxes: Box[]): Box => {
  const left = Math.min(...boxes.map(box => box.x));
  const top = Math.min(...boxes.map(box => box.y));
  const right = Math.max(...boxes.map(box => box.x + box.width));
  const bottom = Math.max(...boxes.map(box => box.y + box.height));
  return { x: left, y: top, width: right - left, height: bottom - top };
};

const CAPSULE_CORNER = 15;

interface ChangeProps {
  step: number;
  until?: number;
  box: Box;
  plans: Plan[];
}

export const Change = ({ step, until, box, plans }: ChangeProps) => (
  <Part steps={[step]} until={until}>
    <Added step={step} box={box} corner={CAPSULE_CORNER}>
      <PlanTree plans={plans} />
    </Added>
  </Part>
);

interface CursorProps {
  layout: Layout;
  plan: { id: PlanId; state: PlanState };
  from: number;
  until?: number;
}

export const Cursor = ({ layout, plan, from, until }: CursorProps) => (
  <Part steps={[from]} until={until}>
    <PlanTree plans={[planOf(layout, plan.id, plan.state, true)]} delay={500} />
  </Part>
);

export const pingOn = (box: Box) => <Ping x={box.x + box.width / 2} y={box.y + box.height / 2} r={box.width / 2 + 6} />;

export const checkOn = (box: Box) => <PopCheck x={box.x + box.width - 4} y={box.y + 2} />;

interface GroundProps {
  layout: Layout;
  hasLastSession?: boolean;
}

export const Ground = ({ layout, hasLastSession = true }: GroundProps) => (
  <>
    <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={layout.pools.cyanR} colour='cyan' />
    <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={layout.pools.mintR} colour='mint' />
    <Place {...layout.project} name='project' delay={100} steps={[BASE_STEP]} />
    <WorkGroup {...layout.groups.website} name='website' delay={250} steps={[BASE_STEP]} />
    <WorkGroup {...layout.groups.payments} name='payments' delay={350} steps={[BASE_STEP]} />
    <WorkChip {...layout.chips.signIn} name='sign-in' delay={450} steps={[BASE_STEP]} />
    <WorkChip {...layout.chips.account} name='account' delay={550} steps={[BASE_STEP]} />
    <WorkChip {...layout.chips.refunds} name='refunds' delay={650} steps={[BASE_STEP]} />
    <OwnerOutline {...layout.plans} owner='plans' label='plan folders' delay={150} steps={[BASE_STEP]} />
    <OwnerOutline {...layout.history} owner='project' label='history' delay={150} steps={[BASE_STEP]} />
    <Rail d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`} comets={1} delay={300} steps={[BASE_STEP]} />
    {layout.earlier.map((x, index) => (
      <Commit key={x} {...beadAt(layout, x)} delay={500 + index * 100} steps={[BASE_STEP]} />
    ))}
    {hasLastSession && (
      <>
        <Commit {...beadAt(layout, layout.lastCommit)} delay={800} steps={[BASE_STEP]} />
        <Commit {...beadAt(layout, layout.lastStamp)} kind='stamp' delay={900} steps={[BASE_STEP]} />
      </>
    )}
  </>
);

export const NEXT = 'next';

const NEXT_NAMES = ['3c9e', 'e41b', '9b05', '5d10'];

const NEXT_ROOT_STOP = 0;
const NEXT_PAYMENTS_STOP = 1;
const NEXT_PLAN_STOP = 2;
const NEXT_CODE_STOP = 3;
const NEXT_COMMIT_STOP = 4;
const NEXT_STAMP_STOP = 5;

const nextRoute = (layout: Layout, beads: { commit: number; stamp: number }): Route => ({
  from: layout.from,
  legs: [
    planLeg(layout, 'root'),
    planLeg(layout, 'payments'),
    planLeg(layout, 'refunds'),
    codeLeg(layout, 'refunds'),
    beadLeg(layout, beads.commit),
    beadLeg(layout, beads.stamp),
  ],
  exit: layout.exit,
});

interface NextAgentsProps {
  layout: Layout;
  stepCount: number;
  beads: { commit: number; stamp: number };
}

export const NextAgents = ({ layout, stepCount, beads }: NextAgentsProps) => {
  const refunds = capsuleOf(layout, 'refunds');

  return (
    <>
      <OnArrival actor={NEXT} stop={NEXT_ROOT_STOP}>
        {pingOn(capsuleOf(layout, 'root'))}
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_PAYMENTS_STOP}>
        {pingOn(capsuleOf(layout, 'payments'))}
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_PLAN_STOP}>
        {checkOn(refunds)}
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_CODE_STOP}>
        <Flash {...chipOf(layout, 'refunds')} corner={9} />
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_COMMIT_STOP}>
        <Landing from={standBefore(layout, beads.commit)} to={beadAt(layout, beads.commit)} />
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_STAMP_STOP}>
        <Landing from={standBefore(layout, beads.stamp)} to={beadAt(layout, beads.stamp)} isStamp />
      </OnArrival>
      <Actor
        id={NEXT}
        route={nextRoute(layout, beads)}
        stepStops={Array.from({ length: stepCount }, () => ABSENT)}
        names={NEXT_NAMES}
      />
    </>
  );
};

export const lastSession = (layout: Layout) => ({ commit: layout.lastCommit, stamp: layout.lastStamp });

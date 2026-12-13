import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Place } from '@/figure/place';
import { PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';

import { OwnerOutline } from './owner-outline';
import { type Box, capsuleBox, chipBox, openPlan } from './parts';
import { WorkChip, WorkGroup } from './work-group';

const LABEL =
  'The plans mirror the project. On the left, the project: a website folder holding sign-in and account, and a payments folder holding refunds. On the right, the plan folders: a README with a plan for the website and one for payments, and under them a plan for sign-in, account and refunds. An agent works on one part after another, and each time the part and its plan light up together.';

const SUMMARY = 'every part of the project has its plan, nested the way the project is';

const WORKER = 'worker';

const WORKER_NAMES = ['3a9f', 'c16e', '70bd', 'e2c5'];

type Leaf = 'signIn' | 'account' | 'refunds';

const LEAVES: Array<{ id: Leaf; name: string; parent: 'website' | 'payments' }> = [
  { id: 'signIn', name: 'sign-in', parent: 'website' },
  { id: 'account', name: 'account', parent: 'website' },
  { id: 'refunds', name: 'refunds', parent: 'payments' },
];

type Layout = {
  width: number;
  height: number;
  project: Box;
  website: Box;
  payments: Box;
  chips: Record<Leaf, Point>;
  stands: Record<Leaf, Point>;
  outline: Box;
  tree: Record<'root' | 'website' | 'payments' | Leaf, Point>;
  from: Point;
  pools: Point[];
};

const WIDE: Layout = {
  width: 940,
  height: 280,
  project: { x: 20, y: 30, width: 420, height: 220 },
  website: { x: 40, y: 92, width: 380, height: 44 },
  payments: { x: 40, y: 152, width: 380, height: 44 },
  chips: { signIn: { x: 122, y: 99 }, account: { x: 209, y: 99 }, refunds: { x: 130, y: 159 } },
  stands: { signIn: { x: 162, y: 214 }, account: { x: 249, y: 214 }, refunds: { x: 220, y: 214 } },
  outline: { x: 520, y: 30, width: 400, height: 220 },
  tree: {
    root: { x: 720, y: 54 },
    website: { x: 640, y: 124 },
    payments: { x: 820, y: 124 },
    signIn: { x: 590, y: 194 },
    account: { x: 690, y: 194 },
    refunds: { x: 820, y: 194 },
  },
  from: { x: 230, y: 320 },
  pools: [
    { x: 230, y: 140 },
    { x: 720, y: 140 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 420,
  project: { x: 6, y: 6, width: 348, height: 170 },
  website: { x: 16, y: 54, width: 328, height: 44 },
  payments: { x: 16, y: 110, width: 328, height: 44 },
  chips: { signIn: { x: 108, y: 61 }, account: { x: 195, y: 61 }, refunds: { x: 116, y: 117 } },
  stands: { signIn: { x: 300, y: 70 }, account: { x: 300, y: 86 }, refunds: { x: 300, y: 132 } },
  outline: { x: 16, y: 206, width: 328, height: 200 },
  tree: {
    root: { x: 180, y: 226 },
    website: { x: 130, y: 286 },
    payments: { x: 274, y: 286 },
    signIn: { x: 82, y: 350 },
    account: { x: 178, y: 350 },
    refunds: { x: 274, y: 350 },
  },
  from: { x: 400, y: 100 },
  pools: [
    { x: 180, y: 90 },
    { x: 180, y: 300 },
  ],
};

const plansOf = (layout: Layout) => [
  openPlan('root', 'README', layout.tree.root),
  openPlan('website', 'website', layout.tree.website, 'root'),
  openPlan('payments', 'payments', layout.tree.payments, 'root'),
  ...LEAVES.map(leaf => openPlan(leaf.id, leaf.name, layout.tree[leaf.id], leaf.parent)),
];

const workerRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: LEAVES.map(leaf => ({ to: layout.stands[leaf.id], tag: 'right' as const })),
  exit: layout.from,
});

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map((pool, index) => (
      <Pool key={index} cx={pool.x} cy={pool.y} r={200} colour={index === 0 ? 'cyan' : 'mint'} />
    ))}
    <Place {...layout.project} name='project' delay={100} />
    <WorkGroup {...layout.website} name='website' delay={250} />
    <WorkGroup {...layout.payments} name='payments' delay={350} />
    {LEAVES.map((leaf, index) => (
      <WorkChip key={leaf.id} {...layout.chips[leaf.id]} name={leaf.name} delay={450 + index * 100} />
    ))}
    <OwnerOutline {...layout.outline} owner='plans' label='plan folders' delay={300} />
    <PlanTree plans={plansOf(layout)} delay={600} />
    {LEAVES.map((leaf, stop) => (
      <OnArrival key={leaf.id} actor={WORKER} stop={stop}>
        <Flash {...chipBox(layout.chips[leaf.id], leaf.name)} corner={9} />
        <Flash {...capsuleBox({ ...layout.tree[leaf.id], label: leaf.name })} corner={15} />
      </OnArrival>
    ))}
    <Actor id={WORKER} route={workerRoute(layout)} restStop={ABSENT} names={WORKER_NAMES} />
  </>
);

export const PlansMirror = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

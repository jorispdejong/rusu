import { useId } from 'react';

import { Actor } from '@/figure/actor';
import { ArrivalNote, OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { APPEAR, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { StepDim } from '@/figure/step-dim';
import type { FigureStep } from '@/figure/step-rail';
import { monoWidth } from '@/figure/text-width';

const LABEL =
  'A tree of plans. The README of the whole project stands at the top. It splits into concerns, auth, orders and search, and those split into smaller concerns, down to plan files that hold the work, such as payouts.md. The fill of a plan shows its state: open, started or done, and a coral ring marks the cursor. An agent arrives cold with a request, enters at the top and reads down one README at a time, to the plan it needs. Each branch it passes by stays unread and fades. Other agents read the same tree, each down to its own work, and what no agent needs stays unread.';

const SUMMARY = 'one tree of plans; every agent reads down it to the work it needs, and nothing else';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'arrived cold, and entered at the README of the project' },
  { agent: 'a7f2', text: 'read down to orders/, the concern of its request' },
  { agent: 'a7f2', text: 'read down to refunds/, and left the rest unread' },
  { agent: 'a7f2', text: 'stopped at payouts.md, the plan that holds the work' },
  { text: 'every agent reads the same tree, down to its own work' },
];

const MAIN_STOPS = [0, 1, 2, 3, 3];

const REQUESTS = ['pay sellers every week', 'hold a flagged payout', 'pay out in euros', 'email a payout receipt'];

const CAPSULE_HEIGHT = 30;
const PLAN_NAME_SIZE = 14;
const CAPSULE_ROOM = 30;

type Walker = { id: string; route: Route; names: string[]; reads: string[] };

type Layout = {
  width: number;
  height: number;
  tree: Plan[];
  levels: Array<{ at: Point; text: string }>;
  request: { at: Point; anchor: 'end' | 'middle' };
  key: Point[];
  main: Walker;
  others: Walker[];
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

type Spot = { x: number; y: number };

const plansAt = (spots: Record<string, Spot>): Plan[] => {
  const plan = (id: string, label: string, state: Plan['state'], parent?: string, isCursor?: boolean): Plan => {
    const spot = spots[id] ?? { x: 0, y: 0 };
    return { id, label, x: spot.x, y: spot.y, state, parent, isCursor };
  };
  return [
    plan('root', 'README', 'started'),
    plan('auth', 'auth/', 'done', 'root'),
    plan('orders', 'orders/', 'started', 'root'),
    plan('search', 'search/', 'done', 'root'),
    plan('login', 'login.md', 'done', 'auth'),
    plan('cart', 'cart.md', 'done', 'orders'),
    plan('refunds', 'refunds/', 'started', 'orders'),
    plan('ranking', 'ranking.md', 'open', 'search'),
    plan('rules', 'rules.md', 'done', 'refunds'),
    plan('payouts', 'payouts.md', 'open', 'refunds', true),
  ];
};

type Group = { ids: string[]; dim: { from?: number; at?: number[] } | null };

const GROUPS: Group[] = [
  { ids: ['root', 'auth', 'login', 'search', 'ranking'], dim: { at: [2, 3, 4] } },
  { ids: ['orders', 'cart'], dim: { from: 3 } },
  { ids: ['refunds', 'rules'], dim: { from: 4 } },
  { ids: ['root', 'orders', 'refunds', 'payouts'], dim: null },
];

const MAIN_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const MAIN_READS = ['root', 'orders', 'refunds', 'payouts'];

const WIDE_SPOTS: Record<string, Spot> = {
  root: { x: 510, y: 44 },
  auth: { x: 290, y: 150 },
  orders: { x: 510, y: 150 },
  search: { x: 730, y: 150 },
  login: { x: 290, y: 256 },
  cart: { x: 440, y: 256 },
  refunds: { x: 580, y: 256 },
  ranking: { x: 730, y: 256 },
  rules: { x: 510, y: 362 },
  payouts: { x: 670, y: 362 },
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  tree: plansAt(WIDE_SPOTS),
  levels: [
    { at: { x: 36, y: 64 }, text: 'the project' },
    { at: { x: 36, y: 170 }, text: 'concerns' },
    { at: { x: 36, y: 276 }, text: 'smaller concerns' },
    { at: { x: 36, y: 382 }, text: 'the work' },
  ],
  request: { at: { x: 916, y: 428 }, anchor: 'end' },
  key: [
    { x: 36, y: 438 },
    { x: 126, y: 438 },
    { x: 232, y: 438 },
    { x: 320, y: 438 },
  ],
  main: {
    id: 'agent',
    names: MAIN_NAMES,
    reads: MAIN_READS,
    route: {
      from: { x: 370, y: -40 },
      legs: [
        { to: { x: 452, y: 59 }, via: { x: 390, y: 30 }, tag: 'left' },
        { to: { x: 447, y: 165 }, via: { x: 428, y: 110 }, tag: 'left' },
        { to: { x: 514, y: 271 }, via: { x: 470, y: 236 }, tag: 'above' },
        { to: { x: 595, y: 377 }, via: { x: 560, y: 330 }, tag: 'above' },
      ],
      exit: { x: 600, y: 520 },
      exitVia: { x: 590, y: 460 },
    },
  },
  others: [
    {
      id: 'search-agent',
      names: ['5d10', 'b871', '2f4c'],
      reads: ['root', 'search', 'ranking'],
      route: {
        from: { x: 980, y: 30 },
        legs: [
          { to: { x: 568, y: 59 }, via: { x: 780, y: 10 } },
          { to: { x: 792, y: 165 }, via: { x: 720, y: 90 } },
          { to: { x: 805, y: 271 }, via: { x: 830, y: 220 } },
        ],
        exit: { x: 990, y: 330 },
        exitVia: { x: 880, y: 330 },
      },
    },
    {
      id: 'auth-agent',
      names: ['c2d7', '51fa', '0e8c'],
      reads: ['root', 'auth', 'login'],
      route: {
        from: { x: 200, y: -40 },
        legs: [
          { to: { x: 440, y: 100 }, via: { x: 330, y: 20 }, tag: 'left' },
          { to: { x: 228, y: 165 }, via: { x: 330, y: 110 }, tag: 'left' },
          { to: { x: 228, y: 271 }, via: { x: 210, y: 220 }, tag: 'left' },
        ],
        exit: { x: -40, y: 340 },
        exitVia: { x: 140, y: 340 },
      },
    },
  ],
  pools: [
    { at: { x: 510, y: 200 }, r: 300, colour: 'mint' },
    { at: { x: 670, y: 377 }, r: 200, colour: 'cyan' },
  ],
};

const TALL_SPOTS: Record<string, Spot> = {
  root: { x: 190, y: 40 },
  auth: { x: 56, y: 140 },
  orders: { x: 190, y: 140 },
  search: { x: 300, y: 140 },
  login: { x: 66, y: 236 },
  ranking: { x: 290, y: 236 },
  cart: { x: 100, y: 330 },
  refunds: { x: 236, y: 330 },
  rules: { x: 150, y: 430 },
  payouts: { x: 292, y: 430 },
};

const TALL: Layout = {
  width: 360,
  height: 640,
  tree: plansAt(TALL_SPOTS),
  levels: [],
  request: { at: { x: 180, y: 512 }, anchor: 'middle' },
  key: [
    { x: 74, y: 580 },
    { x: 196, y: 580 },
    { x: 74, y: 614 },
    { x: 196, y: 614 },
  ],
  main: {
    id: 'agent',
    names: MAIN_NAMES,
    reads: MAIN_READS,
    route: {
      from: { x: 60, y: -40 },
      legs: [
        { to: { x: 132, y: 55 }, via: { x: 80, y: 20 }, tag: 'left' },
        { to: { x: 128, y: 155 }, via: { x: 124, y: 110 }, tag: 'above' },
        { to: { x: 170, y: 345 }, via: { x: 160, y: 250 }, tag: 'above' },
        { to: { x: 217, y: 445 }, via: { x: 175, y: 420 }, tag: 'above' },
      ],
      exit: { x: 420, y: 500 },
      exitVia: { x: 300, y: 500 },
    },
  },
  others: [
    {
      id: 'search-agent',
      names: ['5d10', 'b871', '2f4c'],
      reads: ['root', 'search', 'ranking'],
      route: {
        from: { x: 420, y: 30 },
        legs: [
          { to: { x: 248, y: 55 }, via: { x: 330, y: 20 } },
          { to: { x: 300, y: 190 }, via: { x: 250, y: 120 } },
          { to: { x: 300, y: 292 }, via: { x: 330, y: 240 } },
        ],
        exit: { x: 420, y: 330 },
        exitVia: { x: 360, y: 330 },
      },
    },
    {
      id: 'auth-agent',
      names: ['c2d7', '51fa', '0e8c'],
      reads: ['root', 'auth', 'login'],
      route: {
        from: { x: -40, y: 30 },
        legs: [
          { to: { x: 150, y: 86 }, via: { x: 60, y: 90 }, tag: 'left' },
          { to: { x: 56, y: 190 }, via: { x: 110, y: 160 }, tag: 'right' },
          { to: { x: 132, y: 251 }, via: { x: 70, y: 220 } },
        ],
        exit: { x: -40, y: 320 },
        exitVia: { x: 60, y: 300 },
      },
    },
  ],
  pools: [
    { at: { x: 180, y: 240 }, r: 260, colour: 'mint' },
    { at: { x: 280, y: 450 }, r: 170, colour: 'cyan' },
  ],
};

const capsuleWidth = (plan: Plan): number => Math.round(monoWidth(plan.label, PLAN_NAME_SIZE) + CAPSULE_ROOM);

interface ReadsProps {
  walker: Walker;
  tree: Plan[];
}

const Reads = ({ walker, tree }: ReadsProps) => (
  <>
    {walker.reads.map((id, stop) => {
      const plan = tree.find(candidate => candidate.id === id);
      if (!plan) return null;
      const width = capsuleWidth(plan);
      return (
        <OnArrival key={id} actor={walker.id} stop={stop}>
          <ReadSweep x={plan.x - width / 2} y={plan.y} width={width} height={CAPSULE_HEIGHT} />
        </OnArrival>
      );
    })}
  </>
);

const KEY_WIDTH = 30;
const KEY_HEIGHT = 16;

type KeyItem = { label: string; fill: 'open' | 'started' | 'done' | 'cursor' };

const KEY: KeyItem[] = [
  { label: 'done', fill: 'done' },
  { label: 'started', fill: 'started' },
  { label: 'open', fill: 'open' },
  { label: 'cursor', fill: 'cursor' },
];

interface KeyEntryProps {
  item: KeyItem;
  at: Point;
  delay: number;
}

const KeyEntry = ({ item, at: spot, delay }: KeyEntryProps) => {
  const fillId = useId();
  const clipId = useId();
  const top = spot.y - KEY_HEIGHT / 2 - 5;
  const isFilled = item.fill === 'done';

  return (
    <g className={APPEAR} style={at(delay)}>
      <defs>
        <linearGradient id={fillId} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='var(--color-mint)' />
          <stop offset='1' stopColor='var(--color-cyan)' />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x={spot.x} y={top} width={KEY_WIDTH} height={KEY_HEIGHT} rx={KEY_HEIGHT / 2} />
        </clipPath>
      </defs>
      {item.fill === 'cursor' && (
        <rect
          x={spot.x - 4}
          y={top - 4}
          width={KEY_WIDTH + 8}
          height={KEY_HEIGHT + 8}
          rx={KEY_HEIGHT / 2 + 4}
          fill='none'
          strokeWidth='2'
          className='stroke-coral'
        />
      )}
      <rect
        x={spot.x}
        y={top}
        width={KEY_WIDTH}
        height={KEY_HEIGHT}
        rx={KEY_HEIGHT / 2}
        strokeWidth='1.5'
        fill={isFilled ? `url(#${fillId})` : undefined}
        className={isFilled ? 'stroke-cyan' : 'fill-surface stroke-cyan'}
      />
      {item.fill === 'started' && (
        <rect
          x={spot.x}
          y={top}
          width={KEY_WIDTH / 2}
          height={KEY_HEIGHT}
          clipPath={`url(#${clipId})`}
          fill={`url(#${fillId})`}
          opacity='0.7'
        />
      )}
      <text x={spot.x + KEY_WIDTH + 9} y={spot.y} className='fill-ink/65 font-text text-[13.5px] font-medium'>
        {item.label}
      </text>
    </g>
  );
};

const subtree = (tree: Plan[], ids: string[]): Plan[] => tree.filter(plan => ids.includes(plan.id));

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    {layout.levels.map((level, order) => (
      <FigureText
        key={level.text}
        x={level.at.x}
        y={level.at.y}
        kind='caps'
        className='fill-ink/45'
        delay={200 + order * 120}
      >
        {level.text}
      </FigureText>
    ))}
    {GROUPS.map((group, order) =>
      group.dim ? (
        <StepDim key={order} {...group.dim}>
          <PlanTree plans={subtree(layout.tree, group.ids)} delay={200 + order * 60} />
        </StepDim>
      ) : (
        <PlanTree key={order} plans={subtree(layout.tree, group.ids)} delay={200} />
      ),
    )}
    {KEY.map((item, order) => (
      <KeyEntry key={item.label} item={item} at={layout.key[order] ?? layout.request.at} delay={900 + order * 90} />
    ))}
    <Reads walker={layout.main} tree={layout.tree} />
    <Part steps={[5]}>
      {layout.others.map(walker => (
        <Reads key={walker.id} walker={walker} tree={layout.tree} />
      ))}
    </Part>
    <Part steps={[1, 4]}>
      <FigureText
        x={layout.request.at.x}
        y={layout.request.at.y}
        kind='caps'
        anchor={layout.request.anchor}
        delay={1200}
      >
        the request
      </FigureText>
      <FigureText
        x={layout.request.at.x}
        y={layout.request.at.y + 26}
        kind='mono'
        anchor={layout.request.anchor}
        className='font-medium'
        delay={1200}
      >
        <ArrivalNote actor='agent' stop={0} items={REQUESTS} />
      </FigureText>
    </Part>
    <Part steps={[5]}>
      {layout.others.map(walker => (
        <Actor key={walker.id} id={walker.id} route={walker.route} names={walker.names} />
      ))}
    </Part>
    <Actor id={layout.main.id} route={layout.main.route} stepStops={MAIN_STOPS} names={layout.main.names} />
  </>
);

export const TreeOfPlans = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

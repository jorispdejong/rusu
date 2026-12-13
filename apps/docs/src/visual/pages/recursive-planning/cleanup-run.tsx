import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Toast } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FlipMark, Mark } from '@/figure/flip';
import { APPEAR, FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { monoWidth } from '@/figure/text-width';

import { type Phase, StepPhases } from './step-phases';

const LABEL =
  'A cleanup run. On the left, the plan tree. The ledger cleanup.json, on the right, marks each slice a run has settled. Later commits make orders/ and orders/refunds/ stale. An agent picks orders/, the area with the most stale slices, and works its list children first: orders/refunds/, then orders/. In each slice it runs the code pass, the reconcile, the doc pass, the structure and the verify, in that order. It closes the slice by committing, stamping coverage and marking the slice in the ledger, and only then moves on to the parent. At the end every slice holds, and the ledger remembers where the run stopped.';

const SUMMARY = 'a run cleans one area, children first; the ledger remembers where it stopped';

const STEPS: FigureStep[] = [
  { text: 'cleanup.json marks each slice a run has settled' },
  { text: 'later commits made orders/ and orders/refunds/ stale' },
  { agent: 'a7f2', text: 'picked orders/, the area with the most stale slices, children first' },
  { agent: 'a7f2', text: 'cleaned orders/refunds/, pass by pass, in order' },
  { agent: 'a7f2', text: 'closed it: committed, stamped coverage, marked the ledger' },
  { agent: 'a7f2', text: 'cleaned orders/, the parent, in the same order' },
  { agent: 'a7f2', text: 'closed orders/, so the next run starts where this one stopped' },
];

const STEP_STOPS = [ABSENT, ABSENT, 0, 1, 2, 3, 4];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const PASSES = ['code pass', 'reconcile', 'doc pass', 'structure', 'verify', 'close'];

const WORKED = PASSES.length - 1;

const SLICES = ['auth/', 'search/', 'orders/', 'orders/refunds/'];

const MARKED = [
  { stop: 2, text: 'marked orders/refunds/ cleaned' },
  { stop: 4, text: 'marked orders/ cleaned' },
];

const REFUNDS_ROW = 3;
const ORDERS_ROW = 2;

const PILL_HEIGHT = 32;
const PLAN_NAME_SIZE = 14;
const CAPSULE_ROOM = 30;
const CAPSULE_HEIGHT = 30;
const LEDGER_TOP = 82;
const CASCADE_MS = 300;

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  tree: Plan[];
  areaLabel: Point;
  toast: Point | null;
  passes: { title: Point; pills: Point[]; width: number };
  ledger: Box;
  rowGap: number;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const treeOf = (spots: Record<string, Point>): Plan[] => {
  const plan = (id: string, label: string, parent?: string): Plan => ({
    id,
    label,
    x: spots[id]?.x ?? 0,
    y: spots[id]?.y ?? 0,
    state: 'done',
    parent,
  });
  return [
    plan('root', 'README'),
    plan('auth', 'auth/', 'root'),
    plan('orders', 'orders/', 'root'),
    plan('search', 'search/', 'root'),
    plan('cart', 'cart.md', 'orders'),
    plan('refunds', 'refunds/', 'orders'),
  ];
};

const rowY = (ledger: Box, gap: number, row: number): number => ledger.y + LEDGER_TOP + row * gap;

const WIDE_LEDGER: Box = { x: 690, y: 70, width: 230, height: 250 };
const WIDE_GAP = 40;

const WIDE: Layout = {
  width: 940,
  height: 420,
  tree: treeOf({
    root: { x: 214, y: 54 },
    auth: { x: 46, y: 170 },
    orders: { x: 214, y: 170 },
    search: { x: 390, y: 170 },
    cart: { x: 152, y: 282 },
    refunds: { x: 276, y: 282 },
  }),
  areaLabel: { x: 217, y: 352 },
  toast: { x: 805, y: 362 },
  passes: {
    title: { x: 482, y: 62 },
    pills: PASSES.map((_, order) => ({ x: 482, y: 80 + order * 44 })),
    width: 160,
  },
  ledger: WIDE_LEDGER,
  rowGap: WIDE_GAP,
  route: {
    from: { x: 200, y: 470 },
    legs: [
      { to: { x: 372, y: 318 }, via: { x: 330, y: 420 }, tag: 'right' },
      { to: { x: 460, y: 226 }, via: { x: 430, y: 280 }, tag: 'left' },
      { to: { x: 668, y: rowY(WIDE_LEDGER, WIDE_GAP, REFUNDS_ROW) - 5 }, via: { x: 640, y: 390 }, tag: 'above' },
      { to: { x: 460, y: 318 }, via: { x: 560, y: 400 }, tag: 'left' },
      { to: { x: 668, y: rowY(WIDE_LEDGER, WIDE_GAP, ORDERS_ROW) - 5 }, via: { x: 650, y: 330 }, tag: 'above' },
    ],
    exit: { x: 940, y: 470 },
    exitVia: { x: 700, y: 420 },
  },
  pools: [
    { at: { x: 210, y: 220 }, r: 300, colour: 'mint' },
    { at: { x: 620, y: 200 }, r: 260, colour: 'cyan' },
  ],
};

const TALL_LEDGER: Box = { x: 22, y: 462, width: 316, height: 212 };
const TALL_GAP = 36;

const TALL: Layout = {
  width: 360,
  height: 694,
  tree: treeOf({
    root: { x: 180, y: 26 },
    auth: { x: 62, y: 112 },
    orders: { x: 180, y: 112 },
    search: { x: 296, y: 112 },
    cart: { x: 128, y: 206 },
    refunds: { x: 248, y: 206 },
  }),
  areaLabel: { x: 170, y: 276 },
  toast: null,
  passes: {
    title: { x: 22, y: 308 },
    pills: PASSES.map((_, order) => ({ x: order < 3 ? 22 : 186, y: 324 + (order % 3) * 42 })),
    width: 152,
  },
  ledger: TALL_LEDGER,
  rowGap: TALL_GAP,
  route: {
    from: { x: 420, y: 160 },
    legs: [
      { to: { x: 322, y: 290 }, via: { x: 380, y: 230 }, tag: 'below' },
      { to: { x: 300, y: 306 }, via: { x: 330, y: 290 }, tag: 'above' },
      { to: { x: 262, y: rowY(TALL_LEDGER, TALL_GAP, REFUNDS_ROW) - 5 }, via: { x: 340, y: 520 }, tag: 'above' },
      { to: { x: 250, y: 306 }, via: { x: 320, y: 420 }, tag: 'above' },
      { to: { x: 262, y: rowY(TALL_LEDGER, TALL_GAP, ORDERS_ROW) - 5 }, via: { x: 330, y: 430 }, tag: 'above' },
    ],
    exit: { x: 180, y: 800 },
    exitVia: { x: 360, y: 740 },
  },
  pools: [
    { at: { x: 180, y: 160 }, r: 240, colour: 'mint' },
    { at: { x: 180, y: 560 }, r: 240, colour: 'cyan' },
  ],
};

const capsuleWidth = (plan: Plan): number => Math.round(monoWidth(plan.label, PLAN_NAME_SIZE) + CAPSULE_ROOM);

const cornerOf = (plan: Plan, side: 'left' | 'right'): Point => ({
  x: plan.x + (side === 'right' ? 1 : -1) * (capsuleWidth(plan) / 2 - 2),
  y: plan.y + 2,
});

const AREA_PAD = 14;
const AREA_CORNER = 18;

const boundsOf = (plans: Plan[]): Box => {
  const left = Math.min(...plans.map(plan => plan.x - capsuleWidth(plan) / 2)) - AREA_PAD;
  const right = Math.max(...plans.map(plan => plan.x + capsuleWidth(plan) / 2)) + AREA_PAD;
  const top = Math.min(...plans.map(plan => plan.y)) - AREA_PAD;
  const bottom = Math.max(...plans.map(plan => plan.y + CAPSULE_HEIGHT)) + AREA_PAD;
  return { x: left, y: top, width: right - left, height: bottom - top };
};

const areaOutline = (head: Box, body: Box): string => {
  const r = AREA_CORNER;
  const headRight = head.x + head.width;
  const bodyRight = body.x + body.width;
  const bodyBottom = body.y + body.height;
  const waist = (head.y + head.height + body.y) / 2;
  return [
    `M ${head.x + r} ${head.y}`,
    `H ${headRight - r}`,
    `Q ${headRight} ${head.y} ${headRight} ${head.y + r}`,
    `V ${waist - r}`,
    `Q ${headRight} ${waist} ${headRight + r} ${waist}`,
    `H ${bodyRight - r}`,
    `Q ${bodyRight} ${waist} ${bodyRight} ${waist + r}`,
    `V ${bodyBottom - r}`,
    `Q ${bodyRight} ${bodyBottom} ${bodyRight - r} ${bodyBottom}`,
    `H ${body.x + r}`,
    `Q ${body.x} ${bodyBottom} ${body.x} ${bodyBottom - r}`,
    `V ${waist + r}`,
    `Q ${body.x} ${waist} ${body.x + r} ${waist}`,
    `H ${head.x - r}`,
    `Q ${head.x} ${waist} ${head.x} ${waist - r}`,
    `V ${head.y + r}`,
    `Q ${head.x} ${head.y} ${head.x + r} ${head.y}`,
    'Z',
  ].join(' ');
};

const staleUntil = (from: number, at: Point): Phase[] => [
  { from: 1, still: <Mark {...at} kind='holds' /> },
  { from: 2, still: <Mark {...at} kind='stale' />, acted: <FlipMark {...at} from='holds' to='stale' /> },
  { from, still: <Mark {...at} kind='holds' />, acted: <FlipMark {...at} from='stale' to='holds' delay={500} /> },
];

const CLEANED_AT: Record<string, number> = { orders: 7, refunds: 5 };

interface TreeMarksProps {
  tree: Plan[];
}

const TreeMarks = ({ tree }: TreeMarksProps) => (
  <>
    {tree
      .filter(plan => plan.id !== 'root' && plan.id !== 'cart')
      .map(plan => {
        const corner = cornerOf(plan, 'right');
        const cleanedAt = CLEANED_AT[plan.id];
        return (
          <Part key={plan.id} steps={[1]}>
            <g className={FADE} style={at(900)}>
              <StepPhases
                phases={
                  cleanedAt ? staleUntil(cleanedAt, corner) : [{ from: 1, still: <Mark {...corner} kind='holds' /> }]
                }
              />
            </g>
          </Part>
        );
      })}
  </>
);

interface BadgeProps {
  at: Point;
  number: number;
  delay: number;
}

const Badge = ({ at: spot, number, delay }: BadgeProps) => (
  <g className={APPEAR} style={at(delay)}>
    <circle
      cx={spot.x}
      cy={spot.y}
      r='11'
      strokeWidth='2'
      className='fill-surface stroke-coral [filter:drop-shadow(0_3px_6px_color-mix(in_oklab,var(--color-night)_14%,transparent))]'
    />
    <text x={spot.x} y={spot.y + 5} textAnchor='middle' className='fill-coral font-text text-[13.5px] font-bold'>
      {number}
    </text>
  </g>
);

interface PickedAreaProps {
  layout: Layout;
}

const PickedArea = ({ layout }: PickedAreaProps) => {
  const refunds = layout.tree.find(plan => plan.id === 'refunds');
  const orders = layout.tree.find(plan => plan.id === 'orders');
  const children = layout.tree.filter(plan => plan.parent === 'orders');

  return (
    <Part steps={[3]}>
      <path
        d={areaOutline(boundsOf(orders ? [orders] : []), boundsOf(children))}
        strokeWidth='2'
        strokeDasharray='7 6'
        className={`fill-coral/[0.04] stroke-coral/70 ${FADE}`}
        style={at(300)}
      />
      <FigureText
        x={layout.areaLabel.x}
        y={layout.areaLabel.y}
        kind='caps'
        anchor='middle'
        className='fill-coral'
        delay={500}
      >
        the area, children first
      </FigureText>
      {refunds && <Badge at={cornerOf(refunds, 'left')} number={1} delay={700} />}
      {orders && <Badge at={cornerOf(orders, 'left')} number={2} delay={900} />}
    </Part>
  );
};

interface PillProps {
  at: Point;
  width: number;
  number: number;
  text: string;
  delay: number;
}

const Pill = ({ at: spot, width, number, text, delay }: PillProps) => (
  <g className={APPEAR} style={at(delay)}>
    <rect
      x={spot.x}
      y={spot.y}
      width={width}
      height={PILL_HEIGHT}
      rx={PILL_HEIGHT / 2}
      className='fill-surface stroke-blue/25 [filter:drop-shadow(0_4px_8px_color-mix(in_oklab,var(--color-night)_10%,transparent))]'
    />
    <circle cx={spot.x + 17} cy={spot.y + PILL_HEIGHT / 2} r='10' className='fill-blue/12' />
    <text x={spot.x + 17} y={spot.y + 21} textAnchor='middle' className='fill-blue font-text text-[13.5px] font-bold'>
      {number}
    </text>
    <text x={spot.x + 36} y={spot.y + 21} className='fill-ink font-text text-[14.5px] font-semibold'>
      {text}
    </text>
  </g>
);

interface CascadeProps {
  pills: Point[];
  width: number;
}

const Cascade = ({ pills, width }: CascadeProps) => (
  <g aria-hidden='true'>
    {pills.map((pill, order) => (
      <rect
        key={order}
        x={pill.x - 3}
        y={pill.y - 3}
        width={width + 6}
        height={PILL_HEIGHT + 6}
        rx={(PILL_HEIGHT + 6) / 2}
        strokeWidth='2'
        className='fill-cyan/20 stroke-cyan'
        style={{ animation: `figure-flash 1000ms ease-out ${order * CASCADE_MS}ms both` }}
      />
    ))}
  </g>
);

interface PassesProps {
  layout: Layout;
}

const Passes = ({ layout }: PassesProps) => {
  const { passes } = layout;
  const worked = passes.pills.slice(0, WORKED);
  const close = passes.pills[WORKED];

  return (
    <>
      <Part steps={[4]}>
        <FigureText x={passes.title.x} y={passes.title.y} kind='caps' className='fill-blue' delay={200}>
          each slice, in order
        </FigureText>
        {PASSES.map((pass, order) => (
          <Pill
            key={pass}
            at={passes.pills[order] ?? passes.title}
            width={passes.width}
            number={order + 1}
            text={pass}
            delay={300 + order * 90}
          />
        ))}
      </Part>
      {[1, 3].map(stop => (
        <OnArrival key={stop} actor='agent' stop={stop}>
          <Cascade pills={worked} width={passes.width} />
        </OnArrival>
      ))}
      {close &&
        [2, 4].map(stop => (
          <OnArrival key={stop} actor='agent' stop={stop}>
            <Cascade pills={[close]} width={passes.width} />
          </OnArrival>
        ))}
    </>
  );
};

interface LedgerProps {
  layout: Layout;
}

const Ledger = ({ layout }: LedgerProps) => {
  const { ledger, rowGap } = layout;
  const markX = ledger.x + ledger.width - 30;

  return (
    <Sheet {...ledger} name='cleanup.json' owner='project' delay={200} steps={[1]}>
      {SLICES.map((slice, row) => {
        const y = rowY(ledger, rowGap, row);
        const mark = { x: markX, y: y - 5 };
        const cleanedAt = row === REFUNDS_ROW ? 5 : row === ORDERS_ROW ? 7 : undefined;
        return (
          <g key={slice} className={APPEAR} style={at(400 + row * 90)}>
            <text x={ledger.x + 26} y={y} className='fill-ink font-code text-[14px] font-medium'>
              {slice}
            </text>
            <StepPhases
              phases={cleanedAt ? staleUntil(cleanedAt, mark) : [{ from: 1, still: <Mark {...mark} kind='holds' /> }]}
            />
          </g>
        );
      })}
      {[
        { stop: 2, row: REFUNDS_ROW },
        { stop: 4, row: ORDERS_ROW },
      ].map(({ stop, row }) => (
        <OnArrival key={stop} actor='agent' stop={stop}>
          <Flash x={ledger.x + 12} y={rowY(ledger, rowGap, row) - 24} width={ledger.width - 24} height={34} />
        </OnArrival>
      ))}
    </Sheet>
  );
};

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    <PlanTree plans={layout.tree} delay={200} steps={[1]} />
    <TreeMarks tree={layout.tree} />
    <PickedArea layout={layout} />
    <Passes layout={layout} />
    <Ledger layout={layout} />
    {layout.toast &&
      MARKED.map(({ stop, text }) => (
        <OnArrival key={stop} actor='agent' stop={stop}>
          <Toast x={layout.toast?.x ?? 0} y={layout.toast?.y ?? 0} anchor='middle'>
            {text}
          </Toast>
        </OnArrival>
      ))}
    <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
  </>
);

export const CleanupRun = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

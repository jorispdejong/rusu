import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Ping, PopCheck } from '@/figure/effects';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Mark } from '@/figure/flip';
import { Commit, type CommitKind, type LabelSide, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import { type Plan, type PlanState, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import { sheetHeight } from '@/figure/sheet-layout';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, markOf, standBy } from '@/visual/pages/how-rusu-works/parts';
import {
  CodeGroup,
  type Columns,
  type Frame,
  FrameGround,
  Link,
  TreeEdges,
  type TreeRow,
  capsuleOfRow,
  chipOfRow,
  groupOfRows,
} from '@/visual/pages/how-rusu-works/what-a-project-holds/plan-folders/project-picture';
import { ScopeRing, grow } from '@/visual/pages/how-rusu-works/what-a-project-holds/plan-folders/scene';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

export type PlanId = 'root' | 'website' | 'signIn' | 'account' | 'payments' | 'refunds' | 'ledger' | 'store' | 'view';

export type CodeId = 'signIn' | 'account' | 'refunds' | 'ledger' | 'store' | 'view';

export type Bead = 'lastCommit' | 'lastStamp' | 'changed' | 'fixCommit' | 'fixStamp' | 'commit' | 'stamp';

const PLAN_ORDER: PlanId[] = ['root', 'website', 'signIn', 'account', 'payments', 'refunds', 'ledger', 'store', 'view'];

const LABELS: Record<PlanId, string> = {
  root: 'README.md',
  website: 'website/',
  signIn: 'sign-in.md',
  account: 'account.md',
  payments: 'payments/',
  refunds: 'refunds.md',
  ledger: 'ledger.md',
  store: 'store.md',
  view: 'view.md',
};

export const LEDGER_FOLDER = 'ledger/';

const CODE_NAMES: Record<CodeId, string> = {
  signIn: 'sign-in',
  account: 'account',
  refunds: 'refunds',
  ledger: 'ledger',
  store: 'store',
  view: 'view',
};

const LEVELS: Record<PlanId, number> = {
  root: 0,
  website: 1,
  signIn: 2,
  account: 2,
  payments: 1,
  refunds: 2,
  ledger: 2,
  store: 3,
  view: 3,
};

const PARENTS: Partial<Record<PlanId, PlanId>> = {
  website: 'root',
  signIn: 'website',
  account: 'website',
  payments: 'root',
  refunds: 'payments',
  ledger: 'payments',
  store: 'ledger',
  view: 'ledger',
};

const GROUP_GAP = 10;
const FIRST_OF_PAYMENTS = 4;

export const INNER = 24;

export const REQUEST = 'a history of refunds';

export const LEDGER_LINES = [
  { text: 'What & why', kind: 'name' as const },
  { text: 'a history of refunds', kind: 'note' as const },
  { text: 'Approach', kind: 'name' as const },
];

export const DRIFT_LINES = [
  { text: 'sign-in.md', kind: 'mono' as const },
  { text: 'code changed after its stamp', kind: 'note' as const },
];

export type Layout = Frame & {
  rows: Record<PlanId, TreeRow>;
  groups: { website: Box; payments: Box; grown: Box; ledger: Box };
  request: Point;
  cards: { x: number; y: number; width: number };
  folderFiles: { readme: Point; memory: Point; width: number; caption: Point };
  ledgerCard: Point;
  reason: Point;
  history: Box;
  rail: { from: number; to: number; y: number };
  earlier: number[];
  beads: Record<Bead, number>;
  cardStand: (box: Box) => Point;
  commitSide: LabelSide;
  from: Point;
  exit: Point;
};

type LayoutSpec = Omit<Layout, 'rows' | 'groups' | 'codeNameY' | 'ledgerCard'> & {
  top: number;
  row: number;
  ledgerCardAt: (rows: Record<PlanId, TreeRow>, height: number) => Point;
};

const rowsAt = (top: number, row: number): Record<PlanId, TreeRow> =>
  Object.fromEntries(
    PLAN_ORDER.map((id, order) => [
      id,
      {
        id,
        label: LABELS[id],
        level: LEVELS[id],
        y: top + order * row + (order >= FIRST_OF_PAYMENTS ? GROUP_GAP : 0),
        parent: PARENTS[id],
      },
    ]),
  ) as Record<PlanId, TreeRow>;

export const ledgerCardHeight = (width: number): number =>
  sheetHeight({ x: 0, y: 0, width }, [...LEDGER_LINES, { text: 'TBD', kind: 'mono' }]);

const layoutOf = ({ top, row, ledgerCardAt, ...spec }: LayoutSpec): Layout => {
  const rows = rowsAt(top, row);
  const right = spec.work.x + spec.work.width - 12;
  return {
    ...spec,
    rows,
    codeNameY: rows.root.y,
    groups: {
      website: groupOfRows(spec.columns, rows.website, rows.account, right),
      payments: groupOfRows(spec.columns, rows.payments, rows.refunds, right),
      grown: groupOfRows(spec.columns, rows.payments, rows.view, right),
      ledger: groupOfRows(spec.columns, rows.ledger, rows.view, right - 8, INNER),
    },
    ledgerCard: ledgerCardAt(rows, ledgerCardHeight(spec.cards.width)),
  };
};

const WIDE_COLUMNS: Columns = { treeX: 300, indent: 18, chipX: 590 };

export const WIDE = layoutOf({
  width: 940,
  height: 620,
  project: { x: 16, y: 16, width: 908, height: 494 },
  outline: { x: 36, y: 86, width: 484, height: 404 },
  work: { x: 552, y: 104, width: 352, height: 382 },
  columns: WIDE_COLUMNS,
  top: 112,
  row: 40,
  request: { x: 904 - fileWidth(REQUEST), y: 28 },
  cards: { x: 56, y: 112, width: 214 },
  folderFiles: { readme: { x: 56, y: 270 }, memory: { x: 56, y: 322 }, width: 214, caption: { x: 60, y: 258 } },
  ledgerCardAt: (rows, height) => ({ x: 56, y: rows.view.y + 30 - height }),
  reason: { x: 163, y: 262 },
  history: { x: 16, y: 526, width: 908, height: 84 },
  rail: { from: 50, to: 890, y: 568 },
  earlier: [110, 190],
  beads: { lastCommit: 270, lastStamp: 350, changed: 450, fixCommit: 530, fixStamp: 610, commit: 720, stamp: 810 },
  cardStand: box => ({ x: box.x + box.width + 14, y: box.y + 22 }),
  commitSide: 'below',
  from: { x: 980, y: 60 },
  exit: { x: 980, y: 580 },
  pools: [
    { at: { x: 290, y: 290 }, r: 280, colour: 'mint' },
    { at: { x: 720, y: 290 }, r: 260, colour: 'cyan' },
  ],
});

export const TALL = layoutOf({
  width: 360,
  height: 730,
  project: { x: 4, y: 4, width: 352, height: 640 },
  outline: { x: 10, y: 244, width: 182, height: 386 },
  work: { x: 200, y: 262, width: 148, height: 366 },
  columns: { treeX: 20, indent: 16, chipX: 228 },
  top: 270,
  row: 38,
  request: { x: 344 - fileWidth(REQUEST), y: 16 },
  cards: { x: 16, y: 72, width: 328 },
  folderFiles: { readme: { x: 16, y: 96 }, memory: { x: 184, y: 96 }, width: 160, caption: { x: 20, y: 84 } },
  ledgerCardAt: () => ({ x: 16, y: 72 }),
  reason: { x: 180, y: 220 },
  history: { x: 4, y: 654, width: 352, height: 70 },
  rail: { from: 18, to: 342, y: 690 },
  earlier: [],
  beads: { lastCommit: 26, lastStamp: 80, changed: 132, fixCommit: 180, fixStamp: 232, commit: 282, stamp: 328 },
  cardStand: box => ({ x: box.x + box.width - 26, y: box.y + box.height + 12 }),
  commitSide: 'above',
  from: { x: 400, y: 120 },
  exit: { x: 400, y: 700 },
  pools: [
    { at: { x: 180, y: 160 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 480 }, r: 230, colour: 'cyan' },
  ],
});

export const BASE_STEP = 1;

export const STORY = 'session';

export const FIRST_TREE: Marked[] = [
  { id: 'root', state: 'started' },
  { id: 'website', state: 'started' },
  { id: 'signIn', state: 'done' },
  { id: 'account', state: 'started', isCursor: true },
  { id: 'payments', state: 'done' },
  { id: 'refunds', state: 'done' },
];

export const FIRST_EDGES: PlanId[] = ['website', 'signIn', 'account', 'payments', 'refunds'];

export const FIRST_CODE: CodeId[] = ['signIn', 'account', 'refunds'];

export const driftBox = (layout: Layout): Box => ({
  ...layout.cards,
  height: sheetHeight(layout.cards, DRIFT_LINES),
});

export const ledgerBox = (layout: Layout): Box => ({
  ...layout.ledgerCard,
  width: layout.cards.width,
  height: ledgerCardHeight(layout.cards.width),
});

export const rowOf = (layout: Layout, id: PlanId, label?: string): TreeRow => {
  const row = layout.rows[id];
  return label ? { ...row, label } : row;
};

export const capsuleOf = (layout: Layout, id: PlanId, label?: string): Box =>
  capsuleOfRow(layout.columns, rowOf(layout, id, label));

const CODE_INSET: Record<CodeId, number> = {
  signIn: 0,
  account: 0,
  refunds: 0,
  ledger: 0,
  store: INNER,
  view: INNER,
};

export const chipOf = (layout: Layout, id: CodeId): Box =>
  chipOfRow(layout.columns, layout.rows[id], CODE_NAMES[id], CODE_INSET[id]);

export type Marked = { id: PlanId; state: PlanState; label?: string; isCursor?: boolean };

export const planOf = (layout: Layout, { id, state, label, isCursor = false }: Marked): Plan => {
  const box = capsuleOf(layout, id, label);
  return { id, label: label ?? LABELS[id], x: box.x + box.width / 2, y: box.y, state, isCursor };
};

interface PlansProps {
  layout: Layout;
  plans: Marked[];
  delay?: number;
  steps?: number[];
  until?: number;
}

export const Plans = ({ layout, plans, delay = 0, steps, until }: PlansProps) => (
  <Part steps={steps} until={until}>
    <PlanTree plans={plans.map(plan => planOf(layout, plan))} delay={delay} />
  </Part>
);

interface EdgesProps {
  layout: Layout;
  ids: PlanId[];
  delay?: number;
}

export const Edges = ({ layout, ids, delay = 0 }: EdgesProps) => (
  <TreeEdges
    rows={ids.map(id => layout.rows[id])}
    all={PLAN_ORDER.map(id => layout.rows[id])}
    columns={layout.columns}
    delay={delay}
  />
);

interface LinksProps {
  layout: Layout;
  ids: CodeId[];
  delay?: number;
}

export const Links = ({ layout, ids, delay = 0 }: LinksProps) => (
  <>
    {ids.map((id, index) => (
      <Link
        key={id}
        columns={layout.columns}
        row={layout.rows[id]}
        inset={CODE_INSET[id]}
        delay={delay + index * 150}
      />
    ))}
  </>
);

interface ChipsProps {
  layout: Layout;
  ids: CodeId[];
  delay?: number;
}

export const Chips = ({ layout, ids, delay = 0 }: ChipsProps) => (
  <>
    {ids.map((id, index) => {
      const box = chipOf(layout, id);
      return <WorkChip key={id} x={box.x} y={box.y} name={CODE_NAMES[id]} delay={delay + index * 100} />;
    })}
  </>
);

interface CodeGroupsProps {
  layout: Layout;
  isGrown?: boolean;
}

export const CodeGroups = ({ layout, isGrown = false }: CodeGroupsProps) => (
  <>
    <CodeGroup box={layout.groups.website} name='website' nameY={layout.rows.website.y} delay={200} />
    <PaymentsGroup layout={layout} isGrown={isGrown} />
  </>
);

export const PaymentsGroup = ({ layout, isGrown = false }: CodeGroupsProps) => (
  <CodeGroup
    box={isGrown ? layout.groups.grown : layout.groups.payments}
    name='payments'
    nameY={layout.rows.payments.y}
    delay={300}
  />
);

export const LedgerGroup = ({ layout, delay = 0 }: { layout: Layout; delay?: number }) => (
  <CodeGroup box={layout.groups.ledger} name='ledger' nameY={layout.rows.ledger.y} delay={delay} />
);

interface GroundProps {
  layout: Layout;
  beads: { at: Bead; kind?: CommitKind }[];
}

export const Ground = ({ layout, beads }: GroundProps) => (
  <>
    <FrameGround frame={layout} steps={[BASE_STEP]} />
    <OwnerOutline {...layout.history} owner='project' label='history' delay={150} steps={[BASE_STEP]} />
    <Rail d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`} comets={1} delay={300} steps={[BASE_STEP]} />
    {layout.earlier.map((x, index) => (
      <Commit key={x} x={x} y={layout.rail.y} delay={400 + index * 90} steps={[BASE_STEP]} />
    ))}
    {beads.map(({ at, kind }, index) => (
      <Commit
        key={at}
        x={layout.beads[at]}
        y={layout.rail.y}
        kind={kind ?? (at.endsWith('tamp') ? 'stamp' : 'work')}
        delay={600 + index * 90}
        steps={[BASE_STEP]}
      />
    ))}
  </>
);

export const beadAt = (layout: Layout, at: Bead): Point => ({ x: layout.beads[at], y: layout.rail.y });

export const Request = ({ layout, steps }: { layout: Layout; steps?: number[] }) => (
  <FileCard {...layout.request} name={REQUEST} owner='outside' delay={200} steps={steps} />
);

export const planLeg = (layout: Layout, id: PlanId, label?: string): Leg => ({
  to: standBy(capsuleOf(layout, id, label)),
  tag: 'right',
});

export const codeLeg = (layout: Layout, id: CodeId, tag: Leg['tag'] = 'above'): Leg => ({
  to: standBy(chipOf(layout, id)),
  tag,
});

export const cardLeg = (layout: Layout, box: Box): Leg => ({ to: layout.cardStand(box), tag: 'above' });

export const beadLeg = (layout: Layout, at: Bead): Leg => ({
  to: { x: layout.beads[at] - 26, y: layout.rail.y - 28 },
  tag: 'above',
});

export const pingOn = (box: Box) => <Ping x={box.x + box.width / 2} y={box.y + box.height / 2} r={box.width / 2 + 6} />;

export const checkOn = (box: Box) => <PopCheck x={box.x + box.width - 4} y={box.y + 2} />;

const STALE_GAP = 4;

export const StaleRing = ({ box }: { box: Box }) => (
  <>
    <rect
      x={box.x - STALE_GAP}
      y={box.y - STALE_GAP}
      width={box.width + STALE_GAP * 2}
      height={box.height + STALE_GAP * 2}
      rx={box.height / 2 + STALE_GAP}
      fill='none'
      strokeWidth='1.6'
      strokeDasharray='4 5'
      className='stroke-coral'
    />
    <Mark {...markOf(box)} kind='stale' />
  </>
);

export const PlaceRing = ({ box }: { box: Box }) => <ScopeRing box={grow(box, 5)} corner={box.height / 2 + 5} />;

export const flashOn = (box: Box) => <Flash {...box} corner={10} />;

const NEXT = 'next';
const NEXT_NAMES = ['3c9e', 'e41b', '9b05', '5d10'];

interface NextAgentsProps {
  layout: Layout;
  stepCount: number;
  path: PlanId[];
  code?: CodeId;
  labels?: Partial<Record<PlanId, string>>;
}

export const NextAgents = ({ layout, stepCount, path, code, labels = {} }: NextAgentsProps) => {
  const route: Route = {
    from: layout.from,
    legs: [...path.map(id => planLeg(layout, id, labels[id])), ...(code ? [codeLeg(layout, code)] : [])],
    exit: layout.exit,
  };
  return (
    <>
      {path.map((id, stop) => (
        <OnArrival key={id} actor={NEXT} stop={stop}>
          {pingOn(capsuleOf(layout, id, labels[id]))}
        </OnArrival>
      ))}
      {code && (
        <OnArrival actor={NEXT} stop={path.length}>
          {flashOn(chipOf(layout, code))}
        </OnArrival>
      )}
      <Actor id={NEXT} route={route} stepStops={Array.from({ length: stepCount }, () => ABSENT)} names={NEXT_NAMES} />
    </>
  );
};

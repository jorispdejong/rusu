import type { Point } from '@/figure/point';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { sheetHeight } from '@/figure/sheet-layout';
import type { ExampleGroup, ExampleLeaf, ExamplePlanId } from '@/visual/pages/how-rusu-works/example';
import { type Box, chipBox } from '@/visual/pages/how-rusu-works/parts';

import {
  Chip,
  CodeGroup,
  type Columns,
  type Frame,
  type TreeRow,
  capsuleOfRow,
  groupOfRows,
  rowCentre,
} from './project-picture';
import { ScopeRing, elbowPath, grow } from './scene';

const ROW_OFFSETS: Record<ExamplePlanId, number> = {
  root: 0,
  website: 44,
  signIn: 86,
  account: 128,
  payments: 180,
  refunds: 222,
};

const LEVELS: Record<ExamplePlanId, number> = { root: 0, website: 1, payments: 1, signIn: 2, account: 2, refunds: 2 };

const PARENTS: Partial<Record<ExamplePlanId, ExamplePlanId>> = {
  website: 'root',
  payments: 'root',
  signIn: 'website',
  account: 'website',
  refunds: 'payments',
};

export const FILE_NAMES: Record<ExamplePlanId, string> = {
  root: 'README.md',
  website: 'website/',
  payments: 'payments/',
  signIn: 'sign-in.md',
  account: 'account.md',
  refunds: 'refunds.md',
};

export const CODE_NAMES: Record<ExampleGroup | ExampleLeaf, string> = {
  website: 'website',
  payments: 'payments',
  signIn: 'sign-in',
  account: 'account',
  refunds: 'refunds',
};

export const PLAN_ORDER: ExamplePlanId[] = ['root', 'website', 'signIn', 'account', 'payments', 'refunds'];

export const LEAVES: ExampleLeaf[] = ['signIn', 'account', 'refunds'];

export const GROUPS: ExampleGroup[] = ['website', 'payments'];

export const FRAME_LINES: SheetLine[] = [
  { text: 'What & why', kind: 'name' },
  { text: 'users sign in by email', kind: 'note' },
  { text: 'Approach', kind: 'name' },
  { text: 'one form, then links', kind: 'note' },
  { text: 'Where it stands', kind: 'name' },
  { text: 'form done, links next', kind: 'note' },
];

export type ExampleLayout = Frame & {
  rows: Record<ExamplePlanId, TreeRow>;
  groups: Record<ExampleGroup, Box>;
  card: Box;
  cardLink: Point[];
};

const rowsAt = (top: number): Record<ExamplePlanId, TreeRow> => {
  const rowOf = (id: ExamplePlanId): TreeRow => ({
    id,
    label: FILE_NAMES[id],
    level: LEVELS[id],
    y: top + ROW_OFFSETS[id],
    parent: PARENTS[id],
  });
  return {
    root: rowOf('root'),
    website: rowOf('website'),
    payments: rowOf('payments'),
    signIn: rowOf('signIn'),
    account: rowOf('account'),
    refunds: rowOf('refunds'),
  };
};

type LayoutSpec = Omit<Frame, 'columns'> & {
  columns: Columns;
  top: number;
  cardAt: Point;
  cardWidth: number;
  cardLinkOf: (card: Box, signIn: Box, rows: Record<ExamplePlanId, TreeRow>) => Point[];
};

const layoutOf = (spec: LayoutSpec): ExampleLayout => {
  const rows = rowsAt(spec.top);
  const right = spec.work.x + spec.work.width - 12;
  const card = {
    ...spec.cardAt,
    width: spec.cardWidth,
    height: sheetHeight({ ...spec.cardAt, width: spec.cardWidth }, FRAME_LINES),
  };
  return {
    ...spec,
    rows,
    groups: {
      website: groupOfRows(spec.columns, rows.website, rows.account, right),
      payments: groupOfRows(spec.columns, rows.payments, rows.refunds, right),
    },
    card,
    cardLink: spec.cardLinkOf(card, capsuleOfRow(spec.columns, rows.signIn), rows),
  };
};

export const WIDE = layoutOf({
  width: 940,
  height: 412,
  project: { x: 16, y: 16, width: 908, height: 384 },
  outline: { x: 36, y: 78, width: 484, height: 306 },
  work: { x: 552, y: 96, width: 352, height: 280 },
  columns: { treeX: 290, indent: 18, chipX: 590 },
  top: 104,
  cardAt: { x: 52, y: 104 },
  cardWidth: 212,
  cardLinkOf: (card, signIn, rows) => [
    { x: card.x + card.width, y: rowCentre(rows.signIn) },
    { x: signIn.x, y: rowCentre(rows.signIn) },
  ],
  pools: [
    { at: { x: 300, y: 220 }, r: 260, colour: 'mint' },
    { at: { x: 720, y: 220 }, r: 240, colour: 'cyan' },
  ],
});

export const TALL = layoutOf({
  width: 360,
  height: 624,
  project: { x: 4, y: 4, width: 352, height: 614 },
  outline: { x: 10, y: 292, width: 182, height: 306 },
  work: { x: 200, y: 310, width: 148, height: 280 },
  columns: { treeX: 20, indent: 16, chipX: 228 },
  top: 318,
  cardAt: { x: 16, y: 52 },
  cardWidth: 328,
  cardLinkOf: () => [],
  pools: [
    { at: { x: 180, y: 160 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 440 }, r: 220, colour: 'cyan' },
  ],
});

export const capsuleOf = (layout: ExampleLayout, id: ExamplePlanId): Box =>
  capsuleOfRow(layout.columns, layout.rows[id]);

export const chipOf = (layout: ExampleLayout, leaf: ExampleLeaf): Box =>
  chipBox({ x: layout.columns.chipX, y: layout.rows[leaf].y }, CODE_NAMES[leaf]);

export const partOf = (layout: ExampleLayout, id: ExamplePlanId): Box => {
  if (id === 'root') return layout.work;
  if (id === 'website' || id === 'payments') return layout.groups[id];
  return chipOf(layout, id);
};

const CORNERS: Record<'root' | 'group' | 'leaf', number> = { root: 18, group: 12, leaf: 9 };

export const partCorner = (id: ExamplePlanId): number => {
  if (id === 'root') return CORNERS.root;
  if (id === 'website' || id === 'payments') return CORNERS.group;
  return CORNERS.leaf;
};

const CAPSULE_CORNER = 15;
const RING_ROOM = 5;

interface PairRingProps {
  layout: ExampleLayout;
  plan?: ExamplePlanId;
  part: Box;
  corner: number;
}

export const PairRing = ({ layout, plan, part, corner }: PairRingProps) => (
  <g>
    {plan && <ScopeRing box={grow(capsuleOf(layout, plan), RING_ROOM)} corner={CAPSULE_CORNER + RING_ROOM} />}
    <ScopeRing box={grow(part, 4)} corner={corner + 4} />
  </g>
);

interface LayoutProps {
  layout: ExampleLayout;
}

export const ExampleCode = ({ layout }: LayoutProps) => (
  <>
    {GROUPS.map((group, index) => (
      <CodeGroup
        key={group}
        box={layout.groups[group]}
        name={CODE_NAMES[group]}
        nameY={layout.rows[group].y}
        delay={200 + index * 100}
      />
    ))}
    {LEAVES.map((leaf, index) => (
      <Chip
        key={leaf}
        columns={layout.columns}
        row={layout.rows[leaf]}
        name={CODE_NAMES[leaf]}
        delay={400 + index * 100}
      />
    ))}
  </>
);

export const OpenPlan = ({ layout }: LayoutProps) => (
  <>
    {layout.cardLink.length > 0 && (
      <path
        d={elbowPath(layout.cardLink, 8)}
        fill='none'
        strokeWidth='1.5'
        strokeDasharray='3 5'
        strokeLinecap='round'
        className='stroke-ink/35'
      />
    )}
    <Sheet {...layout.card} owner='project' name='sign-in.md' note='plan' lines={FRAME_LINES} delay={150} />
  </>
);

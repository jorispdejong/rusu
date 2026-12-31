import type { Box } from '@/figure/look/point';

import {
  EXAMPLE_GROUPS,
  EXAMPLE_LEAVES,
  type ExampleGroup,
  type ExampleLeaf,
  type ExamplePlanId,
  exampleLabel,
  exampleParent,
} from './example';
import { chipBox } from './parts';
import { Chip, CodeGroup, type Frame, type TreeRow, capsuleOfRow, groupOfRows } from './project-picture';
import { PairRings } from './scope-ring';
import { WORK_CORNER } from './work-box';
import { CHIP_CORNER, GROUP_CORNER } from './work-group';

const ROW_OFFSETS: Record<ExamplePlanId, number> = {
  root: 0,
  website: 44,
  signIn: 86,
  account: 128,
  payments: 180,
  refunds: 222,
};

const LEVELS: Record<ExamplePlanId, number> = { root: 0, website: 1, payments: 1, signIn: 2, account: 2, refunds: 2 };

const FILE_NAMES: Record<ExamplePlanId, string> = {
  root: 'README.md',
  website: 'website/',
  payments: 'payments/',
  signIn: 'sign-in.md',
  account: 'account.md',
  refunds: 'refunds.md',
};

export const PLAN_ORDER: ExamplePlanId[] = ['root', 'website', 'signIn', 'account', 'payments', 'refunds'];

export const LEAVES: ExampleLeaf[] = EXAMPLE_LEAVES.map(leaf => leaf.id);

export type ExampleLayout = Frame & {
  rows: Record<ExamplePlanId, TreeRow>;
  groups: Record<ExampleGroup, Box>;
};

export const exampleRow = (id: ExamplePlanId, y: number): TreeRow => ({
  id,
  label: FILE_NAMES[id],
  level: LEVELS[id],
  y,
  parent: exampleParent(id),
});

const rowsAt = (top: number): Record<ExamplePlanId, TreeRow> => {
  const rowOf = (id: ExamplePlanId): TreeRow => exampleRow(id, top + ROW_OFFSETS[id]);
  return {
    root: rowOf('root'),
    website: rowOf('website'),
    payments: rowOf('payments'),
    signIn: rowOf('signIn'),
    account: rowOf('account'),
    refunds: rowOf('refunds'),
  };
};

type LayoutSpec = Omit<Frame, 'codeNameY'> & { top: number };

export const layoutOf = (spec: LayoutSpec): ExampleLayout => {
  const rows = rowsAt(spec.top);
  const right = spec.work.x + spec.work.width - 12;
  return {
    ...spec,
    rows,
    codeNameY: rows.root.y,
    groups: {
      website: groupOfRows(spec.columns, rows.website, rows.account, right),
      payments: groupOfRows(spec.columns, rows.payments, rows.refunds, right),
    },
  };
};

export const capsuleOf = (layout: ExampleLayout, id: ExamplePlanId): Box =>
  capsuleOfRow(layout.columns, layout.rows[id]);

export const chipOf = (layout: ExampleLayout, leaf: ExampleLeaf): Box =>
  chipBox({ x: layout.columns.chipX, y: layout.rows[leaf].y }, exampleLabel(leaf));

export const partOf = (layout: ExampleLayout, id: ExamplePlanId): Box => {
  if (id === 'root') return layout.work;
  if (id === 'website' || id === 'payments') return layout.groups[id];
  return chipOf(layout, id);
};

const CORNERS: Record<'root' | 'group' | 'leaf', number> = {
  root: WORK_CORNER,
  group: GROUP_CORNER,
  leaf: CHIP_CORNER,
};

export const partCorner = (id: ExamplePlanId): number => {
  if (id === 'root') return CORNERS.root;
  if (id === 'website' || id === 'payments') return CORNERS.group;
  return CORNERS.leaf;
};

interface PairRingProps {
  layout: ExampleLayout;
  plan?: ExamplePlanId;
  part: Box;
  corner: number;
}

export const PairRing = ({ layout, plan, part, corner }: PairRingProps) => (
  <PairRings capsule={plan && capsuleOf(layout, plan)} part={part} corner={corner} />
);

interface LayoutProps {
  layout: ExampleLayout;
}

export const ExampleCode = ({ layout }: LayoutProps) => (
  <>
    {EXAMPLE_GROUPS.map((group, index) => (
      <CodeGroup
        key={group.id}
        box={layout.groups[group.id]}
        name={group.name}
        nameY={layout.rows[group.id].y}
        delay={200 + index * 100}
      />
    ))}
    {EXAMPLE_LEAVES.map((leaf, index) => (
      <Chip
        key={leaf.id}
        columns={layout.columns}
        row={layout.rows[leaf.id]}
        name={leaf.name}
        delay={400 + index * 100}
      />
    ))}
  </>
);

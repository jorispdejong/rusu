import { type PlanState, PlanTree } from '@/figure/drawings/plan-tree';
import type { Point } from '@/figure/look/point';
import { type ExamplePlanId, examplePlan } from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

export type TreeLayout = { outline: Box; tree: Record<ExamplePlanId, Point> };

const STATES: Record<ExamplePlanId, PlanState> = {
  root: 'started',
  website: 'started',
  payments: 'done',
  signIn: 'done',
  account: 'started',
  refunds: 'done',
};

const TREE_ORDER: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

const SPAN_LEAN = 17;
const TOP_ROOM = 26;

export const treeIn = (outline: Box): TreeLayout => {
  const middle = outline.x + outline.width / 2 + SPAN_LEAN;
  const top = outline.y + TOP_ROOM;
  return {
    outline,
    tree: {
      root: { x: middle, y: top },
      website: { x: middle - 64, y: top + 60 },
      payments: { x: middle + 76, y: top + 60 },
      signIn: { x: middle - 114, y: top + 120 },
      account: { x: middle - 14, y: top + 120 },
      refunds: { x: middle + 76, y: top + 120 },
    },
  };
};

interface PlanFoldersTreeProps {
  layout: TreeLayout;
  steps?: number[];
}

export const PlanFoldersTree = ({ layout, steps }: PlanFoldersTreeProps) => (
  <>
    <OwnerOutline {...layout.outline} owner='plans' label='plan folders' delay={100} steps={steps} />
    <PlanTree
      plans={TREE_ORDER.map(id => ({ ...examplePlan(id, layout.tree), state: STATES[id] }))}
      delay={250}
      steps={steps}
    />
  </>
);

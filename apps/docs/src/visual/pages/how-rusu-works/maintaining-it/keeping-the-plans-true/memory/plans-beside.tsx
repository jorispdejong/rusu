import { type PlanState, PlanTree } from '@/figure/drawings/plan-tree';
import type { Point } from '@/figure/look/point';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { type ExamplePlanId, exampleLabel, examplePlan } from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox } from '@/visual/pages/how-rusu-works/parts';

export const OUTLINE_HEIGHT = 186;

const TREE_WIDTH = 316;

const TREE_AT: Record<ExamplePlanId, Point> = {
  root: { x: 158, y: 22 },
  website: { x: 106, y: 82 },
  payments: { x: 252, y: 82 },
  signIn: { x: 56, y: 142 },
  account: { x: 156, y: 142 },
  refunds: { x: 252, y: 142 },
};

export const TREE_ORDER: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

export type TreeStates = Record<ExamplePlanId, PlanState>;

export const ALL_OPEN: TreeStates = {
  root: 'open',
  website: 'open',
  payments: 'open',
  signIn: 'open',
  account: 'open',
  refunds: 'open',
};

export const treePoints = (outline: Box): Record<ExamplePlanId, Point> => {
  const shift = (outline.width - TREE_WIDTH) / 2;
  return Object.fromEntries(
    TREE_ORDER.map(id => [id, { x: outline.x + shift + TREE_AT[id].x, y: outline.y + TREE_AT[id].y }]),
  ) as Record<ExamplePlanId, Point>;
};

export const capsuleIn = (outline: Box, id: ExamplePlanId): Box =>
  capsuleBox({ ...treePoints(outline)[id], label: exampleLabel(id) });

const plansOf = (outline: Box, ids: ExamplePlanId[], states: TreeStates) => {
  const points = treePoints(outline);
  return ids.map(id => ({ ...examplePlan(id, points), state: states[id] }));
};

interface PlansBesideProps {
  outline: Box;
  states?: TreeStates;
  steps?: number[];
}

export const PlansBeside = ({ outline, states = ALL_OPEN, steps }: PlansBesideProps) => (
  <>
    <OwnerOutline {...outline} owner='plans' label='plan folders' delay={100} steps={steps} />
    <PlanTree plans={plansOf(outline, TREE_ORDER, states)} delay={300} steps={steps} />
  </>
);

interface TreeChangeProps {
  outline: Box;
  ids: ExamplePlanId[];
  states: TreeStates;
  step: number;
}

export const TreeChange = ({ outline, ids, states, step }: TreeChangeProps) => (
  <>
    {ids.map(id => (
      <Added key={id} step={step} box={capsuleIn(outline, id)} corner={15}>
        <PlanTree plans={plansOf(outline, [id], states)} />
      </Added>
    ))}
  </>
);

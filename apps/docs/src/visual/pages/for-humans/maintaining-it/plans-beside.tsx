import { CAPSULE_CORNER, type PlanState, PlanTree } from '@/figure/drawings/plan-tree';
import type { Box, Point } from '@/figure/look/point';
import { Added } from '@/visual/pages/for-humans/added';
import { EXAMPLE_ORDER, type ExamplePlanId, exampleCapsule, examplePlan } from '@/visual/pages/for-humans/example';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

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

export type TreeStates = Record<ExamplePlanId, PlanState>;

const ALL_OPEN: TreeStates = {
  root: 'open',
  website: 'open',
  payments: 'open',
  signIn: 'open',
  account: 'open',
  refunds: 'open',
};

const treePoints = (outline: Box): Record<ExamplePlanId, Point> => {
  const shift = (outline.width - TREE_WIDTH) / 2;
  return Object.fromEntries(
    EXAMPLE_ORDER.map(id => [id, { x: outline.x + shift + TREE_AT[id].x, y: outline.y + TREE_AT[id].y }]),
  ) as Record<ExamplePlanId, Point>;
};

export const capsuleIn = (outline: Box, id: ExamplePlanId): Box => exampleCapsule(id, treePoints(outline));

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
    <OwnerOutline {...outline} owner='project' label='plan folders' delay={100} steps={steps} />
    <PlanTree plans={plansOf(outline, EXAMPLE_ORDER, states)} delay={300} steps={steps} />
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
      <Added key={id} step={step} box={capsuleIn(outline, id)} corner={CAPSULE_CORNER}>
        <PlanTree plans={plansOf(outline, [id], states)} />
      </Added>
    ))}
  </>
);

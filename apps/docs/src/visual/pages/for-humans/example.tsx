import { type Plan, capsuleBox } from '@/figure/drawings/plan-tree';
import type { Box, Point } from '@/figure/look/point';

import { Added } from './added';
import { chipBox, openPlan } from './parts';
import { CHIP_CORNER, GROUP_CORNER, WorkChip, WorkGroup } from './work-group';

export type ExampleGroup = 'website' | 'payments';

export type ExampleLeaf = 'signIn' | 'account' | 'refunds';

export type ExamplePlanId = 'root' | ExampleGroup | ExampleLeaf;

export const EXAMPLE_GROUPS: Array<{ id: ExampleGroup; name: string }> = [
  { id: 'website', name: 'website' },
  { id: 'payments', name: 'payments' },
];

export const EXAMPLE_LEAVES: Array<{ id: ExampleLeaf; name: string; group: ExampleGroup }> = [
  { id: 'signIn', name: 'sign-in', group: 'website' },
  { id: 'account', name: 'account', group: 'website' },
  { id: 'refunds', name: 'refunds', group: 'payments' },
];

const LABELS: Record<ExamplePlanId, string> = {
  root: 'README',
  website: 'website',
  payments: 'payments',
  signIn: 'sign-in',
  account: 'account',
  refunds: 'refunds',
};

const PARENTS: Record<ExamplePlanId, ExamplePlanId | undefined> = {
  root: undefined,
  website: 'root',
  payments: 'root',
  signIn: 'website',
  account: 'website',
  refunds: 'payments',
};

export const examplePlan = (id: ExamplePlanId, at: Record<ExamplePlanId, Point>): Plan =>
  openPlan(id, LABELS[id], at[id], PARENTS[id]);

export const exampleLabel = (id: ExamplePlanId): string => LABELS[id];

export const exampleParent = (id: ExamplePlanId): ExamplePlanId | undefined => PARENTS[id];

export const EXAMPLE_ORDER: ExamplePlanId[] = ['root', 'website', 'payments', 'signIn', 'account', 'refunds'];

export const exampleCapsule = (id: ExamplePlanId, tree: Record<ExamplePlanId, Point>): Box =>
  capsuleBox({ ...tree[id], label: LABELS[id] });

export const AGENT_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

export type ExampleWorkLayout = { groups: Record<ExampleGroup, Box>; chips: Record<ExampleLeaf, Point> };

interface ExampleWorkProps {
  layout: ExampleWorkLayout;
  groupSteps?: number[];
  leafSteps?: number[];
  groupAddedAt?: number;
  leafAddedAt?: number;
  delay?: number;
}

export const ExampleWork = ({
  layout,
  groupSteps,
  leafSteps,
  groupAddedAt = -1,
  leafAddedAt = -1,
  delay = 0,
}: ExampleWorkProps) => (
  <>
    {EXAMPLE_GROUPS.map((group, index) => (
      <Added key={group.id} step={groupAddedAt} box={layout.groups[group.id]} corner={GROUP_CORNER}>
        <WorkGroup {...layout.groups[group.id]} name={group.name} delay={delay + index * 100} steps={groupSteps} />
      </Added>
    ))}
    {EXAMPLE_LEAVES.map((leaf, index) => (
      <Added key={leaf.id} step={leafAddedAt} box={chipBox(layout.chips[leaf.id], leaf.name)} corner={CHIP_CORNER}>
        <WorkChip {...layout.chips[leaf.id]} name={leaf.name} delay={delay + 200 + index * 100} steps={leafSteps} />
      </Added>
    ))}
  </>
);

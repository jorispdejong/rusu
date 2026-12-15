import type { Plan } from '@/figure/drawings/plan-tree';
import type { Point } from '@/figure/look/point';

import { Added } from './added';
import { type Box, chipBox, openPlan } from './parts';
import { WorkChip, WorkGroup } from './work-group';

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
      <Added key={group.id} step={groupAddedAt} box={layout.groups[group.id]} corner={12}>
        <WorkGroup {...layout.groups[group.id]} name={group.name} delay={delay + index * 100} steps={groupSteps} />
      </Added>
    ))}
    {EXAMPLE_LEAVES.map((leaf, index) => (
      <Added key={leaf.id} step={leafAddedAt} box={chipBox(layout.chips[leaf.id], leaf.name)} corner={9}>
        <WorkChip {...layout.chips[leaf.id]} name={leaf.name} delay={delay + 200 + index * 100} steps={leafSteps} />
      </Added>
    ))}
  </>
);

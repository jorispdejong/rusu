import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { CodeBox } from '@/visual/pages/for-humans/code-box';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { WorkChip, WorkGroup } from '@/visual/pages/for-humans/work-group';

import { CODE_NAMES, type Layout, PLAN_NAMES } from './scene';

interface GroundProps {
  layout: Layout;
  steps: number[];
}

export const Ground = ({ layout, steps }: GroundProps) => (
  <>
    <Pools pools={layout.pools} />
    <Place {...layout.project} name='project' delay={100} steps={steps} />
    <CodeBox box={layout.codeArea} steps={steps} />
    <WorkGroup {...layout.work.website} name='website' delay={200} steps={steps} />
    <WorkChip {...layout.workChips.signIn} name='sign-in' delay={300} steps={steps} />
    <WorkChip {...layout.workChips.account} name='account' delay={350} steps={steps} />
    <WorkGroup {...layout.work.payments} name='payments' delay={250} steps={steps} />
    <WorkChip {...layout.code.refunds} name={CODE_NAMES.refunds} delay={400} steps={steps} />
    <WorkChip {...layout.code.rules} name={CODE_NAMES.rules} delay={450} steps={steps} />
    <OwnerOutline {...layout.outline} owner='project' label='plan folders' delay={150} steps={steps} />
    <WorkChip {...layout.planChips.root} name={PLAN_NAMES.root} delay={350} steps={steps} />
    <WorkGroup {...layout.plans.website} name='website' delay={250} steps={steps} />
    <WorkChip {...layout.planChips.signIn} name={PLAN_NAMES.signIn} delay={400} steps={steps} />
    <WorkChip {...layout.planChips.account} name={PLAN_NAMES.account} delay={450} steps={steps} />
    <WorkGroup {...layout.plans.payments} name='payments' delay={300} steps={steps} />
    <WorkChip {...layout.planChips.readme} name={PLAN_NAMES.readme} delay={500} steps={steps} />
    <WorkChip {...layout.planChips.refunds} name={PLAN_NAMES.refunds} delay={550} steps={steps} />
  </>
);

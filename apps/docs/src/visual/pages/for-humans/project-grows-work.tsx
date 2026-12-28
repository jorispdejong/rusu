import { Added } from './added';
import { EmptyWork } from './empty-work';
import { exampleLabel } from './example';
import { chipBox } from './parts';
import type { Layout } from './project-grows-scene';
import { DESIGN_STEP, PAYMENTS_STEP, PROJECT_STEP, REFUNDS_STEP, SIGN_IN_STEP } from './project-grows-story';
import { WorkChip, WorkGroup } from './work-group';

const GROUP_CORNER = 12;
const CHIP_CORNER = 9;

interface GrowingWorkProps {
  work: Layout['work'];
}

export const GrowingWork = ({ work }: GrowingWorkProps) => (
  <>
    <EmptyWork box={work.box} step={PROJECT_STEP} />
    <Added step={SIGN_IN_STEP} box={work.website} corner={GROUP_CORNER}>
      <WorkGroup {...work.website} name={exampleLabel('website')} delay={200} steps={[SIGN_IN_STEP]} />
    </Added>
    <Added step={PAYMENTS_STEP} box={work.payments} corner={GROUP_CORNER}>
      <WorkGroup {...work.payments} name={exampleLabel('payments')} delay={200} steps={[PAYMENTS_STEP]} />
    </Added>
    <WorkChip {...work.signIn} name={exampleLabel('signIn')} delay={350} steps={[SIGN_IN_STEP]} />
    <Added step={DESIGN_STEP} box={chipBox(work.account, exampleLabel('account'))} corner={CHIP_CORNER}>
      <WorkChip {...work.account} name={exampleLabel('account')} delay={250} steps={[DESIGN_STEP]} />
    </Added>
    <Added step={REFUNDS_STEP} box={chipBox(work.refunds, exampleLabel('refunds'))} corner={CHIP_CORNER}>
      <WorkChip {...work.refunds} name={exampleLabel('refunds')} delay={250} steps={[REFUNDS_STEP]} />
    </Added>
  </>
);

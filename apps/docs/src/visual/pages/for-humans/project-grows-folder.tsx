import { FolderCard } from '@/figure/drawings/folder-card';
import { type Plan, PlanTree } from '@/figure/drawings/plan-tree';

import { Added } from './added';
import { Block } from './block';
import { type ExamplePlanId, examplePlan } from './example';
import { OwnerOutline } from './owner-outline';
import { blockBox, capsuleBox } from './parts';
import type { Layout } from './project-grows-scene';
import {
  DESIGN_STEP,
  ENGINE_STEP,
  FOLDER_STEP,
  INSTRUCTIONS_STEP,
  PAYMENTS_STEP,
  PLANS_STEP,
  REFUNDS_STEP,
  SIGN_IN_STEP,
  USER_STEP,
} from './project-grows-story';

const BLOCK_CORNER = 12;
const CAPSULE_CORNER = 15;

type Growth = { step: number; plans: Plan[]; added?: Plan };

const growthOf = (tree: Layout['tree']): Growth[] => {
  const plan = (id: ExamplePlanId) => examplePlan(id, tree);
  const grown = (step: number, above: ExamplePlanId[], id: ExamplePlanId): Growth => {
    const added = plan(id);
    return { step, plans: [...above.map(plan), added], added };
  };

  return [
    { step: PLANS_STEP, plans: [plan('root')] },
    grown(SIGN_IN_STEP, ['root', 'website'], 'signIn'),
    grown(PAYMENTS_STEP, ['root'], 'payments'),
    grown(DESIGN_STEP, ['website'], 'account'),
    grown(REFUNDS_STEP, ['payments'], 'refunds'),
  ];
};

interface GrowingFolderProps {
  layout: Layout;
}

export const GrowingFolder = ({ layout }: GrowingFolderProps) => {
  const { engine, ours, user } = layout;

  return (
    <FolderCard {...layout.folder} name='_rusu/' delay={200} steps={[FOLDER_STEP]}>
      <OwnerOutline {...engine.outline} owner='engine' label='Rusu' delay={200} steps={[ENGINE_STEP]} />
      <Block
        {...engine.manuals}
        name='the manuals of Rusu'
        nameKind='thing'
        owner='engine'
        delay={350}
        steps={[ENGINE_STEP]}
      />
      <OwnerOutline {...ours.outline} owner='project' label='project' delay={200} steps={[INSTRUCTIONS_STEP]} />
      <Block {...ours.project} name='PROJECT.md' owner='project' delay={350} steps={[INSTRUCTIONS_STEP]} />
      <Added step={PAYMENTS_STEP} box={blockBox(ours.testing)} corner={BLOCK_CORNER}>
        <Block {...ours.testing} name='testing.md' owner='project' delay={300} steps={[PAYMENTS_STEP]} />
      </Added>
      <Added step={REFUNDS_STEP} box={blockBox(ours.issues)} corner={BLOCK_CORNER}>
        <Block {...ours.issues} name='issues.md' owner='project' delay={300} steps={[REFUNDS_STEP]} />
      </Added>
      <OwnerOutline {...user.outline} owner='user' label='user' delay={200} steps={[USER_STEP]} />
      <Added step={DESIGN_STEP} box={blockBox(user.design)} corner={BLOCK_CORNER}>
        <Block {...user.design} name='design.md' owner='user' delay={300} steps={[DESIGN_STEP]} />
      </Added>
      <OwnerOutline {...layout.plans.outline} owner='project' label='plan folders' delay={200} steps={[PLANS_STEP]} />
      {growthOf(layout.tree).map(({ step, plans, added }) => {
        const tree = <PlanTree key={step} plans={plans} delay={300} steps={[step]} />;
        if (!added) return tree;
        return (
          <Added key={step} step={step} box={capsuleBox(added)} corner={CAPSULE_CORNER}>
            {tree}
          </Added>
        );
      })}
    </FolderCard>
  );
};

import type { ReactNode } from 'react';

import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { PlanTree } from '@/figure/drawings/plan-tree';
import type { Point } from '@/figure/look/point';
import { type ExampleLeaf, exampleLabel } from '@/visual/pages/for-humans/example';
import { chipBox, openPlan } from '@/visual/pages/for-humans/parts';
import { CHIP_HEIGHT, WorkChip } from '@/visual/pages/for-humans/work-group';

import type { Scene } from './scene';

const CARRY_LEAVES_MS = 240;
export const PLAN_ABOVE_BEAD = 15;

export const BEAD_AFTER_MS = TRAVEL_MS + 150;

interface CarryProps {
  from: Point;
  to: Point;
  delay?: number;
  children: ReactNode;
}

const Carry = ({ from, to, delay = 0, children }: CarryProps) => (
  <Travel from={from} to={to} delay={delay}>
    <g data-act='' style={{ animation: `figure-gone ${CARRY_LEAVES_MS}ms ease-in ${delay + TRAVEL_MS + 120}ms both` }}>
      {children}
    </g>
  </Travel>
);

interface CarryWorkProps {
  scene: Scene;
  leaf: ExampleLeaf;
  bead: Point;
  delay?: number;
}

export const CarryWork = ({ scene, leaf, bead, delay = 0 }: CarryWorkProps) => {
  const name = exampleLabel(leaf);
  const chip = scene.work.chips[leaf];
  const landed = { x: bead.x - chipBox(chip, name).width / 2, y: bead.y - CHIP_HEIGHT / 2 };
  const planAt = scene.tree[leaf];
  const plan = openPlan(`${leaf}-carried`, name, { x: bead.x, y: bead.y - PLAN_ABOVE_BEAD });

  return (
    <>
      <Carry from={chip} to={landed} delay={delay}>
        <WorkChip {...landed} name={name} />
      </Carry>
      <Carry from={planAt} to={{ x: plan.x, y: plan.y }} delay={delay}>
        <PlanTree plans={[plan]} />
      </Carry>
    </>
  );
};

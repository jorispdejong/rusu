import type { Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { EXAMPLE_GROUPS, EXAMPLE_LEAVES } from '@/visual/pages/for-humans/example';
import { chipBox } from '@/visual/pages/for-humans/parts';
import { CHIP_CORNER, CHIP_TEXT_SIZE, WorkChip, WorkGroup } from '@/visual/pages/for-humans/work-group';

import { VANISHED_STEP, WRITTEN_STEP } from './life-steps';
import type { Scene } from './scene';

const CHIP_NAME_INSET = 18;
const CHIP_STRIKE_DROP = 15.5;

interface StruckChipProps {
  at: Point;
  name: string;
}

const StruckChip = ({ at, name }: StruckChipProps) => (
  <g opacity='0.45'>
    <WorkChip {...at} name={name} />
    <line
      x1={at.x + CHIP_NAME_INSET - 2}
      x2={at.x + CHIP_NAME_INSET + monoWidth(name, CHIP_TEXT_SIZE) + 2}
      y1={at.y + CHIP_STRIKE_DROP}
      y2={at.y + CHIP_STRIKE_DROP}
      strokeWidth='1.5'
      className='stroke-ink'
    />
  </g>
);

interface LifeWorkProps {
  scene: Scene;
}

export const LifeWork = ({ scene }: LifeWorkProps) => {
  const refunds = scene.work.chips.refunds;

  return (
    <>
      {EXAMPLE_GROUPS.map((group, index) => (
        <WorkGroup key={group.id} {...scene.work.groups[group.id]} name={group.name} delay={200 + index * 100} />
      ))}
      {EXAMPLE_LEAVES.filter(leaf => leaf.id !== 'refunds').map((leaf, index) => (
        <WorkChip key={leaf.id} {...scene.work.chips[leaf.id]} name={leaf.name} delay={400 + index * 100} />
      ))}
      <StepGate
        at={[VANISHED_STEP]}
        otherwise={
          <Added step={WRITTEN_STEP} box={chipBox(refunds, 'refunds')} corner={CHIP_CORNER}>
            <WorkChip {...refunds} name='refunds' delay={600} />
          </Added>
        }
      >
        <StruckChip at={refunds} name='refunds' />
      </StepGate>
    </>
  );
};

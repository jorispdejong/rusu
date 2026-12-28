import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { chipBox } from '@/visual/pages/for-humans/parts';
import { WorkChip } from '@/visual/pages/for-humans/work-group';

interface NewChipProps {
  at: Point;
  name: string;
  step: number;
  until?: number;
}

export const NewChip = ({ at: spot, name, step, until }: NewChipProps) => (
  <Part steps={[step]} until={until}>
    {step > 1 ? (
      <Added step={step} box={chipBox(spot, name)} corner={9}>
        <WorkChip {...spot} name={name} />
      </Added>
    ) : (
      <WorkChip {...spot} name={name} delay={500} />
    )}
  </Part>
);

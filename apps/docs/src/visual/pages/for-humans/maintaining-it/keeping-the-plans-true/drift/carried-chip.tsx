import { Carry } from '@/figure/acts/travel';
import type { Point } from '@/figure/look/point';
import { chipBox } from '@/visual/pages/for-humans/parts';
import { CHIP_HEIGHT, WorkChip } from '@/visual/pages/for-humans/work-group';

interface CarriedChipProps {
  from: Point;
  to: Point;
  name: string;
}

export const CarriedChip = ({ from, to, name }: CarriedChipProps) => {
  const landed = { x: to.x - chipBox(from, name).width / 2, y: to.y - CHIP_HEIGHT / 2 };

  return (
    <Carry from={from} to={landed}>
      <WorkChip {...landed} name={name} />
    </Carry>
  );
};

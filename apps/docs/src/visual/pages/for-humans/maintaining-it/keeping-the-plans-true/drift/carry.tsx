import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import type { Point } from '@/figure/look/point';
import { chipBox } from '@/visual/pages/for-humans/parts';
import { CHIP_HEIGHT, WorkChip } from '@/visual/pages/for-humans/work-group';

const CARRY_LEAVES_MS = 240;

interface CarryProps {
  from: Point;
  to: Point;
  name: string;
}

export const Carry = ({ from, to, name }: CarryProps) => {
  const width = chipBox(from, name).width;
  const landed = { x: to.x - width / 2, y: to.y - CHIP_HEIGHT / 2 };

  return (
    <Travel from={from} to={landed}>
      <g data-act='' style={{ animation: `figure-gone ${CARRY_LEAVES_MS}ms ease-in ${TRAVEL_MS + 120}ms both` }}>
        <WorkChip {...landed} name={name} />
      </g>
    </Travel>
  );
};

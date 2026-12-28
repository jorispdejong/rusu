import { CommandChip, chipWidth } from '@/figure/drawings/command-chip';
import type { Point } from '@/figure/look/point';

const STRIKE_ROOM = 10;
const FADED = 0.55;

interface StruckCommandProps {
  at: Point;
  command: string;
}

export const StruckCommand = ({ at, command }: StruckCommandProps) => {
  const middle = at.y + 20;

  return (
    <g>
      <g opacity={FADED}>
        <CommandChip x={at.x} y={at.y} command={command} />
      </g>
      <line
        x1={at.x - STRIKE_ROOM / 2}
        y1={middle}
        x2={at.x + chipWidth(command) + STRIKE_ROOM / 2}
        y2={middle}
        strokeWidth='2.5'
        strokeLinecap='round'
        className='stroke-ink/70'
      />
    </g>
  );
};

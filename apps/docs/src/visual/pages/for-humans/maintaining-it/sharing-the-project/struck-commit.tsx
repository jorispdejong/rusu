import { BEAD } from '@/figure/drawings/history';
import type { Point } from '@/figure/look/point';

export const StruckCommit = ({ x, y }: Point) => {
  const reach = BEAD * 0.9;

  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={BEAD}
        strokeWidth='1.6'
        strokeDasharray='4 4'
        className='fill-surface/40 stroke-ink/40'
      />
      <line
        x1={x - reach}
        y1={y + reach}
        x2={x + reach}
        y2={y - reach}
        strokeWidth='2'
        strokeLinecap='round'
        className='stroke-ink/55'
      />
    </g>
  );
};

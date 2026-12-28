import { Mark } from '@/figure/acts/flip';
import type { Box } from '@/figure/look/point';
import { markOf } from '@/visual/pages/for-humans/parts';

const CONFLICT_GAP = 5;

interface ConflictRingProps {
  box: Box;
}

export const ConflictRing = ({ box }: ConflictRingProps) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: 'figure-pop 600ms var(--ease-spring) both' }}
  >
    <rect
      x={box.x - CONFLICT_GAP}
      y={box.y - CONFLICT_GAP}
      width={box.width + CONFLICT_GAP * 2}
      height={box.height + CONFLICT_GAP * 2}
      rx={box.height / 2 + CONFLICT_GAP}
      fill='none'
      strokeWidth='1.8'
      strokeDasharray='4 5'
      className='stroke-coral'
    />
    <Mark {...markOf(box)} kind='stale' />
  </g>
);

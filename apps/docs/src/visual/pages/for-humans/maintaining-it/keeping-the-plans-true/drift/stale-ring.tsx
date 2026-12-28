import { Mark } from '@/figure/acts/flip';
import type { Box } from '@/figure/look/point';
import { markOf } from '@/visual/pages/for-humans/parts';

const STALE_GAP = 4;

interface StaleRingProps {
  box: Box;
  delay?: number;
}

export const StaleRing = ({ box, delay = 0 }: StaleRingProps) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: `figure-pop 600ms var(--ease-spring) ${delay}ms both` }}
  >
    <rect
      x={box.x - STALE_GAP}
      y={box.y - STALE_GAP}
      width={box.width + STALE_GAP * 2}
      height={box.height + STALE_GAP * 2}
      rx={9 + STALE_GAP}
      fill='none'
      strokeWidth='1.6'
      strokeDasharray='4 5'
      className='stroke-coral'
    />
    <Mark {...markOf(box)} kind='stale' />
  </g>
);

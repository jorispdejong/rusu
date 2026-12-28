import { Mark } from '@/figure/acts/flip';
import { PopIn } from '@/figure/acts/pop-in';
import type { Box, Point } from '@/figure/look/point';

const DASH = '4 5';

interface StaleRingProps {
  box: Box;
  corner: number;
  mark: Point;
  gap?: number;
  strokeWidth?: number;
  delay?: number;
}

export const StaleRing = ({ box, corner, mark, gap = 4, strokeWidth = 1.6, delay = 0 }: StaleRingProps) => (
  <PopIn delay={delay} ms={600}>
    <rect
      x={box.x - gap}
      y={box.y - gap}
      width={box.width + gap * 2}
      height={box.height + gap * 2}
      rx={corner + gap}
      fill='none'
      strokeWidth={strokeWidth}
      strokeDasharray={DASH}
      className='stroke-coral'
    />
    <Mark {...mark} kind='stale' />
  </PopIn>
);

import { CAPSULE_CORNER } from '@/figure/drawings/plan-tree';
import type { Box } from '@/figure/look/point';

export const grow = (box: Box, by: number): Box => ({
  x: box.x - by,
  y: box.y - by,
  width: box.width + by * 2,
  height: box.height + by * 2,
});

interface ScopeRingProps {
  box: Box;
  corner: number;
}

const ScopeRing = ({ box, corner }: ScopeRingProps) => (
  <rect
    {...box}
    rx={corner}
    strokeWidth='2'
    data-act=''
    className='origin-center fill-cyan/10 stroke-cyan [transform-box:fill-box]'
    style={{ animation: 'figure-pop 600ms var(--ease-spring) both' }}
  />
);

const CAPSULE_ROOM = 5;
const PART_ROOM = 4;

interface PairRingsProps {
  capsule?: Box;
  part: Box;
  corner: number;
}

export const PairRings = ({ capsule, part, corner }: PairRingsProps) => (
  <g>
    {capsule && <ScopeRing box={grow(capsule, CAPSULE_ROOM)} corner={CAPSULE_CORNER + CAPSULE_ROOM} />}
    <ScopeRing box={grow(part, PART_ROOM)} corner={corner + PART_ROOM} />
  </g>
);

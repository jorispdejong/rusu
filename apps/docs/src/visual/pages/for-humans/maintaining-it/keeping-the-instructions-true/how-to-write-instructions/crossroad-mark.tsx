import { cn } from '@rusu/ui/class-names';

import { DRAW, FADE, at, drawable } from '@/figure/look/motion';

import type { Crossroad } from './who-decides-scene';

const BRANCH = 46;

interface CrossroadMarkProps {
  crossroad: Crossroad;
  isDown: boolean;
  delay: number;
}

export const CrossroadMark = ({ crossroad, isDown, delay }: CrossroadMarkProps) => {
  const { x, y } = crossroad.at;
  const ends = isDown
    ? { up: { x: x - BRANCH * 0.75, y: y + BRANCH }, down: { x: x + BRANCH * 0.75, y: y + BRANCH } }
    : { up: { x: x + BRANCH, y: y - BRANCH * 0.75 }, down: { x: x + BRANCH, y: y + BRANCH * 0.75 } };
  const left = crossroad.taken === 'up' ? ends.down : ends.up;
  const taken = crossroad.taken === 'up' ? ends.up : ends.down;

  return (
    <g>
      <path
        d={`M ${x} ${y} L ${left.x} ${left.y}`}
        fill='none'
        strokeWidth='2'
        strokeDasharray='2 6'
        strokeLinecap='round'
        className={cn('stroke-ink/40', FADE)}
        style={at(delay + 200)}
      />
      <path
        d={`M ${x} ${y} L ${taken.x} ${taken.y}`}
        fill='none'
        strokeWidth='10'
        strokeLinecap='round'
        className='stroke-coral/10'
      />
      <path
        d={`M ${x} ${y} L ${taken.x} ${taken.y}`}
        {...drawable}
        fill='none'
        strokeWidth='2.5'
        strokeLinecap='round'
        className={cn('stroke-coral/70', DRAW)}
        style={at(delay + 200)}
      />
      <g className={FADE} style={at(delay)}>
        <circle cx={x} cy={y} r='11' className='fill-ink/6' />
        <circle cx={x} cy={y} r='6' strokeWidth='2' className='fill-surface stroke-ink/55' />
      </g>
    </g>
  );
};

import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, DRAW, FADE, at, drawable } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import type { Three, Walled } from './give-the-agent-a-box-scene';

const WALL_BAND = 16;

const POINT_RADIUS = 13;

const lineThrough = (points: Three): string =>
  `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y}`;

interface WallsProps {
  box: Walled;
}

export const Walls = ({ box }: WallsProps) => {
  const shadowId = useId();
  const floorId = useId();
  const frame = { x: box.x, y: box.y, width: box.width, height: box.height, rx: box.corner };

  return (
    <Part steps={[3]}>
      <defs>
        <SoftShadow id={shadowId} lift={18} blur={22} />
        <linearGradient id={floorId} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='var(--color-surface)' stopOpacity='0.85' />
          <stop offset='1' stopColor='var(--color-surface)' stopOpacity='0.4' />
        </linearGradient>
      </defs>
      <rect {...frame} fill={`url(#${floorId})`} filter={`url(#${shadowId})`} className={FADE} style={at(100)} />
      <rect
        {...frame}
        fill='none'
        strokeWidth={WALL_BAND}
        className={cn('stroke-ink/8 dark:stroke-ink/12', FADE)}
        style={at(200)}
      />
      <rect
        {...frame}
        {...drawable}
        fill='none'
        strokeWidth='3'
        className={cn('stroke-ink/55 duration-[1800ms]', DRAW)}
        style={at(200)}
      />
    </Part>
  );
};

interface PathPointProps {
  at: Point;
  delay: number;
}

export const PathPoint = ({ at: point, delay }: PathPointProps) => {
  const shadowId = useId();

  return (
    <g className={APPEAR} style={at(delay)}>
      <defs>
        <SoftShadow id={shadowId} lift={6} blur={7} />
      </defs>
      <circle
        cx={point.x}
        cy={point.y}
        r={POINT_RADIUS}
        strokeWidth='3'
        filter={`url(#${shadowId})`}
        className='fill-surface stroke-ink/55'
      />
    </g>
  );
};

interface ThePathProps {
  points: Three;
}

export const ThePath = ({ points }: ThePathProps) => (
  <Part steps={[1]}>
    <path
      d={lineThrough(points)}
      {...drawable}
      fill='none'
      strokeWidth='3'
      strokeLinejoin='round'
      className={cn('stroke-ink/40', DRAW)}
      style={at(100)}
    />
    {points.map((point, index) => (
      <PathPoint key={index} at={point} delay={200 + index * 200} />
    ))}
  </Part>
);

interface StrayLineProps {
  from: Point;
  to: Point;
}

export const StrayLine = ({ from, to }: StrayLineProps) => (
  <path
    d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
    fill='none'
    strokeWidth='2.5'
    strokeDasharray='2 7'
    strokeLinecap='round'
    className={cn('stroke-coral/60', FADE)}
  />
);

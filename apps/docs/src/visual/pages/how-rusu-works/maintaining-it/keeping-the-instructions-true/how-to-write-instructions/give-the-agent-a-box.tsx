import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { SoftShadow } from '@/figure/depth';
import { Ping, PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { APPEAR, DRAW, FADE, at, drawable } from '@/figure/motion';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { StepDim } from '@/figure/step-dim';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Give the agent a box, not a path. A path is three points at different heights, joined by straight lines. Agent a7f2 follows it from the first point to the second. On the way to the third, the case varies slightly, and the agent ends at a different height, at a point off the path, which is crossed out in red. Then the path fades, and a box is drawn around it. Inside the walls the agent wanders freely, and reaches the right point.';

const SUMMARY = 'a path trips the agent at the first variation; inside a box it finds its own way';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'followed the path from the first point to the second' },
  { agent: 'a7f2', text: 'went on to the third, met a slight variation, and ended off the path' },
  { text: 'the path faded, and the manual became a box around it' },
  { agent: 'a7f2', text: 'wandered freely inside the walls' },
  { agent: 'a7f2', text: 'reached the right point' },
];

const AGENT_STOPS = [1, 2, 2, 4, 5];

const WALL_BAND = 16;

const POINT_RADIUS = 13;

const CROSS_ARM = 22;

type Box = { x: number; y: number; width: number; height: number; corner: number };

type Layout = {
  width: number;
  height: number;
  points: [Point, Point, Point];
  stray: Point;
  wander: Point[];
  box: Box;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const midpoint = (from: Point, to: Point): Point => ({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });

const routeOf = ({ points, stray, wander }: Layout): Route => {
  const [first, second, third] = points;
  const from = { x: first.x - 70, y: first.y };
  return {
    from,
    legs: [
      { to: first, via: midpoint(from, first) },
      { to: second, via: midpoint(first, second) },
      { to: stray, via: midpoint(second, stray), tag: 'left' },
      ...wander.map(to => ({ to })),
      { to: third, tag: 'left' },
    ],
  };
};

interface WallsProps {
  box: Box;
}

const Walls = ({ box }: WallsProps) => {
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
  className?: string;
}

const PathPoint = ({ at: point, delay, className }: PathPointProps) => {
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
        className={cn('fill-surface', className ?? 'stroke-ink/55')}
      />
    </g>
  );
};

interface ThePathProps {
  points: Layout['points'];
}

const ThePath = ({ points }: ThePathProps) => {
  const [first, second, third] = points;

  return (
    <Part steps={[1]}>
      <path
        d={`M ${first.x} ${first.y} L ${second.x} ${second.y} L ${third.x} ${third.y}`}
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
};

interface CrossProps {
  at: Point;
}

const Cross = ({ at: point }: CrossProps) => (
  <g
    className='origin-center [transform-box:fill-box]'
    style={{ animation: 'figure-pop 700ms var(--ease-spring) 200ms both' }}
  >
    <path
      d={`M ${point.x - CROSS_ARM} ${point.y - CROSS_ARM} L ${point.x + CROSS_ARM} ${point.y + CROSS_ARM} M ${point.x + CROSS_ARM} ${point.y - CROSS_ARM} L ${point.x - CROSS_ARM} ${point.y + CROSS_ARM}`}
      strokeWidth='5'
      strokeLinecap='round'
      className='stroke-coral'
    />
  </g>
);

const WIDE: Layout = {
  width: 940,
  height: 420,
  points: [
    { x: 190, y: 290 },
    { x: 450, y: 130 },
    { x: 730, y: 230 },
  ],
  stray: { x: 730, y: 330 },
  wander: [
    { x: 560, y: 320 },
    { x: 830, y: 110 },
  ],
  box: { x: 40, y: 30, width: 860, height: 360, corner: 36 },
  pools: [
    { at: { x: 470, y: 210 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 190, y: 300 }, r: 220, colour: 'cyan', strength: 0.45 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 540,
  points: [
    { x: 80, y: 410 },
    { x: 170, y: 190 },
    { x: 270, y: 320 },
  ],
  stray: { x: 270, y: 430 },
  wander: [
    { x: 160, y: 460 },
    { x: 280, y: 110 },
  ],
  box: { x: 16, y: 24, width: 328, height: 496, corner: 32 },
  pools: [
    { at: { x: 180, y: 280 }, r: 280, colour: 'mint', strength: 1 },
    { at: { x: 90, y: 420 }, r: 170, colour: 'cyan', strength: 0.45 },
  ],
};

const drawingOf = (layout: Layout) => {
  const [, , third] = layout.points;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={pool.colour}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Walls box={layout.box} />
      <StepDim from={3}>
        <ThePath points={layout.points} />
        <Part steps={[2]}>
          <PathPoint at={layout.stray} delay={300} className='stroke-coral/70' />
          <Cross at={layout.stray} />
        </Part>
      </StepDim>
      <OnArrival actor='agent' stop={2}>
        <Ping x={layout.stray.x} y={layout.stray.y} r={20} delay={100} />
      </OnArrival>
      <Part steps={[5]}>
        <PathPoint at={third} delay={0} className='stroke-mint' />
      </Part>
      <OnArrival actor='agent' stop={5}>
        <PopCheck x={third.x + 32} y={third.y - 30} delay={200} />
      </OnArrival>
      <Actor id='agent' route={routeOf(layout)} stepStops={AGENT_STOPS} restStop={5} rest='stay' names={['a7f2']} />
    </>
  );
};

export const GiveTheAgentABox = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

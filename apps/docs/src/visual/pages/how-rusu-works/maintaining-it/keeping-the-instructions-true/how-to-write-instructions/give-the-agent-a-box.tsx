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
import { ABSENT, type Route } from '@/figure/route';
import { StepDim } from '@/figure/step-dim';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Give the agent a box, not a path. A path is three points at different heights, joined by straight lines. Agent a7f2 walks it perfectly and lands on the third point, which gets a check. Agent 3c9e walks the same path in a case that is slightly different. It is slightly off at the second point, completely off at the third, and where it lands is crossed out in red. Then a box is drawn around the path, and the path fades. 3c9e walks its own way again inside the walls, ends where the cross was, and that point now gets a check.';

const SUMMARY = 'a small perturbation makes a path impossible to walk; a box makes it possible';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'walked the three points of the path perfectly' },
  { agent: '3c9e', text: 'walked the path in a slightly different case, and landed completely off' },
  { text: 'the manual became a box around the path' },
  { agent: '3c9e', text: 'walked its own way again inside the walls, and landed right' },
];

const FIRST_STOPS = [2, ABSENT, ABSENT, ABSENT];

const STRAY_STOPS = [ABSENT, 2, 2, ABSENT];

const BOXED_STOPS = [ABSENT, ABSENT, ABSENT, 2];

const WALL_BAND = 16;

const POINT_RADIUS = 13;

const CROSS_ARM = 22;

const CHECK_SHIFT = { x: 32, y: -30 };

type Box = { x: number; y: number; width: number; height: number; corner: number };

type Three = [Point, Point, Point];

type Layout = {
  width: number;
  height: number;
  points: Three;
  stray: Three;
  boxedBends: [Point, Point, Point];
  box: Box;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const midpoint = (from: Point, to: Point): Point => ({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });

const shifted = (point: Point, by: Point): Point => ({ x: point.x + by.x, y: point.y + by.y });

const straightRoute = (points: Three): Route => {
  const from = { x: points[0].x - 70, y: points[0].y };
  return {
    from,
    legs: points.map((to, index) => ({ to, via: midpoint(points[index - 1] ?? from, to), tag: 'left' as const })),
  };
};

const boxedRoute = (points: Three, bends: Layout['boxedBends']): Route => ({
  from: { x: points[0].x - 70, y: points[0].y },
  legs: points.map((to, index) => ({ to, via: bends[index], tag: 'left' as const })),
});

const lineThrough = (points: Three): string =>
  `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y}`;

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
}

const PathPoint = ({ at: point, delay }: PathPointProps) => {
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

const ThePath = ({ points }: ThePathProps) => (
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

interface StrayTraceProps {
  stray: Three;
}

const StrayTrace = ({ stray }: StrayTraceProps) => (
  <Part steps={[2]}>
    <path
      d={lineThrough(stray)}
      fill='none'
      strokeWidth='2.5'
      strokeDasharray='2 7'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn('stroke-coral/60', FADE)}
      style={at(2200)}
    />
  </Part>
);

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
  stray: [
    { x: 190, y: 290 },
    { x: 478, y: 162 },
    { x: 650, y: 334 },
  ],
  boxedBends: [
    { x: 150, y: 340 },
    { x: 300, y: 120 },
    { x: 760, y: 120 },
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
  stray: [
    { x: 80, y: 410 },
    { x: 196, y: 214 },
    { x: 200, y: 466 },
  ],
  boxedBends: [
    { x: 40, y: 460 },
    { x: 90, y: 180 },
    { x: 300, y: 340 },
  ],
  box: { x: 16, y: 24, width: 328, height: 496, corner: 32 },
  pools: [
    { at: { x: 180, y: 280 }, r: 280, colour: 'mint', strength: 1 },
    { at: { x: 90, y: 420 }, r: 170, colour: 'cyan', strength: 0.45 },
  ],
};

const drawingOf = (layout: Layout) => {
  const goal = layout.points[2];
  const landing = layout.stray[2];
  const goalCheck = shifted(goal, CHECK_SHIFT);
  const landingCheck = shifted(landing, CHECK_SHIFT);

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
        <Part until={2}>
          <OnArrival actor='first' stop={2}>
            <PopCheck x={goalCheck.x} y={goalCheck.y} delay={200} />
          </OnArrival>
        </Part>
        <Part steps={[2]}>
          <PopCheck x={goalCheck.x} y={goalCheck.y} />
        </Part>
      </StepDim>
      <StrayTrace stray={layout.stray} />
      <Part steps={[2]} until={4}>
        <OnArrival actor='stray' stop={2}>
          <Cross at={landing} />
          <Ping x={landing.x} y={landing.y} r={20} delay={100} />
        </OnArrival>
      </Part>
      <OnArrival actor='boxed' stop={2}>
        <PopCheck x={landingCheck.x} y={landingCheck.y} delay={200} />
      </OnArrival>
      <Actor
        id='first'
        route={straightRoute(layout.points)}
        stepStops={FIRST_STOPS}
        restStop={ABSENT}
        rest='stay'
        names={['a7f2']}
      />
      <Actor
        id='stray'
        route={straightRoute(layout.stray)}
        stepStops={STRAY_STOPS}
        restStop={ABSENT}
        rest='stay'
        names={['3c9e']}
      />
      <Actor
        id='boxed'
        route={boxedRoute(layout.stray, layout.boxedBends)}
        stepStops={BOXED_STOPS}
        restStop={2}
        rest='stay'
        names={['3c9e']}
      />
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

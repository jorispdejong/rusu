import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { TagSide } from '@/figure/agent/name-tag';
import { ABSENT, type Route } from '@/figure/agent/route';
import { PopCheck } from '@/figure/drawings/effects';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { SoftShadow } from '@/figure/look/depth';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, DRAW, FADE, at, drawable } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';

const LABEL =
  'Give the agent a box, not a path. A path is the exact steps to take, drawn as three points joined by straight lines. Agent a7f2 walks it perfectly and lands on the third point, which gets a check. Agent 3c9e walks the same path, but is slightly off at the second point. It turns one way and then another, and does not know where to go. Then a box is drawn around the path, whose walls are the rules, and the path fades. 3c9e walks its own way inside the walls and ends at a new point, which gets a check.';

const SUMMARY = 'a path works only when it is followed exactly; a box leaves the way free';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'walked the three points of the path perfectly' },
  { agent: '3c9e', text: 'was slightly off at the second point, and did not know where to go' },
  { text: 'a box was drawn around the path, with the rules as its walls' },
  { agent: '3c9e', text: 'walked its own way inside the walls, and ended at a new point that is right' },
];

const FIRST_STOPS = [2, ABSENT, ABSENT, ABSENT];

const LOST_STOP = 6;

const LOST_STOPS = [ABSENT, LOST_STOP, LOST_STOP, ABSENT];

const BOXED_STOPS = [ABSENT, ABSENT, ABSENT, 2];

const WALL_BAND = 16;

const POINT_RADIUS = 13;

const CHECK_SHIFT = { x: 32, y: -30 };

type Box = { x: number; y: number; width: number; height: number; corner: number };

type Three = [Point, Point, Point];

type Layout = {
  width: number;
  height: number;
  points: Three;
  stray: Three;
  search: Point[];
  box: Box;
  pathLabel: Point;
  boxLabel: Point;
  doubt: Point;
  lostNote: Point;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const midpoint = (from: Point, to: Point): Point => ({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });

const shifted = (point: Point, by: Point): Point => ({ x: point.x + by.x, y: point.y + by.y });

const straightRoute = (points: [Point, ...Point[]], tag: TagSide = 'left'): Route => {
  const from = { x: points[0].x - 70, y: points[0].y };
  return {
    from,
    legs: points.map((to, index) => ({ to, via: midpoint(points[index - 1] ?? from, to), tag })),
  };
};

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

interface StrayLineProps {
  from: Point;
  to: Point;
}

const StrayLine = ({ from, to }: StrayLineProps) => (
  <path
    d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
    fill='none'
    strokeWidth='2.5'
    strokeDasharray='2 7'
    strokeLinecap='round'
    className={cn('stroke-coral/60', FADE)}
  />
);

interface LabelProps {
  at: Point;
  name: string;
  note: string;
  delay?: number;
}

const Label = ({ at: place, name, note, delay }: LabelProps) => (
  <>
    <FigureText x={place.x} y={place.y} delay={delay}>
      {name}
    </FigureText>
    <FigureText x={place.x} y={place.y + 20} kind='note' delay={delay}>
      {note}
    </FigureText>
  </>
);

interface DoubtProps {
  at: Point;
}

const Doubt = ({ at: place }: DoubtProps) => (
  <g
    className='origin-center [transform-box:fill-box]'
    style={{ animation: 'figure-pop 700ms var(--ease-spring) both' }}
  >
    <text x={place.x} y={place.y} textAnchor='middle' className='fill-coral font-display text-[30px] font-semibold'>
      ?
    </text>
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
  search: [
    { x: 548, y: 206 },
    { x: 428, y: 218 },
    { x: 526, y: 238 },
    { x: 452, y: 186 },
  ],
  box: { x: 40, y: 30, width: 860, height: 360, corner: 36 },
  pathLabel: { x: 190, y: 160 },
  boxLabel: { x: 72, y: 74 },
  doubt: { x: 496, y: 118 },
  lostNote: { x: 478, y: 276 },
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
    { x: 174, y: 234 },
    { x: 200, y: 466 },
  ],
  search: [
    { x: 216, y: 296 },
    { x: 148, y: 300 },
    { x: 200, y: 322 },
    { x: 160, y: 268 },
  ],
  box: { x: 16, y: 24, width: 328, height: 496, corner: 32 },
  pathLabel: { x: 44, y: 134 },
  boxLabel: { x: 44, y: 66 },
  doubt: { x: 208, y: 180 },
  lostNote: { x: 180, y: 374 },
  pools: [
    { at: { x: 180, y: 280 }, r: 280, colour: 'mint', strength: 1 },
    { at: { x: 90, y: 420 }, r: 170, colour: 'cyan', strength: 0.45 },
  ],
};

const drawingOf = (layout: Layout) => {
  const goal = layout.points[2];
  const [start, slip, landing] = layout.stray;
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
        <Label at={layout.pathLabel} name='the path' note='the exact steps to take' delay={500} />
        <Part until={2}>
          <OnArrival actor='first' stop={2}>
            <PopCheck x={goalCheck.x} y={goalCheck.y} delay={200} />
          </OnArrival>
        </Part>
        <Part steps={[2]}>
          <PopCheck x={goalCheck.x} y={goalCheck.y} />
        </Part>
      </StepDim>
      <Part steps={[3, 4]}>
        <Label at={layout.boxLabel} name='the box' note='the rules are the walls, the way is free' delay={600} />
      </Part>
      <Part steps={[2, 3, 4]}>
        <StrayLine from={start} to={slip} />
      </Part>
      <Part steps={[4]}>
        <StrayLine from={slip} to={landing} />
        <PathPoint at={landing} delay={0} />
      </Part>
      <Part steps={[2, 3]} until={4}>
        <OnArrival actor='lost' stop={3}>
          <Doubt at={layout.doubt} />
        </OnArrival>
        <FigureText x={layout.lostNote.x} y={layout.lostNote.y} kind='note' anchor='middle'>
          slightly off, and lost
        </FigureText>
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
        id='lost'
        route={straightRoute([start, slip, ...layout.search, slip], 'below')}
        stepStops={LOST_STOPS}
        restStop={ABSENT}
        rest='stay'
        names={['3c9e']}
      />
      <Actor
        id='boxed'
        route={straightRoute(layout.stray)}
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

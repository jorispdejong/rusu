import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { TagSide } from '@/figure/agent/name-tag';
import { ABSENT, type Route } from '@/figure/agent/route';
import { PopCheck } from '@/figure/drawings/effects';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { type Point, midpoint } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';

import { PathPoint, StrayLine, ThePath, Walls } from './box-and-path';
import { type Layout, TALL, WIDE } from './give-the-agent-a-box-scene';

const LABEL =
  'Give the agent a box, not a path. A path is the exact steps to take, drawn as three points joined by straight lines. Agent a7f2 walks it perfectly and lands on the third point, which gets a check. Agent 3c9e walks the same path, but is slightly off at the second point. It turns one way and then another, and does not know where to go. Then a box is drawn around the path, whose walls are the rules, and the path fades. 3c9e walks its own way inside the walls and ends at a new point, which gets a check. Agent after agent then walks another way of its own to that point.';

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

const BOXED_NAMES = ['3c9e', 'e41b', '9b05', 'c2d7'];

const CHECK_SHIFT = { x: 32, y: -30 };

const shifted = (point: Point, by: Point): Point => ({ x: point.x + by.x, y: point.y + by.y });

const straightRoute = (points: [Point, ...Point[]], tag: TagSide = 'left'): Route => {
  const from = { x: points[0].x - 70, y: points[0].y };
  return {
    from,
    legs: points.map((to, index) => ({ to, via: midpoint(points[index - 1] ?? from, to), tag })),
  };
};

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

const drawingOf = (layout: Layout) => {
  const goal = layout.points[2];
  const [start, slip, landing] = layout.stray;
  const goalCheck = shifted(goal, CHECK_SHIFT);
  const landingCheck = shifted(landing, CHECK_SHIFT);

  return (
    <>
      <Pools pools={layout.pools} />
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
        otherWays={layout.otherWays.map(middle => straightRoute([start, middle, landing]))}
        stepStops={BOXED_STOPS}
        restStop={2}
        names={BOXED_NAMES}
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

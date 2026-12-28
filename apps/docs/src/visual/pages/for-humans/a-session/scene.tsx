import type { ReactNode } from 'react';

import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { Ping } from '@/figure/drawings/effects';
import { Pool } from '@/figure/drawings/pool';
import type { Box } from '@/figure/look/point';
import { standBy } from '@/visual/pages/for-humans/parts';
import {
  type Columns,
  TreeCapsules,
  TreeEdges,
  type TreeRow,
} from '@/visual/pages/for-humans/what-a-project-holds/plan-folders/project-picture';

export const STORY = 'session';

export const REQUEST = 'a history of refunds';

export const CAPSULE_CORNER = 15;

export const CARD_CORNER = 13;

export const SHEET_CORNER = 20;

export type Canvas = { width: number; height: number };

const OUTSIDE = 50;

export const Stage = ({ width, height }: Canvas) => (
  <>
    <Pool cx={width * 0.28} cy={height * 0.45} r={Math.max(width, height) * 0.34} colour='mint' />
    <Pool cx={width * 0.74} cy={height * 0.55} r={Math.max(width, height) * 0.32} colour='cyan' />
  </>
);

interface BranchProps {
  rows: TreeRow[];
  all: TreeRow[];
  columns: Columns;
  delay?: number;
}

export const Branch = ({ rows, all, columns, delay = 0 }: BranchProps) => (
  <>
    <TreeEdges rows={rows} all={all} columns={columns} delay={delay} />
    <TreeCapsules rows={rows} columns={columns} delay={delay} />
  </>
);

interface EmptyPlaceProps {
  box: Box;
}

export const EmptyPlace = ({ box }: EmptyPlaceProps) => (
  <rect {...box} rx={box.height / 2} fill='none' strokeWidth='1.5' strokeDasharray='5 5' className='stroke-ink/40' />
);

export const pingOn = (box: Box) => <Ping x={box.x + box.width / 2} y={box.y + box.height / 2} r={box.width / 2 + 6} />;

export const besideLeg = (box: Box): Leg => ({ to: standBy(box), tag: 'above' });

const routeThrough = (canvas: Canvas, legs: Leg[]): Route => {
  const ends = { x: canvas.width + OUTSIDE };
  return { from: { ...ends, y: canvas.height * 0.2 }, legs, exit: { ...ends, y: canvas.height * 0.8 } };
};

export const AGENT = 'agent';

interface SessionAgentProps {
  canvas: Canvas;
  legs: Leg[];
}

export const SessionAgent = ({ canvas, legs }: SessionAgentProps) => (
  <Actor
    id={AGENT}
    route={routeThrough(canvas, legs)}
    stepStops={legs.map((_, stop) => stop)}
    rest='stay'
    restStop={ABSENT}
    names={['a7f2']}
  />
);

const NEXT = 'next';
const NEXT_NAMES = ['3c9e', 'e41b', '9b05', '5d10'];

interface NextAgentsProps {
  canvas: Canvas;
  stepCount: number;
  stops: { leg: Leg; act: ReactNode }[];
}

export const NextAgents = ({ canvas, stepCount, stops }: NextAgentsProps) => (
  <>
    {stops.map(({ leg, act }, stop) => (
      <OnArrival key={`${leg.to.x}-${leg.to.y}`} actor={NEXT} stop={stop}>
        {act}
      </OnArrival>
    ))}
    <Actor
      id={NEXT}
      route={routeThrough(
        canvas,
        stops.map(({ leg }) => leg),
      )}
      stepStops={Array.from({ length: stepCount }, () => ABSENT)}
      names={NEXT_NAMES}
    />
  </>
);

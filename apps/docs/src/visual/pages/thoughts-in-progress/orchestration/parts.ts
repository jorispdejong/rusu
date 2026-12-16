import { ABSENT, type Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { Point } from '@/figure/look/point';

export type Box = { x: number; y: number; width: number; height: number };

export type Row = { x: number; y: number; width: number };

export const USER_LABEL = 'user';
export const ASSISTANT = 'd07b';

export const ROW_STEP = 46;

const ROW_INSET = 16;
const CHILD_INSET = 18;
const ROW_MIDDLE = 20;
const WORK_INSET = 26;
const AGENT_INSET = 32;
const AGENT_DROP = 30;
const ORBIT_DROP = 9;
const ENTRY_GAP = 60;

export const rowIn = (place: Box, drop: number): Row => ({
  x: place.x + ROW_INSET,
  y: place.y + drop,
  width: place.width - ROW_INSET * 2,
});

export const rowBelow = (row: Row, count: number): Row => ({ ...row, y: row.y + count * ROW_STEP });

export const childRow = (head: Row, index: number): Row => {
  const below = rowBelow(head, index);
  return { ...below, x: below.x + CHILD_INSET, width: below.width - CHILD_INSET };
};

export const agentSpot = (box: Box): Point => ({
  x: box.x + box.width - AGENT_INSET,
  y: box.y + AGENT_DROP,
});

export const workSpot = (row: Row): Point => ({ x: row.x + row.width - WORK_INSET, y: row.y + ROW_MIDDLE });

export const routeThrough = (from: Point, stops: Point[]): Route => ({
  from,
  legs: stops.map(stop => ({ to: stop, orbit: { x: stop.x, y: stop.y + ORBIT_DROP }, tag: 'left' as const })),
});

export const routeInto = (box: Box): Route => {
  const spot = agentSpot(box);
  return routeThrough({ x: box.x - ENTRY_GAP, y: spot.y }, [spot]);
};

export const straight = (from: Point, to: Point): Bend => ({
  from,
  to,
  via: { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 },
});

export const stopsFrom = (stepCount: number, first: number): number[] =>
  Array.from({ length: stepCount }, (_, index) => (index + 1 >= first ? 0 : ABSENT));

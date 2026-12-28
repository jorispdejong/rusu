import type { Leg, Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';

import { PARTS } from './the-rule-parts';

export type Layout = {
  width: number;
  height: number;
  wall: { x: number; top: number; width: number; course: number; gap: number };
  wallCaps: Point;
  rule: Box;
  rowAt: (index: number, middle: number) => Point;
  hasNumbers: boolean;
  readerX: number;
  readerNote: Point;
  from: Point;
  exit: Point;
  tag: 'right' | 'above';
  pools: PoolSpot[];
};

export const courseTop = (layout: Layout, index: number): number =>
  layout.wall.top + index * (layout.wall.course + layout.wall.gap);

export const courseMiddle = (layout: Layout, index: number): number =>
  courseTop(layout, index) + layout.wall.course / 2;

const WIDE_TOP = 64;

export const WIDE: Layout = {
  width: 940,
  height: 440,
  wall: { x: 150, top: WIDE_TOP, width: 320, course: 46, gap: 10 },
  wallCaps: { x: 150, y: 40 },
  rule: { x: 516, y: WIDE_TOP - 54, width: 408, height: 6 * 56 + 54 + 6 },
  rowAt: (_index, middle) => ({ x: 544, y: middle + 5 }),
  hasNumbers: false,
  readerX: 112,
  readerNote: { x: 24, y: 420 },
  from: { x: 112, y: -50 },
  exit: { x: 112, y: 500 },
  tag: 'right',
  pools: [
    { at: { x: 310, y: 220 }, r: 300, colour: 'cyan', strength: 0.7 },
    { at: { x: 720, y: 220 }, r: 300, colour: 'mint', strength: 1 },
  ],
};

const TALL_SHEET_TOP = 346;

export const TALL: Layout = {
  width: 360,
  height: 610,
  wall: { x: 56, top: 52, width: 290, course: 38, gap: 6 },
  wallCaps: { x: 56, y: 32 },
  rule: { x: 12, y: TALL_SHEET_TOP, width: 336, height: 50 + 6 * 34 + 14 },
  rowAt: index => ({ x: 64, y: TALL_SHEET_TOP + 50 + 10 + index * 34 + 16 }),
  hasNumbers: true,
  readerX: 26,
  readerNote: { x: 16, y: 334 },
  from: { x: 26, y: -50 },
  exit: { x: -50, y: 300 },
  tag: 'above',
  pools: [
    { at: { x: 190, y: 170 }, r: 240, colour: 'cyan', strength: 0.7 },
    { at: { x: 180, y: 450 }, r: 220, colour: 'mint', strength: 1 },
  ],
};

export const routeOf = (layout: Layout, reach: number): Route => {
  const stops = PARTS.map((_, index) => ({ x: layout.readerX, y: courseMiddle(layout, index) }));
  const legs: Leg[] = stops.map((to, index) => {
    const from = stops[index - 1] ?? layout.from;
    return { to, via: { x: 2 * reach - layout.readerX, y: 1.5 * to.y - 0.5 * from.y } };
  });
  return { from: layout.from, legs, exit: layout.exit, exitVia: { x: layout.readerX, y: layout.exit.y - 30 } };
};

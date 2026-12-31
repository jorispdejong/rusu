import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';

export type Walled = Box & { corner: number };

export type Three = [Point, Point, Point];

export type Layout = {
  width: number;
  height: number;
  points: Three;
  stray: Three;
  search: Point[];
  otherWays: Point[];
  box: Walled;
  pathLabel: Point;
  boxLabel: Point;
  doubt: Point;
  lostNote: Point;
  pools: PoolSpot[];
};

export const WIDE: Layout = {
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
  otherWays: [
    { x: 400, y: 346 },
    { x: 640, y: 150 },
    { x: 330, y: 190 },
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

export const TALL: Layout = {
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
  otherWays: [
    { x: 280, y: 390 },
    { x: 110, y: 300 },
    { x: 262, y: 236 },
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

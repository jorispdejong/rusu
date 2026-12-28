import type { Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';

export type KeptScene = {
  width: number;
  height: number;
  program: Box;
  chip: Point;
  project: Box;
  folder: Box;
  shared: Box;
  own: Box;
  other: Box;
  otherFolder: Box;
  otherStore: Box;
  otherUser: Point;
  raiser: Route;
  pools: PoolSpot[];
};

export const WIDE: KeptScene = {
  width: 940,
  height: 540,
  program: { x: 20, y: 20, width: 290, height: 250 },
  chip: { x: 40, y: 118 },
  project: { x: 340, y: 20, width: 580, height: 250 },
  folder: { x: 360, y: 72, width: 540, height: 178 },
  shared: { x: 380, y: 122, width: 240, height: 96 },
  own: { x: 640, y: 122, width: 240, height: 96 },
  other: { x: 340, y: 300, width: 580, height: 222 },
  otherFolder: { x: 360, y: 352, width: 280, height: 150 },
  otherStore: { x: 380, y: 400, width: 240, height: 96 },
  otherUser: { x: 780, y: 410 },
  raiser: {
    from: { x: -40, y: 220 },
    legs: [{ to: { x: 160, y: 200 }, via: { x: 60, y: 240 }, tag: 'right' }],
  },
  pools: [
    { at: { x: 630, y: 150 }, r: 280, colour: 'mint' },
    { at: { x: 160, y: 140 }, r: 200, colour: 'blue' },
    { at: { x: 630, y: 370 }, r: 220, colour: 'cyan' },
  ],
};

export const TALL: KeptScene = {
  width: 360,
  height: 846,
  program: { x: 6, y: 6, width: 348, height: 150 },
  chip: { x: 24, y: 70 },
  project: { x: 6, y: 180, width: 348, height: 354 },
  folder: { x: 16, y: 226, width: 328, height: 290 },
  shared: { x: 32, y: 274, width: 296, height: 96 },
  own: { x: 32, y: 384, width: 296, height: 96 },
  other: { x: 6, y: 566, width: 348, height: 264 },
  otherFolder: { x: 16, y: 650, width: 328, height: 164 },
  otherStore: { x: 32, y: 700, width: 296, height: 96 },
  otherUser: { x: 300, y: 606 },
  raiser: {
    from: { x: 400, y: 160 },
    legs: [{ to: { x: 300, y: 130 }, via: { x: 360, y: 150 }, tag: 'below' }],
  },
  pools: [
    { at: { x: 180, y: 380 }, r: 260, colour: 'mint' },
    { at: { x: 180, y: 80 }, r: 180, colour: 'blue' },
    { at: { x: 180, y: 680 }, r: 200, colour: 'cyan' },
  ],
};

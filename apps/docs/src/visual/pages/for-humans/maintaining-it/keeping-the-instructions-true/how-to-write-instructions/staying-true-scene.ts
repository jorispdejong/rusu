import { diffHeight } from '@/figure/acts/diff-lines';
import type { Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import { SHEET_HEAD, type SheetSpot } from '@/figure/drawings/sheet-layout';
import type { Point } from '@/figure/look/point';

export const CODE_HEIGHT = SHEET_HEAD + 10 + diffHeight(2) + 12;

export type Layout = {
  width: number;
  height: number;
  sheet: SheetSpot;
  code: SheetSpot;
  codeNote: Point;
  tie: { from: Point; to: Point };
  pill: Point;
  check: Point;
  recordCaps: { at: Point; anchor: 'start' | 'middle' };
  rail: { x: number; y: number; width: number; first: number; second: number };
  commitsCaps: Point;
  route: Route;
  pools: PoolSpot[];
};

export const WIDE: Layout = {
  width: 940,
  height: 420,
  sheet: { x: 36, y: 60, width: 400 },
  code: { x: 680, y: 60, width: 240 },
  codeNote: { x: 800, y: 60 + CODE_HEIGHT + 26 },
  tie: { from: { x: 444, y: 140 }, to: { x: 672, y: 140 } },
  pill: { x: 550, y: 140 },
  check: { x: 648, y: 140 },
  recordCaps: { at: { x: 550, y: 104 }, anchor: 'middle' },
  rail: { x: 120, y: 330, width: 700, first: 170, second: 470 },
  commitsCaps: { x: 36, y: 335 },
  route: {
    from: { x: -60, y: 270 },
    legs: [
      { to: { x: 480, y: 212 }, via: { x: 300, y: 300 } },
      { to: { x: 550, y: 196 }, via: { x: 506, y: 222 } },
    ],
    exit: { x: 560, y: 480 },
    exitVia: { x: 640, y: 280 },
  },
  pools: [
    { at: { x: 236, y: 170 }, r: 280, colour: 'cyan', strength: 0.6 },
    { at: { x: 620, y: 180 }, r: 300, colour: 'mint', strength: 1 },
  ],
};

export const TALL: Layout = {
  width: 360,
  height: 640,
  sheet: { x: 8, y: 26, width: 344 },
  code: { x: 70, y: 378, width: 220 },
  codeNote: { x: 180, y: 378 + CODE_HEIGHT + 24 },
  tie: { from: { x: 180, y: 192 }, to: { x: 180, y: 370 } },
  pill: { x: 180, y: 290 },
  check: { x: 280, y: 290 },
  recordCaps: { at: { x: 194, y: 250 }, anchor: 'start' },
  rail: { x: 40, y: 580, width: 280, first: 70, second: 210 },
  commitsCaps: { x: 16, y: 552 },
  route: {
    from: { x: -50, y: 330 },
    legs: [
      { to: { x: 50, y: 290 }, via: { x: 0, y: 330 } },
      { to: { x: 304, y: 330 }, via: { x: 180, y: 360 }, tag: 'left' },
    ],
    exit: { x: 410, y: 330 },
    exitVia: { x: 350, y: 300 },
  },
  pools: [
    { at: { x: 180, y: 140 }, r: 240, colour: 'cyan', strength: 0.6 },
    { at: { x: 180, y: 420 }, r: 240, colour: 'mint', strength: 1 },
  ],
};

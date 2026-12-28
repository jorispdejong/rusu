import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type BandId = 'engine' | 'project' | 'user' | 'plans';

export type BandLayout = { box: Box; blocks: Row[]; note: Point };

export type AddsScene = {
  width: number;
  height: number;
  project: Box;
  bands: Record<BandId, BandLayout>;
  root: Point;
  pools: PoolSpot[];
};

export const WIDE: AddsScene = {
  width: 940,
  height: 400,
  project: { x: 20, y: 14, width: 900, height: 372 },
  bands: {
    plans: { box: { x: 44, y: 72, width: 560, height: 58 }, blocks: [], note: { x: 632, y: 106 } },
    user: {
      box: { x: 44, y: 152, width: 560, height: 58 },
      blocks: [{ x: 54, y: 163, width: 540 }],
      note: { x: 632, y: 186 },
    },
    project: {
      box: { x: 44, y: 232, width: 560, height: 58 },
      blocks: [
        { x: 54, y: 243, width: 173 },
        { x: 237, y: 243, width: 173 },
        { x: 420, y: 243, width: 174 },
      ],
      note: { x: 632, y: 266 },
    },
    engine: {
      box: { x: 44, y: 312, width: 560, height: 58 },
      blocks: [
        { x: 54, y: 323, width: 100 },
        { x: 164, y: 323, width: 100 },
        { x: 274, y: 323, width: 100 },
        { x: 384, y: 323, width: 100 },
        { x: 494, y: 323, width: 100 },
      ],
      note: { x: 632, y: 346 },
    },
  },
  root: { x: 324, y: 86 },
  pools: [
    { at: { x: 320, y: 200 }, r: 280, colour: 'mint' },
    { at: { x: 760, y: 240 }, r: 220, colour: 'cyan' },
    { at: { x: 240, y: 360 }, r: 160, colour: 'blue' },
  ],
};

export const TALL: AddsScene = {
  width: 360,
  height: 606,
  project: { x: 6, y: 6, width: 348, height: 594 },
  bands: {
    plans: { box: { x: 20, y: 66, width: 320, height: 58 }, blocks: [], note: { x: 38, y: 146 } },
    user: {
      box: { x: 20, y: 178, width: 320, height: 58 },
      blocks: [{ x: 30, y: 189, width: 300 }],
      note: { x: 38, y: 258 },
    },
    project: {
      box: { x: 20, y: 290, width: 320, height: 104 },
      blocks: [
        { x: 30, y: 303, width: 145 },
        { x: 185, y: 303, width: 145 },
        { x: 30, y: 347, width: 300 },
      ],
      note: { x: 38, y: 416 },
    },
    engine: {
      box: { x: 20, y: 448, width: 320, height: 104 },
      blocks: [
        { x: 30, y: 461, width: 96 },
        { x: 132, y: 461, width: 96 },
        { x: 234, y: 461, width: 96 },
        { x: 30, y: 505, width: 145 },
        { x: 185, y: 505, width: 145 },
      ],
      note: { x: 38, y: 574 },
    },
  },
  root: { x: 180, y: 80 },
  pools: [
    { at: { x: 180, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 180, y: 506 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 556 }, r: 150, colour: 'blue' },
  ],
};

import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';

import { type Box, type Row, rowBelow, rowIn, straight } from './parts';

export const FIRST_ROW = 54;

export type Spot = { box: Box; status?: Row; onSurface: Row; outcome: Row; rises: Bend };

export type Layout = {
  width: number;
  height: number;
  user: Point;
  asks: Bend;
  surface: Box;
  spots: Spot[];
  isNamingSources: boolean;
  pools: PoolSpot[];
};

const WIDE_SURFACE: Box = { x: 140, y: 16, width: 792, height: 204 };
const WIDE_WIDTH = 248;

const wideSpot = (x: number, hasStatus: boolean): Spot => {
  const box = { x, y: 306, width: WIDE_WIDTH, height: 204 };
  const column = { ...rowIn(box, 0), y: WIDE_SURFACE.y + FIRST_ROW };
  return {
    box,
    status: hasStatus ? column : undefined,
    onSurface: rowBelow(column, 1),
    outcome: rowBelow(column, 2),
    rises: straight({ x: x + WIDE_WIDTH / 2, y: 298 }, { x: x + WIDE_WIDTH / 2, y: 228 }),
  };
};

export const WIDE: Layout = {
  width: 940,
  height: 526,
  user: { x: 58, y: 106 },
  asks: straight({ x: 88, y: 106 }, { x: 132, y: 106 }),
  surface: WIDE_SURFACE,
  spots: [wideSpot(140, true), wideSpot(412, true), wideSpot(684, false)],
  isNamingSources: false,
  pools: [
    { at: { x: 540, y: 120 }, r: 270, colour: 'mint' },
    { at: { x: 420, y: 410 }, r: 240, colour: 'cyan' },
  ],
};

const TALL_SURFACE: Box = { x: 6, y: 132, width: 348, height: 348 };

const tallSpot = (y: number, height: number, item: number, status?: number): Spot => {
  const first = rowIn(TALL_SURFACE, FIRST_ROW);
  return {
    box: { x: 46, y, width: 308, height },
    status: status === undefined ? undefined : rowBelow(first, status),
    onSurface: rowBelow(first, item),
    outcome: rowBelow(first, item + 1),
    rises: { from: { x: 38, y: y + 74 }, to: { x: 24, y: 490 }, via: { x: 14, y: y + 10 } },
  };
};

export const TALL: Layout = {
  width: 360,
  height: 1156,
  user: { x: 180, y: 34 },
  asks: straight({ x: 180, y: 90 }, { x: 180, y: 124 }),
  surface: TALL_SURFACE,
  spots: [tallSpot(540, 160, 2, 0), tallSpot(718, 204, 4, 1), tallSpot(940, 204, 3)],
  isNamingSources: true,
  pools: [
    { at: { x: 180, y: 300 }, r: 250, colour: 'mint' },
    { at: { x: 200, y: 820 }, r: 250, colour: 'cyan' },
  ],
};

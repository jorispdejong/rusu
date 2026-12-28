import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export const RULE = 'Run the tests with bun test.';

export const RULE_SHEET_HEIGHT = sheetHeight({ x: 0, y: 0, width: 320 }, [{ text: RULE }]);

export type Layout = {
  width: number;
  height: number;
  entry: Point;
  project: Point;
  convention: Row;
  plan: Row;
  good: Row;
  flows: {
    toProject: Bend;
    toConvention: Bend;
    toPlan: Bend;
    planToConvention: Bend;
  };
  call: Point;
  reader: Route;
  pools: PoolSpot[];
};

export const WIDE: Layout = {
  width: 940,
  height: 480,
  entry: { x: 36, y: 196 },
  project: { x: 236, y: 70 },
  convention: { x: 560, y: 36, width: 330 },
  plan: { x: 560, y: 300, width: 330 },
  good: { x: 36, y: 334, width: 290 },
  flows: {
    toProject: { from: { x: 120, y: 196 }, to: { x: 236, y: 92 }, via: { x: 140, y: 100 } },
    toConvention: { from: { x: 395, y: 92 }, to: { x: 560, y: 80 }, via: { x: 480, y: 64 } },
    toPlan: { from: { x: 186, y: 218 }, to: { x: 560, y: 356 }, via: { x: 400, y: 300 } },
    planToConvention: { from: { x: 860, y: 300 }, to: { x: 860, y: 36 + RULE_SHEET_HEIGHT }, via: { x: 900, y: 224 } },
  },
  call: { x: 725, y: 224 },
  reader: {
    from: { x: 98, y: 520 },
    legs: [
      { to: { x: 98, y: 284 }, via: { x: 60, y: 400 } },
      { to: { x: 316, y: 150 }, via: { x: 220, y: 270 } },
      { to: { x: 526, y: 124 }, via: { x: 440, y: 150 }, tag: 'below' },
      { to: { x: 526, y: 380 }, via: { x: 470, y: 250 }, tag: 'below' },
    ],
    exit: { x: 560, y: 540 },
    exitVia: { x: 520, y: 470 },
  },
  pools: [
    { at: { x: 200, y: 160 }, r: 240, colour: 'cyan' },
    { at: { x: 725, y: 224 }, r: 260, colour: 'mint' },
  ],
};

export const TALL: Layout = {
  width: 360,
  height: 696,
  entry: { x: 24, y: 40 },
  project: { x: 186, y: 120 },
  convention: { x: 32, y: 214, width: 308 },
  plan: { x: 32, y: 400, width: 308 },
  good: { x: 32, y: 580, width: 308 },
  flows: {
    toProject: { from: { x: 100, y: 84 }, to: { x: 186, y: 142 }, via: { x: 110, y: 142 } },
    toConvention: { from: { x: 265, y: 164 }, to: { x: 265, y: 214 }, via: { x: 270, y: 190 } },
    toPlan: { from: { x: 24, y: 62 }, to: { x: 32, y: 456 }, via: { x: 2, y: 260 } },
    planToConvention: { from: { x: 316, y: 400 }, to: { x: 316, y: 214 + RULE_SHEET_HEIGHT }, via: { x: 350, y: 364 } },
  },
  call: { x: 186, y: 364 },
  reader: {
    from: { x: 60, y: 760 },
    legs: [
      { to: { x: 60, y: 116 }, via: { x: 0, y: 400 } },
      { to: { x: 150, y: 190 }, via: { x: 90, y: 180 } },
      { to: { x: 72, y: 364 }, via: { x: 150, y: 300 } },
      { to: { x: 72, y: 548 }, via: { x: 120, y: 460 } },
    ],
    exit: { x: 420, y: 548 },
    exitVia: { x: 300, y: 560 },
  },
  pools: [
    { at: { x: 120, y: 120 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 380 }, r: 240, colour: 'mint' },
  ],
};

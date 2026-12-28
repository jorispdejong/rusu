import type { Leg, Route } from '@/figure/agent/route';
import { fileWidth } from '@/figure/drawings/file-card';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { SheetSpot } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

import { DOCS, TOOL } from './none-until-story';

export type NoneUntilScene = {
  width: number;
  height: number;
  moment: SheetSpot;
  manual: SheetSpot;
  library: Box & { rows: Row[]; none: Point };
  user: Point;
  choice: Point;
  online: Box & { docs: Point & { name: string; width: number } };
  outline: Box;
  testing: Row;
  release: Row;
  fromTemplate: Bend;
  fromDocs: Bend;
  tester: Route;
  releaser: Route;
  pools: PoolSpot[];
};

const WIDE_STAND = {
  moment: { to: { x: 36, y: 49 }, tag: 'below' },
  library: { to: { x: 392, y: 86 }, tag: 'above' },
  user: { to: { x: 706, y: 226 }, tag: 'right' },
} satisfies Record<string, Leg>;

const WIDE: NoneUntilScene = {
  width: 940,
  height: 416,
  moment: { x: 64, y: 16, width: 290, isNote: true },
  manual: { x: 30, y: 104, width: 330 },
  library: {
    x: 410,
    y: 16,
    width: 210,
    height: 230,
    rows: [64, 112, 160].map(y => ({ x: 426, y, width: 178 })),
    none: { x: 428, y: 226 },
  },
  user: { x: 665, y: 226 },
  choice: { x: 619, y: 262 },
  online: { x: 700, y: 16, width: 220, height: 150, docs: { x: 722, y: 80, name: DOCS, width: fileWidth(DOCS) } },
  outline: { x: 400, y: 316, width: 520, height: 78 },
  testing: { x: 420, y: 337, width: 170 },
  release: { x: 730, y: 337, width: 170 },
  fromTemplate: { from: { x: 515, y: 246 }, to: { x: 505, y: 337 }, via: { x: 510, y: 292 } },
  fromDocs: { from: { x: 810, y: 166 }, to: { x: 815, y: 337 }, via: { x: 812, y: 250 } },
  tester: {
    from: { x: -40, y: 49 },
    legs: [WIDE_STAND.moment, WIDE_STAND.library, WIDE_STAND.user, { to: { x: 380, y: 355 }, tag: 'left' }],
  },
  releaser: {
    from: { x: -40, y: 49 },
    legs: [
      WIDE_STAND.moment,
      { to: { x: 392, y: 214 }, tag: 'above' },
      WIDE_STAND.user,
      { to: { x: 684, y: 102 }, tag: 'left' },
      { to: { x: 904, y: 300 }, tag: 'above' },
    ],
  },
  pools: [
    { at: { x: 200, y: 220 }, r: 240, colour: 'cyan' },
    { at: { x: 660, y: 340 }, r: 260, colour: 'mint' },
    { at: { x: 660, y: 120 }, r: 240, colour: 'blue' },
  ],
};

const TALL_STAND = {
  moment: { to: { x: 30, y: 45 }, tag: 'below' },
  library: { to: { x: 213, y: 352 }, tag: 'above' },
  user: { to: { x: 330, y: 300 }, tag: 'left' },
} satisfies Record<string, Leg>;

const TALL: NoneUntilScene = {
  width: 360,
  height: 656,
  moment: { x: 60, y: 12, width: 288, isNote: true },
  manual: { x: 12, y: 94, width: 336 },
  library: {
    x: 12,
    y: 300,
    width: 188,
    height: 190,
    rows: [346, 394].map(y => ({ x: 24, y, width: 164 })),
    none: { x: 26, y: 466 },
  },
  user: { x: 284, y: 330 },
  choice: { x: 238, y: 364 },
  online: { x: 212, y: 404, width: 136, height: 96, docs: { x: 220, y: 448, name: TOOL, width: 122 } },
  outline: { x: 12, y: 514, width: 336, height: 76 },
  testing: { x: 28, y: 534, width: 148 },
  release: { x: 184, y: 534, width: 148 },
  fromTemplate: { from: { x: 106, y: 490 }, to: { x: 102, y: 534 }, via: { x: 104, y: 512 } },
  fromDocs: { from: { x: 281, y: 500 }, to: { x: 258, y: 534 }, via: { x: 270, y: 517 } },
  tester: {
    from: { x: -40, y: 45 },
    legs: [TALL_STAND.moment, TALL_STAND.library, TALL_STAND.user, { to: { x: 102, y: 624 }, tag: 'right' }],
  },
  releaser: {
    from: { x: -40, y: 45 },
    legs: [
      TALL_STAND.moment,
      TALL_STAND.library,
      TALL_STAND.user,
      { to: { x: 206, y: 470 }, tag: 'below' },
      { to: { x: 258, y: 624 }, tag: 'right' },
    ],
  },
  pools: [
    { at: { x: 180, y: 180 }, r: 220, colour: 'cyan' },
    { at: { x: 180, y: 560 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 400 }, r: 200, colour: 'blue' },
  ],
};

export const NONE_UNTIL_SCENES = { wide: WIDE, tall: TALL } as const;

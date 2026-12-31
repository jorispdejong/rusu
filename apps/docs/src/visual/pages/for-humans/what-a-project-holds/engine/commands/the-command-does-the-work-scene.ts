import type { Leg } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type Scene = {
  width: number;
  height: number;
  project: Box;
  code: Point;
  folder: Box;
  manual: Row;
  plans: { outline: Box; plan: Row; written: Point; byHand: Point };
  hooks: { outline: Box; after: Row };
  program: { place: Box; cover: Point; drift: Point };
  namesCommand: Bend;
  runsCommand: Bend;
  worker: { from: Point; manual: Leg; chip: Leg; exit: Point };
};

export const WIDE: Scene = {
  width: 940,
  height: 384,
  project: { x: 20, y: 14, width: 620, height: 356 },
  code: { x: 44, y: 150 },
  folder: { x: 220, y: 40, width: 400, height: 212 },
  manual: { x: 240, y: 76, width: 360 },
  plans: {
    outline: { x: 232, y: 134, width: 376, height: 100 },
    plan: { x: 244, y: 150, width: 160 },
    written: { x: 418, y: 148 },
    byHand: { x: 510, y: 216 },
  },
  hooks: { outline: { x: 44, y: 276, width: 576, height: 72 }, after: { x: 60, y: 294, width: 264 } },
  program: { place: { x: 664, y: 14, width: 256, height: 356 }, cover: { x: 680, y: 120 }, drift: { x: 680, y: 292 } },
  namesCommand: { from: { x: 600, y: 94 }, to: { x: 680, y: 140 }, via: { x: 650, y: 100 } },
  runsCommand: { from: { x: 324, y: 312 }, to: { x: 680, y: 312 }, via: { x: 500, y: 312 } },
  worker: {
    from: { x: -40, y: 110 },
    manual: { to: { x: 150, y: 94 }, tag: 'above' },
    chip: { to: { x: 790, y: 94 }, tag: 'above' },
    exit: { x: 990, y: 60 },
  },
};

export const TALL: Scene = {
  width: 360,
  height: 688,
  program: { place: { x: 6, y: 6, width: 348, height: 160 }, cover: { x: 119, y: 58 }, drift: { x: 24, y: 110 } },
  project: { x: 6, y: 186, width: 348, height: 488 },
  hooks: { outline: { x: 18, y: 242, width: 176, height: 68 }, after: { x: 30, y: 258, width: 152 } },
  folder: { x: 14, y: 322, width: 332, height: 274 },
  manual: { x: 30, y: 364, width: 240 },
  plans: {
    outline: { x: 22, y: 420, width: 316, height: 160 },
    plan: { x: 34, y: 440, width: 292 },
    written: { x: 34, y: 494 },
    byHand: { x: 126, y: 562 },
  },
  code: { x: 24, y: 614 },
  namesCommand: { from: { x: 250, y: 364 }, to: { x: 250, y: 98 }, via: { x: 250, y: 231 } },
  runsCommand: { from: { x: 150, y: 258 }, to: { x: 150, y: 150 }, via: { x: 150, y: 204 } },
  worker: {
    from: { x: 400, y: 400 },
    manual: { to: { x: 300, y: 382 }, tag: 'above' },
    chip: { to: { x: 90, y: 78 }, tag: 'left' },
    exit: { x: -40, y: 80 },
  },
};

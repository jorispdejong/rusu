import type { Point } from '@/figure/point';
import type { Leg } from '@/figure/route';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

export type Bend = { from: Point; to: Point };

export type Scene = {
  width: number;
  height: number;
  project: Box;
  door: { outline: Box; source: Point; copy: Point; command: Point };
  folder: Box;
  rules: Row;
  reminder: Point;
  hooks: { outline: Box; start: Row; request: Row; toCopy: Bend; toRules: Bend };
  session: { x: number; y: number; width: number; caption: Point; moments: number[]; toHooks: Bend[] };
  reader: { from: Point; door: Leg; rules: Leg; exit: Point };
};

export const WIDE: Scene = {
  width: 940,
  height: 384,
  project: { x: 20, y: 14, width: 900, height: 286 },
  door: {
    outline: { x: 44, y: 72, width: 328, height: 112 },
    source: { x: 64, y: 128 },
    copy: { x: 226, y: 128 },
    command: { x: 64, y: 110 },
  },
  folder: { x: 404, y: 44, width: 492, height: 140 },
  rules: { x: 424, y: 124, width: 452 },
  reminder: { x: 424, y: 104 },
  hooks: {
    outline: { x: 44, y: 212, width: 852, height: 72 },
    start: { x: 60, y: 230, width: 296 },
    request: { x: 420, y: 230, width: 460 },
    toCopy: { from: { x: 288, y: 230 }, to: { x: 288, y: 172 } },
    toRules: { from: { x: 760, y: 230 }, to: { x: 760, y: 164 } },
  },
  session: {
    x: 44,
    y: 336,
    width: 852,
    caption: { x: 384, y: 326 },
    moments: [164, 516, 756],
    toHooks: [
      { from: { x: 208, y: 330 }, to: { x: 208, y: 266 } },
      { from: { x: 560, y: 330 }, to: { x: 560, y: 266 } },
      { from: { x: 800, y: 330 }, to: { x: 800, y: 266 } },
    ],
  },
  reader: {
    from: { x: -40, y: 196 },
    door: { to: { x: 388, y: 150 }, tag: 'below' },
    rules: { to: { x: 850, y: 92 }, tag: 'left' },
    exit: { x: 990, y: 120 },
  },
};

export const TALL: Scene = {
  width: 360,
  height: 520,
  project: { x: 6, y: 6, width: 348, height: 436 },
  door: {
    outline: { x: 18, y: 64, width: 324, height: 118 },
    source: { x: 198, y: 122 },
    copy: { x: 32, y: 122 },
    command: { x: 32, y: 104 },
  },
  folder: { x: 120, y: 198, width: 226, height: 140 },
  rules: { x: 136, y: 276, width: 180 },
  reminder: { x: 136, y: 258 },
  hooks: {
    outline: { x: 18, y: 360, width: 324, height: 70 },
    start: { x: 30, y: 376, width: 148 },
    request: { x: 190, y: 376, width: 140 },
    toCopy: { from: { x: 94, y: 376 }, to: { x: 94, y: 166 } },
    toRules: { from: { x: 262, y: 376 }, to: { x: 262, y: 316 } },
  },
  session: {
    x: 18,
    y: 480,
    width: 324,
    caption: { x: 146, y: 466 },
    moments: [60, 196, 286],
    toHooks: [
      { from: { x: 78, y: 474 }, to: { x: 78, y: 412 } },
      { from: { x: 214, y: 474 }, to: { x: 214, y: 412 } },
      { from: { x: 304, y: 474 }, to: { x: 304, y: 412 } },
    ],
  },
  reader: {
    from: { x: 400, y: 150 },
    door: { to: { x: 177, y: 144 }, tag: 'below' },
    rules: { to: { x: 332, y: 296 }, tag: 'above' },
    exit: { x: 400, y: 300 },
  },
};

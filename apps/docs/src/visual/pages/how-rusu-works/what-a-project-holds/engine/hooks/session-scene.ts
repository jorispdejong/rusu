import type { Leg } from '@/figure/agent/route';
import type { Point } from '@/figure/look/point';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

export type Bend = { from: Point; to: Point };

export type Line = { at: Point; text: string };

export type Scene = {
  width: number;
  height: number;
  project: Box;
  door: { outline: Box; source: Point; copy: Point; command: Point };
  folder: Box;
  rules: Row;
  reminder: Point;
  hooks: { outline: Box; start: Row; request: Row; toCopy: Bend; toRules: Bend };
  tools: { note: Line[]; settings: Point; codex: Point };
  session: { x: number; y: number; width: number; caption: Point; moments: number[]; toHooks: Bend[] };
  reader: { from: Point; door: Leg; rules: Leg; exit: Point };
};

export const WIDE: Scene = {
  width: 940,
  height: 452,
  project: { x: 20, y: 14, width: 900, height: 358 },
  door: {
    outline: { x: 44, y: 72, width: 328, height: 138 },
    source: { x: 64, y: 128 },
    copy: { x: 226, y: 128 },
    command: { x: 64, y: 110 },
  },
  folder: { x: 404, y: 44, width: 492, height: 166 },
  rules: { x: 424, y: 124, width: 452 },
  reminder: { x: 424, y: 104 },
  hooks: {
    outline: { x: 44, y: 236, width: 852, height: 120 },
    start: { x: 60, y: 254, width: 296 },
    request: { x: 420, y: 254, width: 460 },
    toCopy: { from: { x: 288, y: 254 }, to: { x: 288, y: 204 } },
    toRules: { from: { x: 760, y: 254 }, to: { x: 760, y: 164 } },
  },
  tools: {
    note: [{ at: { x: 60, y: 329 }, text: 'stated once per tool' }],
    settings: { x: 236, y: 302 },
    codex: { x: 588, y: 302 },
  },
  session: {
    x: 44,
    y: 408,
    width: 852,
    caption: { x: 384, y: 398 },
    moments: [164, 516, 756],
    toHooks: [
      { from: { x: 208, y: 402 }, to: { x: 208, y: 290 } },
      { from: { x: 560, y: 402 }, to: { x: 560, y: 290 } },
      { from: { x: 800, y: 402 }, to: { x: 800, y: 290 } },
    ],
  },
  reader: {
    from: { x: -40, y: 222 },
    door: { to: { x: 388, y: 150 }, tag: 'below' },
    rules: { to: { x: 850, y: 92 }, tag: 'left' },
    exit: { x: 990, y: 120 },
  },
};

export const TALL: Scene = {
  width: 360,
  height: 664,
  project: { x: 6, y: 6, width: 348, height: 558 },
  door: {
    outline: { x: 18, y: 64, width: 324, height: 140 },
    source: { x: 198, y: 122 },
    copy: { x: 32, y: 122 },
    command: { x: 32, y: 104 },
  },
  folder: { x: 120, y: 220, width: 226, height: 140 },
  rules: { x: 136, y: 298, width: 180 },
  reminder: { x: 136, y: 280 },
  hooks: {
    outline: { x: 18, y: 382, width: 324, height: 170 },
    start: { x: 30, y: 398, width: 148 },
    request: { x: 190, y: 398, width: 140 },
    toCopy: { from: { x: 94, y: 398 }, to: { x: 94, y: 198 } },
    toRules: { from: { x: 262, y: 398 }, to: { x: 262, y: 338 } },
  },
  tools: {
    note: [
      { at: { x: 238, y: 515 }, text: 'stated once' },
      { at: { x: 238, y: 533 }, text: 'per tool' },
    ],
    settings: { x: 30, y: 448 },
    codex: { x: 30, y: 498 },
  },
  session: {
    x: 18,
    y: 620,
    width: 324,
    caption: { x: 146, y: 606 },
    moments: [60, 196, 286],
    toHooks: [
      { from: { x: 78, y: 614 }, to: { x: 78, y: 556 } },
      { from: { x: 214, y: 614 }, to: { x: 214, y: 556 } },
      { from: { x: 304, y: 614 }, to: { x: 304, y: 556 } },
    ],
  },
  reader: {
    from: { x: 400, y: 150 },
    door: { to: { x: 177, y: 144 }, tag: 'below' },
    rules: { to: { x: 332, y: 318 }, tag: 'above' },
    exit: { x: 400, y: 322 },
  },
};

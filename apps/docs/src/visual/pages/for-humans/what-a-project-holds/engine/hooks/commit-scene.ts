import type { Leg } from '@/figure/agent/route';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type Line = { at: Point; text: string };

export type Scene = {
  width: number;
  height: number;
  project: Box;
  code: { refunds: Point; rules: Point };
  folder: Box;
  plans: Row;
  hook: { outline: Box; row: Row; note: Line[] };
  program: { place: Box; carried: Row; install: Point; installNote: Line[]; drift: Point };
  commit: {
    x: number;
    y: number;
    width: number;
    caption: Point;
    moments: number[];
    toHook: { from: Point; to: Point };
  };
  committer: { from: Point; commit: Leg; onward: Leg; exit: Point };
};

export const WIDE: Scene = {
  width: 940,
  height: 420,
  project: { x: 20, y: 14, width: 620, height: 318 },
  code: { refunds: { x: 44, y: 76 }, rules: { x: 44, y: 136 } },
  folder: { x: 220, y: 76, width: 400, height: 102 },
  plans: { x: 240, y: 120, width: 360 },
  hook: {
    outline: { x: 44, y: 212, width: 576, height: 106 },
    row: { x: 200, y: 230, width: 264 },
    note: [
      { at: { x: 332, y: 286 }, text: 'in the background,' },
      { at: { x: 332, y: 304 }, text: 'never holds it up' },
    ],
  },
  program: {
    place: { x: 664, y: 14, width: 256, height: 318 },
    carried: { x: 680, y: 66, width: 224 },
    install: { x: 680, y: 76 },
    installNote: [
      { at: { x: 682, y: 140 }, text: 'a git hook is not committed,' },
      { at: { x: 682, y: 158 }, text: 'so each clone installs it' },
    ],
    drift: { x: 680, y: 226 },
  },
  commit: {
    x: 44,
    y: 372,
    width: 576,
    caption: { x: 192, y: 354 },
    moments: [148, 288],
    toHook: { from: { x: 332, y: 366 }, to: { x: 332, y: 314 } },
  },
  committer: {
    from: { x: -40, y: 110 },
    commit: { to: { x: 196, y: 98 }, tag: 'below' },
    onward: { to: { x: 186, y: 158 }, tag: 'below' },
    exit: { x: -40, y: 200 },
  },
};

export const TALL: Scene = {
  width: 360,
  height: 668,
  project: { x: 6, y: 236, width: 348, height: 358 },
  code: { refunds: { x: 24, y: 288 }, rules: { x: 210, y: 288 } },
  folder: { x: 14, y: 350, width: 332, height: 102 },
  plans: { x: 30, y: 390, width: 300 },
  hook: {
    outline: { x: 18, y: 472, width: 324, height: 108 },
    row: { x: 80, y: 488, width: 200 },
    note: [
      { at: { x: 180, y: 546 }, text: 'in the background,' },
      { at: { x: 180, y: 564 }, text: 'never holds it up' },
    ],
  },
  program: {
    place: { x: 6, y: 6, width: 348, height: 214 },
    carried: { x: 24, y: 58, width: 200 },
    install: { x: 24, y: 58 },
    installNote: [
      { at: { x: 26, y: 122 }, text: 'a git hook is not committed,' },
      { at: { x: 26, y: 140 }, text: 'so each clone installs it' },
    ],
    drift: { x: 24, y: 160 },
  },
  commit: {
    x: 18,
    y: 638,
    width: 324,
    caption: { x: 66, y: 620 },
    moments: [66, 162],
    toHook: { from: { x: 180, y: 632 }, to: { x: 180, y: 584 } },
  },
  committer: {
    from: { x: 400, y: 264 },
    commit: { to: { x: 186, y: 310 }, tag: 'above' },
    onward: { to: { x: 340, y: 310 }, tag: 'above' },
    exit: { x: 400, y: 384 },
  },
};

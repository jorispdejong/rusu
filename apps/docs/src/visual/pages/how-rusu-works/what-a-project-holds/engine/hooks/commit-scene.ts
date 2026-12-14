import type { Point } from '@/figure/point';
import type { Leg } from '@/figure/route';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

export type Bend = { from: Point; to: Point };

export type Scene = {
  width: number;
  height: number;
  project: Box;
  code: { refunds: Point; rules: Point };
  folder: Box;
  projectRules: Row;
  plans: Row;
  hooks: { outline: Box; before: Row; after: Row };
  program: { place: Box; carried: Row[]; install: Point; format: Point; drift: Point };
  commit: { x: number; y: number; width: number; caption: Point; moments: number[]; toHooks: Bend[] };
  committer: { from: Point; commit: Leg; onward: Leg; exit: Point };
};

export const WIDE: Scene = {
  width: 940,
  height: 384,
  project: { x: 20, y: 14, width: 620, height: 286 },
  code: { refunds: { x: 44, y: 76 }, rules: { x: 44, y: 136 } },
  folder: { x: 220, y: 40, width: 400, height: 150 },
  projectRules: { x: 240, y: 84, width: 360 },
  plans: { x: 240, y: 132, width: 360 },
  hooks: {
    outline: { x: 44, y: 212, width: 576, height: 72 },
    before: { x: 60, y: 230, width: 264 },
    after: { x: 340, y: 230, width: 264 },
  },
  program: {
    place: { x: 664, y: 14, width: 256, height: 286 },
    carried: [
      { x: 680, y: 66, width: 224 },
      { x: 680, y: 110, width: 224 },
    ],
    install: { x: 680, y: 76 },
    format: { x: 680, y: 140 },
    drift: { x: 680, y: 204 },
  },
  commit: {
    x: 44,
    y: 336,
    width: 576,
    caption: { x: 332, y: 326 },
    moments: [148, 288, 428],
    toHooks: [
      { from: { x: 192, y: 330 }, to: { x: 192, y: 266 } },
      { from: { x: 472, y: 330 }, to: { x: 472, y: 266 } },
    ],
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
  height: 720,
  project: { x: 6, y: 272, width: 348, height: 368 },
  code: { refunds: { x: 24, y: 324 }, rules: { x: 210, y: 324 } },
  folder: { x: 14, y: 386, width: 332, height: 150 },
  projectRules: { x: 30, y: 426, width: 300 },
  plans: { x: 30, y: 474, width: 300 },
  hooks: {
    outline: { x: 18, y: 556, width: 324, height: 70 },
    before: { x: 30, y: 572, width: 148 },
    after: { x: 190, y: 572, width: 140 },
  },
  program: {
    place: { x: 6, y: 6, width: 348, height: 250 },
    carried: [
      { x: 24, y: 58, width: 148 },
      { x: 188, y: 58, width: 148 },
    ],
    install: { x: 24, y: 58 },
    format: { x: 24, y: 112 },
    drift: { x: 24, y: 166 },
  },
  commit: {
    x: 18,
    y: 680,
    width: 324,
    caption: { x: 180, y: 666 },
    moments: [66, 162, 262],
    toHooks: [
      { from: { x: 84, y: 674 }, to: { x: 84, y: 608 } },
      { from: { x: 280, y: 674 }, to: { x: 280, y: 608 } },
    ],
  },
  committer: {
    from: { x: 400, y: 300 },
    commit: { to: { x: 186, y: 346 }, tag: 'above' },
    onward: { to: { x: 340, y: 346 }, tag: 'above' },
    exit: { x: 400, y: 420 },
  },
};

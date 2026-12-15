import type { Leg } from '@/figure/agent/route';
import type { Point } from '@/figure/look/point';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

export type Bend = { from: Point; to: Point };

export type Line = { at: Point; text: string };

export type Scene = {
  width: number;
  height: number;
  project: Box;
  code: { refunds: Point; rules: Point };
  folder: Box;
  projectRules: Row;
  plans: Row;
  hooks: { outline: Box; before: Row; after: Row; beforeNote: Line[]; afterNote: Line[] };
  program: { place: Box; carried: Row[]; install: Point; installNote: Line[]; format: Point; drift: Point };
  commit: { x: number; y: number; width: number; caption: Point; moments: number[]; toHooks: Bend[] };
  committer: { from: Point; commit: Leg; onward: Leg; exit: Point };
};

export const WIDE: Scene = {
  width: 940,
  height: 420,
  project: { x: 20, y: 14, width: 620, height: 318 },
  code: { refunds: { x: 44, y: 76 }, rules: { x: 44, y: 136 } },
  folder: { x: 220, y: 40, width: 400, height: 150 },
  projectRules: { x: 240, y: 84, width: 360 },
  plans: { x: 240, y: 132, width: 360 },
  hooks: {
    outline: { x: 44, y: 212, width: 576, height: 106 },
    before: { x: 60, y: 230, width: 264 },
    after: { x: 340, y: 230, width: 264 },
    beforeNote: [
      { at: { x: 192, y: 286 }, text: 'stops if another agent' },
      { at: { x: 192, y: 304 }, text: 'changes the staging' },
    ],
    afterNote: [
      { at: { x: 472, y: 286 }, text: 'in the background,' },
      { at: { x: 472, y: 304 }, text: 'never holds it up' },
    ],
  },
  program: {
    place: { x: 664, y: 14, width: 256, height: 318 },
    carried: [
      { x: 680, y: 66, width: 224 },
      { x: 680, y: 110, width: 224 },
    ],
    install: { x: 680, y: 76 },
    installNote: [
      { at: { x: 682, y: 140 }, text: 'a git hook is not committed,' },
      { at: { x: 682, y: 158 }, text: 'so each clone installs it' },
    ],
    format: { x: 680, y: 180 },
    drift: { x: 680, y: 244 },
  },
  commit: {
    x: 44,
    y: 372,
    width: 576,
    caption: { x: 332, y: 362 },
    moments: [148, 288, 428],
    toHooks: [
      { from: { x: 192, y: 366 }, to: { x: 192, y: 314 } },
      { from: { x: 472, y: 366 }, to: { x: 472, y: 314 } },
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
  height: 770,
  project: { x: 6, y: 290, width: 348, height: 406 },
  code: { refunds: { x: 24, y: 342 }, rules: { x: 210, y: 342 } },
  folder: { x: 14, y: 404, width: 332, height: 150 },
  projectRules: { x: 30, y: 444, width: 300 },
  plans: { x: 30, y: 492, width: 300 },
  hooks: {
    outline: { x: 18, y: 574, width: 324, height: 108 },
    before: { x: 30, y: 590, width: 148 },
    after: { x: 190, y: 590, width: 140 },
    beforeNote: [
      { at: { x: 104, y: 648 }, text: 'stops if another agent' },
      { at: { x: 104, y: 666 }, text: 'changes the staging' },
    ],
    afterNote: [
      { at: { x: 260, y: 648 }, text: 'in the background,' },
      { at: { x: 260, y: 666 }, text: 'never holds it up' },
    ],
  },
  program: {
    place: { x: 6, y: 6, width: 348, height: 268 },
    carried: [
      { x: 24, y: 58, width: 148 },
      { x: 188, y: 58, width: 148 },
    ],
    install: { x: 24, y: 58 },
    installNote: [
      { at: { x: 26, y: 122 }, text: 'a git hook is not committed,' },
      { at: { x: 26, y: 140 }, text: 'so each clone installs it' },
    ],
    format: { x: 24, y: 160 },
    drift: { x: 24, y: 214 },
  },
  commit: {
    x: 18,
    y: 740,
    width: 324,
    caption: { x: 180, y: 726 },
    moments: [66, 162, 262],
    toHooks: [
      { from: { x: 84, y: 734 }, to: { x: 84, y: 686 } },
      { from: { x: 280, y: 734 }, to: { x: 280, y: 686 } },
    ],
  },
  committer: {
    from: { x: 400, y: 318 },
    commit: { to: { x: 186, y: 364 }, tag: 'above' },
    onward: { to: { x: 340, y: 364 }, tag: 'above' },
    exit: { x: 400, y: 438 },
  },
};

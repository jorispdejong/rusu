import type { Point } from '@/figure/point';
import type { PoolColour } from '@/figure/pool';
import type { Leg } from '@/figure/route';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

type Bend = { from: Point; to: Point; via: Point };

export type Note = { at: Point; anchor: 'start' | 'middle' | 'end' };

export type UserScene = {
  outline: Box;
  face: Point;
  file: Row;
  answer: Row;
  note: Note;
  asked: Bend;
  agent: { from: Point; stand: Leg };
};

export type KindsScene = {
  width: number;
  height: number;
  engine: { outline: Box; planning: Row; upkeep: Row; note: Note };
  project: { outline: Box; manual: Row; conventions: Row; need: Row; states: Bend; note: Note };
  userA: UserScene;
  userB: UserScene;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: KindsScene = {
  width: 940,
  height: 420,
  engine: {
    outline: { x: 40, y: 340, width: 860, height: 56 },
    planning: { x: 56, y: 350, width: 190 },
    upkeep: { x: 258, y: 350, width: 180 },
    note: { at: { x: 892, y: 330 }, anchor: 'end' },
  },
  project: {
    outline: { x: 40, y: 236, width: 860, height: 56 },
    manual: { x: 56, y: 246, width: 108 },
    conventions: { x: 176, y: 246, width: 124 },
    need: { x: 385, y: 246, width: 170 },
    states: { from: { x: 300, y: 264 }, to: { x: 385, y: 264 }, via: { x: 342, y: 264 } },
    note: { at: { x: 892, y: 226 }, anchor: 'end' },
  },
  userA: {
    outline: { x: 40, y: 116, width: 400, height: 64 },
    face: { x: 70, y: 148 },
    file: { x: 100, y: 130, width: 108 },
    answer: { x: 252, y: 130, width: 172 },
    note: { at: { x: 432, y: 106 }, anchor: 'end' },
    asked: { from: { x: 440, y: 246 }, to: { x: 338, y: 166 }, via: { x: 372, y: 220 } },
    agent: { from: { x: -40, y: 60 }, stand: { to: { x: 150, y: 60 }, tag: 'right' } },
  },
  userB: {
    outline: { x: 500, y: 116, width: 400, height: 64 },
    face: { x: 870, y: 148 },
    file: { x: 700, y: 130, width: 108 },
    answer: { x: 516, y: 130, width: 172 },
    note: { at: { x: 892, y: 106 }, anchor: 'end' },
    asked: { from: { x: 500, y: 246 }, to: { x: 602, y: 166 }, via: { x: 568, y: 220 } },
    agent: { from: { x: 980, y: 60 }, stand: { to: { x: 610, y: 60 }, tag: 'right' } },
  },
  pools: [
    { at: { x: 470, y: 370 }, r: 260, colour: 'blue' },
    { at: { x: 470, y: 250 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: KindsScene = {
  width: 360,
  height: 620,
  engine: {
    outline: { x: 12, y: 474, width: 336, height: 132 },
    planning: { x: 23, y: 488, width: 314 },
    upkeep: { x: 23, y: 532, width: 314 },
    note: { at: { x: 180, y: 592 }, anchor: 'middle' },
  },
  project: {
    outline: { x: 12, y: 306, width: 336, height: 132 },
    manual: { x: 23, y: 364, width: 108 },
    conventions: { x: 141, y: 364, width: 124 },
    need: { x: 95, y: 320, width: 170 },
    states: { from: { x: 203, y: 364 }, to: { x: 203, y: 356 }, via: { x: 203, y: 360 } },
    note: { at: { x: 180, y: 424 }, anchor: 'middle' },
  },
  userA: {
    outline: { x: 12, y: 84, width: 162, height: 134 },
    face: { x: 146, y: 40 },
    file: { x: 23, y: 98, width: 140 },
    answer: { x: 23, y: 142, width: 140 },
    note: { at: { x: 93, y: 204 }, anchor: 'middle' },
    asked: { from: { x: 150, y: 320 }, to: { x: 93, y: 218 }, via: { x: 104, y: 280 } },
    agent: { from: { x: -40, y: 40 }, stand: { to: { x: 40, y: 40 }, tag: 'right' } },
  },
  userB: {
    outline: { x: 186, y: 84, width: 162, height: 134 },
    face: { x: 320, y: 40 },
    file: { x: 197, y: 98, width: 140 },
    answer: { x: 197, y: 142, width: 140 },
    note: { at: { x: 267, y: 204 }, anchor: 'middle' },
    asked: { from: { x: 210, y: 320 }, to: { x: 267, y: 218 }, via: { x: 256, y: 280 } },
    agent: { from: { x: 400, y: 40 }, stand: { to: { x: 214, y: 40 }, tag: 'right' } },
  },
  pools: [
    { at: { x: 180, y: 520 }, r: 220, colour: 'blue' },
    { at: { x: 180, y: 360 }, r: 200, colour: 'cyan' },
  ],
};

export const KINDS_SCENES = { wide: WIDE, tall: TALL } as const;

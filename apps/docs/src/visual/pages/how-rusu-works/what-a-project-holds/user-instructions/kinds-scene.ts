import type { Leg } from '@/figure/agent/route';
import type { PoolColour } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';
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
  project: { outline: Box; manual: Row; conventions: Row; need: Row; design: Row; states: Bend; note: Note };
  userA: UserScene;
  userB: UserScene & { design: Row; holds: Bend };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: KindsScene = {
  width: 940,
  height: 444,
  engine: {
    outline: { x: 40, y: 364, width: 860, height: 56 },
    planning: { x: 56, y: 374, width: 190 },
    upkeep: { x: 258, y: 374, width: 180 },
    note: { at: { x: 892, y: 354 }, anchor: 'end' },
  },
  project: {
    outline: { x: 40, y: 260, width: 860, height: 56 },
    manual: { x: 56, y: 270, width: 108 },
    conventions: { x: 176, y: 270, width: 124 },
    need: { x: 385, y: 270, width: 170 },
    design: { x: 600, y: 270, width: 172 },
    states: { from: { x: 300, y: 288 }, to: { x: 385, y: 288 }, via: { x: 342, y: 288 } },
    note: { at: { x: 892, y: 250 }, anchor: 'end' },
  },
  userA: {
    outline: { x: 40, y: 96, width: 400, height: 108 },
    face: { x: 70, y: 128 },
    file: { x: 100, y: 110, width: 108 },
    answer: { x: 252, y: 110, width: 172 },
    note: { at: { x: 432, y: 86 }, anchor: 'end' },
    asked: { from: { x: 440, y: 270 }, to: { x: 380, y: 146 }, via: { x: 420, y: 230 } },
    agent: { from: { x: -40, y: 44 }, stand: { to: { x: 150, y: 44 }, tag: 'right' } },
  },
  userB: {
    outline: { x: 500, y: 96, width: 400, height: 108 },
    face: { x: 870, y: 128 },
    file: { x: 700, y: 110, width: 108 },
    answer: { x: 516, y: 110, width: 172 },
    design: { x: 600, y: 154, width: 172 },
    note: { at: { x: 892, y: 86 }, anchor: 'end' },
    asked: { from: { x: 500, y: 270 }, to: { x: 560, y: 146 }, via: { x: 520, y: 230 } },
    holds: { from: { x: 686, y: 190 }, to: { x: 686, y: 270 }, via: { x: 686, y: 230 } },
    agent: { from: { x: 980, y: 44 }, stand: { to: { x: 610, y: 44 }, tag: 'right' } },
  },
  pools: [
    { at: { x: 470, y: 390 }, r: 260, colour: 'blue' },
    { at: { x: 470, y: 270 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: KindsScene = {
  width: 360,
  height: 664,
  engine: {
    outline: { x: 12, y: 518, width: 336, height: 132 },
    planning: { x: 23, y: 532, width: 314 },
    upkeep: { x: 23, y: 576, width: 314 },
    note: { at: { x: 180, y: 636 }, anchor: 'middle' },
  },
  project: {
    outline: { x: 12, y: 350, width: 336, height: 132 },
    manual: { x: 23, y: 408, width: 108 },
    conventions: { x: 141, y: 408, width: 124 },
    need: { x: 23, y: 364, width: 150 },
    design: { x: 183, y: 364, width: 154 },
    states: { from: { x: 160, y: 408 }, to: { x: 160, y: 400 }, via: { x: 160, y: 404 } },
    note: { at: { x: 180, y: 468 }, anchor: 'middle' },
  },
  userA: {
    outline: { x: 12, y: 84, width: 162, height: 178 },
    face: { x: 146, y: 40 },
    file: { x: 23, y: 98, width: 140 },
    answer: { x: 23, y: 142, width: 140 },
    note: { at: { x: 93, y: 248 }, anchor: 'middle' },
    asked: { from: { x: 80, y: 364 }, to: { x: 93, y: 262 }, via: { x: 84, y: 314 } },
    agent: { from: { x: -40, y: 40 }, stand: { to: { x: 40, y: 40 }, tag: 'right' } },
  },
  userB: {
    outline: { x: 186, y: 84, width: 162, height: 178 },
    face: { x: 320, y: 40 },
    file: { x: 197, y: 98, width: 140 },
    answer: { x: 197, y: 142, width: 140 },
    design: { x: 197, y: 186, width: 140 },
    note: { at: { x: 197, y: 248 }, anchor: 'start' },
    asked: { from: { x: 150, y: 364 }, to: { x: 230, y: 262 }, via: { x: 170, y: 300 } },
    holds: { from: { x: 318, y: 222 }, to: { x: 318, y: 364 }, via: { x: 318, y: 293 } },
    agent: { from: { x: 400, y: 40 }, stand: { to: { x: 214, y: 40 }, tag: 'right' } },
  },
  pools: [
    { at: { x: 180, y: 564 }, r: 220, colour: 'blue' },
    { at: { x: 180, y: 404 }, r: 200, colour: 'cyan' },
  ],
};

export const KINDS_SCENES = { wide: WIDE, tall: TALL } as const;

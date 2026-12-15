import type { Leg } from '@/figure/agent/route';
import type { PoolColour } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

type Bend = { from: Point; to: Point; via: Point };

export type Note = { at: Point; anchor: 'start' | 'middle' | 'end' };

export type UserScene = {
  width: number;
  height: number;
  user: { outline: Box; face: Point; file: Row; answer: Row; note: Note };
  project: { outline: Box; testing: Row; need: Row; states: Bend; note: Note };
  asked: Bend;
  reader: { from: Point; testing: Leg; need: Leg; user: Leg; exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: UserScene = {
  width: 940,
  height: 290,
  user: {
    outline: { x: 200, y: 50, width: 540, height: 64 },
    face: { x: 230, y: 82 },
    file: { x: 260, y: 64, width: 108 },
    answer: { x: 430, y: 64, width: 172 },
    note: { at: { x: 732, y: 40 }, anchor: 'end' },
  },
  project: {
    outline: { x: 200, y: 170, width: 540, height: 56 },
    testing: { x: 216, y: 180, width: 124 },
    need: { x: 430, y: 180, width: 172 },
    states: { from: { x: 340, y: 198 }, to: { x: 430, y: 198 }, via: { x: 385, y: 198 } },
    note: { at: { x: 732, y: 160 }, anchor: 'end' },
  },
  asked: { from: { x: 516, y: 180 }, to: { x: 516, y: 100 }, via: { x: 516, y: 140 } },
  reader: {
    from: { x: -30, y: 252 },
    testing: { to: { x: 278, y: 252 }, tag: 'right' },
    need: { to: { x: 516, y: 252 }, tag: 'right' },
    user: { to: { x: 616, y: 82 }, via: { x: 680, y: 170 }, tag: 'right' },
    exit: { x: 970, y: 82 },
  },
  pools: [
    { at: { x: 470, y: 90 }, r: 220, colour: 'mint' },
    { at: { x: 470, y: 200 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: UserScene = {
  width: 360,
  height: 400,
  user: {
    outline: { x: 12, y: 70, width: 336, height: 64 },
    face: { x: 40, y: 34 },
    file: { x: 24, y: 84, width: 116 },
    answer: { x: 162, y: 84, width: 174 },
    note: { at: { x: 16, y: 158 }, anchor: 'start' },
  },
  project: {
    outline: { x: 12, y: 250, width: 336, height: 56 },
    testing: { x: 24, y: 264, width: 116 },
    need: { x: 162, y: 264, width: 174 },
    states: { from: { x: 140, y: 282 }, to: { x: 162, y: 282 }, via: { x: 151, y: 282 } },
    note: { at: { x: 16, y: 332 }, anchor: 'start' },
  },
  asked: { from: { x: 249, y: 264 }, to: { x: 249, y: 120 }, via: { x: 249, y: 192 } },
  reader: {
    from: { x: -30, y: 364 },
    testing: { to: { x: 82, y: 364 }, tag: 'right' },
    need: { to: { x: 249, y: 334 }, tag: 'right' },
    user: { to: { x: 249, y: 44 }, via: { x: 352, y: 190 }, tag: 'right' },
    exit: { x: 390, y: 44 },
  },
  pools: [
    { at: { x: 180, y: 100 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 280 }, r: 200, colour: 'cyan' },
  ],
};

export const USER_SCENES = { wide: WIDE, tall: TALL } as const;

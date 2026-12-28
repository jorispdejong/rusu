import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';
import { cardBox } from '@/visual/pages/for-humans/parts';

export const QUESTION = 'q-7f3a';

const CARD = cardBox({ x: 0, y: 0 }, QUESTION);

const KIND_ROWS = ['a kind of decision,', 'not a list of cases'];

export type Note = { at: Point; rows: string[]; anchor: 'start' | 'middle' | 'end' };

export type Crossroad = { at: Point; taken: 'up' | 'down'; note: Note };

export type Layout = {
  width: number;
  height: number;
  fieldCaps: Point;
  crossroads: Crossroad[];
  choice: Crossroad & { toast: Point };
  boundary: { at: Point; length: number; isAcross: boolean };
  boundaryCaps: { at: Point; anchor: 'start' | 'end' };
  boundaryNote: Note;
  card: Point;
  cardNote: Note;
  user: Point;
  answer: Bend;
  answerNote: Note;
  toasts: Point[];
  worker: Route;
  later: Route;
  pools: PoolSpot[];
};

const WIDE_CARD = { x: 600, y: 300 };

const WIDE_DOCK = { x: WIDE_CARD.x - CARD.width / 2 - 26, y: WIDE_CARD.y + CARD.height / 2 };

export const WIDE: Layout = {
  width: 940,
  height: 440,
  fieldCaps: { x: 36, y: 40 },
  crossroads: [
    {
      at: { x: 120, y: 200 },
      taken: 'up',
      note: { at: { x: 120, y: 160 }, rows: ['one module or several?'], anchor: 'middle' },
    },
    {
      at: { x: 300, y: 150 },
      taken: 'down',
      note: { at: { x: 300, y: 110 }, rows: ['how a folder is restructured'], anchor: 'middle' },
    },
  ],
  choice: {
    at: { x: 500, y: 196 },
    note: { at: { x: 500, y: 150 }, rows: ['two directions', 'that truly diverge'], anchor: 'middle' },
    taken: 'down',
    toast: { x: 556, y: 250 },
  },
  boundary: { at: { x: 600, y: 32 }, length: 370, isAcross: false },
  boundaryCaps: { at: { x: 616, y: 52 }, anchor: 'start' },
  boundaryNote: { at: { x: 616, y: 76 }, rows: KIND_ROWS, anchor: 'start' },
  card: WIDE_CARD,
  cardNote: {
    at: { x: WIDE_CARD.x, y: WIDE_CARD.y + CARD.height + 24 },
    rows: ['holds the question, blocks the work'],
    anchor: 'middle',
  },
  user: { x: 836, y: 190 },
  answer: {
    from: { x: 820, y: 214 },
    to: { x: WIDE_CARD.x + CARD.width / 2 + 10, y: WIDE_CARD.y + CARD.height / 2 },
    via: { x: 820, y: 322 },
  },
  answerNote: { at: { x: 836, y: 350 }, rows: ['the answer'], anchor: 'middle' },
  toasts: [
    { x: 120, y: 262 },
    { x: 300, y: 222 },
  ],
  worker: {
    from: { x: -60, y: 220 },
    legs: [
      { to: { x: 120, y: 200 }, via: { x: 40, y: 220 } },
      { to: { x: 300, y: 150 }, via: { x: 200, y: 110 } },
      { to: { x: 500, y: 196 }, via: { x: 400, y: 240 } },
      { to: WIDE_DOCK, via: { x: 470, y: 300 } },
    ],
    exit: { x: -60, y: 380 },
    exitVia: { x: 300, y: 400 },
  },
  later: {
    from: { x: -60, y: 400 },
    legs: [
      { to: WIDE_DOCK, via: { x: 260, y: 400 } },
      { to: { x: 500, y: 196 }, via: { x: 430, y: 270 } },
      { to: { x: 546, y: 230 }, via: { x: 520, y: 222 } },
    ],
  },
  pools: [
    { at: { x: 290, y: 220 }, r: 330, colour: 'mint', strength: 1 },
    { at: { x: 820, y: 220 }, r: 190, colour: 'blue', strength: 0.22 },
  ],
};

const TALL_CARD = { x: 236, y: 500 };

const TALL_DOCK = { x: TALL_CARD.x - CARD.width / 2 - 24, y: TALL_CARD.y + CARD.height / 2 };

export const TALL: Layout = {
  width: 360,
  height: 790,
  fieldCaps: { x: 16, y: 30 },
  crossroads: [
    {
      at: { x: 90, y: 110 },
      taken: 'down',
      note: { at: { x: 116, y: 104 }, rows: ['one module or several?'], anchor: 'start' },
    },
    {
      at: { x: 250, y: 230 },
      taken: 'up',
      note: { at: { x: 226, y: 224 }, rows: ['how a folder', 'is restructured'], anchor: 'end' },
    },
  ],
  choice: {
    at: { x: 110, y: 360 },
    note: { at: { x: 136, y: 354 }, rows: ['two directions', 'that truly diverge'], anchor: 'start' },
    taken: 'up',
    toast: { x: 84, y: 428 },
  },
  boundary: { at: { x: 4, y: 522 }, length: 352, isAcross: true },
  boundaryCaps: { at: { x: 344, y: 424 }, anchor: 'end' },
  boundaryNote: { at: { x: 344, y: 446 }, rows: KIND_ROWS, anchor: 'end' },
  card: TALL_CARD,
  cardNote: { at: { x: 16, y: 560 }, rows: ['holds the question,', 'blocks the work'], anchor: 'start' },
  user: { x: 236, y: 698 },
  answer: {
    from: { x: 236, y: 670 },
    to: { x: TALL_CARD.x, y: TALL_CARD.y + CARD.height + 10 },
    via: { x: 300, y: 620 },
  },
  answerNote: { at: { x: 214, y: 626 }, rows: ['the answer'], anchor: 'end' },
  toasts: [
    { x: 90, y: 182 },
    { x: 250, y: 302 },
  ],
  worker: {
    from: { x: 40, y: -50 },
    legs: [
      { to: { x: 90, y: 110 }, via: { x: 40, y: 40 } },
      { to: { x: 250, y: 230 }, via: { x: 250, y: 130 } },
      { to: { x: 110, y: 360 }, via: { x: 230, y: 350 }, tag: 'left' },
      { to: TALL_DOCK, via: { x: 60, y: 440 } },
    ],
    exit: { x: -50, y: 450 },
    exitVia: { x: 60, y: 500 },
  },
  later: {
    from: { x: -50, y: 470 },
    legs: [
      { to: TALL_DOCK, via: { x: 40, y: 510 } },
      { to: { x: 110, y: 360 }, via: { x: 160, y: 420 }, tag: 'left' },
      { to: { x: 76, y: 406 }, via: { x: 84, y: 378 } },
    ],
  },
  pools: [
    { at: { x: 180, y: 230 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 236, y: 700 }, r: 150, colour: 'blue', strength: 0.22 },
  ],
};

import type { Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Point } from '@/figure/look/point';

export type ProjectFile = { name: string; careless: string; careful: string; parent: number; generation: number };

export const FILES: ProjectFile[] = [
  { name: 'users.ts', careless: 'user: any', careful: 'user: User', parent: -1, generation: 0 },
  { name: 'orders.ts', careless: 'order: any', careful: 'order: Order', parent: 0, generation: 1 },
  { name: 'carts.ts', careless: 'cart: any', careful: 'cart: Cart', parent: 0, generation: 1 },
  { name: 'items.ts', careless: 'item: any', careful: 'item: Item', parent: 1, generation: 2 },
  { name: 'taxes.ts', careless: 'tax: any', careful: 'tax: Tax', parent: 1, generation: 2 },
  { name: 'promos.ts', careless: 'promo: any', careful: 'promo: Promo', parent: 2, generation: 2 },
  { name: 'bills.ts', careless: 'bill: any', careful: 'bill: Bill', parent: 2, generation: 2 },
];

export const SHEET_HEIGHT = sheetHeight({ x: 0, y: 0, width: 200 }, [{ text: 'user: any', kind: 'mono' }]);

const MARK_INSET = 24;

const MARK_DROP = 26;

type Link = { from: Point; to: Point; via?: Point };

export type CountPlace = Point & { anchor: 'start' | 'middle' };

export type Layout = {
  width: number;
  height: number;
  sheetWidth: number;
  files: Point[];
  flows: Link[];
  captions: Array<{ at: Point; text: string; step: number }>;
  count: CountPlace;
  writer: Route;
  pools: PoolSpot[];
};

const WIDE_SHEET = 196;

const WIDE_FILES: Point[] = [
  { x: 40, y: 230 },
  { x: 372, y: 117 },
  { x: 372, y: 343 },
  { x: 704, y: 64 },
  { x: 704, y: 170 },
  { x: 704, y: 290 },
  { x: 704, y: 396 },
];

const sideways = (files: Point[], width: number) =>
  FILES.slice(1).map(file => {
    const parent = files[file.parent] ?? { x: 0, y: 0 };
    const child = files[FILES.indexOf(file)] ?? { x: 0, y: 0 };
    const from = { x: parent.x + width, y: parent.y + SHEET_HEIGHT / 2 };
    const to = { x: child.x, y: child.y + SHEET_HEIGHT / 2 };
    return { from, to, via: { x: from.x + (to.x - from.x) * 0.55, y: to.y } };
  });

export const WIDE: Layout = {
  width: 940,
  height: 500,
  sheetWidth: WIDE_SHEET,
  files: WIDE_FILES,
  flows: sideways(WIDE_FILES, WIDE_SHEET),
  captions: [
    { at: { x: 40, y: 212 }, text: 'the precedent', step: 1 },
    { at: { x: 372, y: 99 }, text: 'copies', step: 2 },
    { at: { x: 704, y: 46 }, text: 'copies of copies', step: 3 },
  ],
  count: { x: 40, y: 92, anchor: 'start' },
  writer: {
    from: { x: 138, y: 540 },
    legs: [
      { to: { x: 138, y: 362 }, via: { x: 120, y: 450 } },
      { to: { x: 304, y: 278 }, via: { x: 250, y: 370 } },
      { to: { x: 636, y: 278 }, via: { x: 470, y: 300 } },
    ],
    exit: { x: 636, y: 560 },
    exitVia: { x: 650, y: 420 },
  },
  pools: [
    { at: { x: 138, y: 278 }, r: 240, colour: 'mint' },
    { at: { x: 560, y: 250 }, r: 300, colour: 'cyan' },
  ],
};

const TALL_SHEET = 156;

const TALL_FILES: Point[] = [
  { x: 102, y: 56 },
  { x: 20, y: 210 },
  { x: 184, y: 210 },
  { x: 20, y: 366 },
  { x: 20, y: 488 },
  { x: 184, y: 366 },
  { x: 184, y: 488 },
];

const below = (parent: Point, child: Point, shift: number) => ({
  from: { x: parent.x + TALL_SHEET / 2 + shift, y: parent.y + SHEET_HEIGHT },
  to: { x: child.x + TALL_SHEET / 2, y: child.y },
});

const around = (parent: Point, child: Point, edge: number) => {
  const side = edge < parent.x ? parent.x : parent.x + TALL_SHEET;
  return {
    from: { x: side, y: parent.y + SHEET_HEIGHT * 0.7 },
    to: { x: side, y: child.y + SHEET_HEIGHT / 2 },
    via: { x: edge, y: (parent.y + child.y + SHEET_HEIGHT) / 2 + 20 },
  };
};

const tallFile = (index: number): Point => TALL_FILES[index] ?? { x: 0, y: 0 };

export const TALL: Layout = {
  width: 360,
  height: 690,
  sheetWidth: TALL_SHEET,
  files: TALL_FILES,
  flows: [
    below(tallFile(0), tallFile(1), -30),
    below(tallFile(0), tallFile(2), 30),
    below(tallFile(1), tallFile(3), 0),
    around(tallFile(1), tallFile(4), 6),
    below(tallFile(2), tallFile(5), 0),
    around(tallFile(2), tallFile(6), 354),
  ],
  captions: [],
  count: { x: 180, y: 632, anchor: 'middle' },
  writer: {
    from: { x: 60, y: 740 },
    legs: [
      { to: { x: 62, y: 104 }, via: { x: 12, y: 300 }, tag: 'above' },
      { to: { x: 180, y: 181 }, via: { x: 120, y: 190 } },
      { to: { x: 180, y: 336 }, via: { x: 200, y: 260 } },
    ],
    exit: { x: 420, y: 336 },
    exitVia: { x: 300, y: 330 },
  },
  pools: [
    { at: { x: 180, y: 104 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 430 }, r: 260, colour: 'cyan' },
  ],
};

export const markOf = (layout: Layout, index: number): Point => {
  const at = layout.files[index] ?? { x: 0, y: 0 };
  return { x: at.x + layout.sheetWidth - MARK_INSET, y: at.y + MARK_DROP };
};

type Copy = { file: ProjectFile; at: Point; parent: Point; flow: Link; mark: Point; order: number };

export const copiesOf = (layout: Layout, generation: number): Copy[] =>
  FILES.flatMap((file, index) => {
    const at = layout.files[index];
    const parent = layout.files[file.parent];
    const flow = layout.flows[index - 1];
    if (file.generation !== generation || !at || !parent || !flow) return [];
    return [{ file, at, parent, flow, mark: markOf(layout, index), order: index }];
  });

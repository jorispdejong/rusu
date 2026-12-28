import type { Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import { SHEET_HEAD, type SheetSpot } from '@/figure/drawings/sheet-layout';
import type { Box } from '@/figure/look/point';

const SLOT_HEIGHT = 39;
const SLOT_INSET = 16;
const SLOT_GAP = 10;
const SHEET_FOOT = 14;
const HOME_HEIGHT = SHEET_HEAD + SLOT_GAP + SLOT_HEIGHT + SHEET_FOOT;
export const READER_DROP = 26;

export type EveryLineScene = {
  width: number;
  height: number;
  note: SheetSpot;
  homes: Box[];
  writer: Route;
  readers: Route[];
  pools: PoolSpot[];
};

const homeBox = (x: number, y: number, width: number): Box => ({ x, y, width, height: HOME_HEIGHT });

export const slotOf = (home: Box): Box => ({
  x: home.x + SLOT_INSET,
  y: home.y + SHEET_HEAD + SLOT_GAP,
  width: home.width - SLOT_INSET * 2,
  height: SLOT_HEIGHT,
});

const WIDE_HOME_Y = 204;
const WIDE_READER_Y = WIDE_HOME_Y - 30;

const WIDE: EveryLineScene = {
  width: 940,
  height: WIDE_HOME_Y + HOME_HEIGHT + READER_DROP + 22,
  note: { x: 320, y: 16, width: 300, isNote: true },
  homes: [30, 340, 650].map(x => homeBox(x, WIDE_HOME_Y, 260)),
  writer: { from: { x: -40, y: 60 }, legs: [{ to: { x: 290, y: 52 }, tag: 'left' }] },
  readers: [
    {
      from: { x: -40, y: WIDE_READER_Y },
      legs: [
        { to: { x: 110, y: WIDE_READER_Y }, tag: 'above' },
        { to: { x: 470, y: WIDE_READER_Y }, tag: 'above' },
      ],
      exit: { x: 200, y: -40 },
      exitVia: { x: 300, y: 160 },
    },
    {
      from: { x: -40, y: WIDE_READER_Y },
      legs: [
        { to: { x: 210, y: WIDE_READER_Y }, tag: 'above' },
        { to: { x: 780, y: WIDE_READER_Y }, tag: 'above' },
      ],
      exit: { x: 990, y: WIDE_READER_Y },
    },
  ],
  pools: [
    { at: { x: 470, y: 90 }, r: 200, colour: 'mint' },
    { at: { x: 470, y: 280 }, r: 300, colour: 'cyan' },
  ],
};

const TALL_HOME_TOP = 168;
const TALL_HOME_STRIDE = HOME_HEIGHT + READER_DROP + 30;

const TALL: EveryLineScene = {
  width: 360,
  height: TALL_HOME_TOP + TALL_HOME_STRIDE * 3 - 12,
  note: { x: 60, y: 14, width: 288, isNote: true },
  homes: [0, 1, 2].map(order => homeBox(12, TALL_HOME_TOP + order * TALL_HOME_STRIDE, 336)),
  writer: { from: { x: -40, y: 120 }, legs: [{ to: { x: 30, y: 44 }, tag: 'below' }] },
  readers: [1, 2].map(home => ({
    from: { x: 400, y: TALL_HOME_TOP - 18 },
    legs: [
      { to: { x: home === 1 ? 326 : 270, y: TALL_HOME_TOP - 18 }, tag: 'left' as const },
      { to: { x: 326, y: TALL_HOME_TOP - 18 + home * TALL_HOME_STRIDE }, tag: 'left' as const },
    ],
    exit: { x: 400, y: TALL_HOME_TOP + 40 + home * TALL_HOME_STRIDE },
  })),
  pools: [
    { at: { x: 180, y: 110 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 480 }, r: 300, colour: 'cyan' },
  ],
};

export const EVERY_LINE_SCENES = { wide: WIDE, tall: TALL } as const;

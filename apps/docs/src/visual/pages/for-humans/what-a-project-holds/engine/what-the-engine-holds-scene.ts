import type { Leg } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type Scene = {
  width: number;
  height: number;
  project: Box;
  door: { outline: Box; card: Point };
  hook: { outline: Box; row: Row };
  folder: Box;
  manuals: { outline: Box; rows: Row[]; toCommands: Bend };
  commands: { place: Box; chips: Point[] };
  reader: { from: Point; door: Leg; manual: Leg; command: Leg; exit: Point };
};

export const WIDE: Scene = {
  width: 940,
  height: 444,
  project: { x: 20, y: 14, width: 640, height: 416 },
  door: { outline: { x: 40, y: 70, width: 148, height: 68 }, card: { x: 52, y: 82 } },
  hook: { outline: { x: 40, y: 324, width: 170, height: 60 }, row: { x: 48, y: 336, width: 154 } },
  folder: { x: 230, y: 70, width: 410, height: 314 },
  manuals: {
    outline: { x: 250, y: 170, width: 370, height: 194 },
    rows: [
      { x: 262, y: 184, width: 168 },
      { x: 440, y: 184, width: 168 },
      { x: 262, y: 228, width: 168 },
      { x: 440, y: 228, width: 168 },
      { x: 262, y: 272, width: 168 },
      { x: 440, y: 272, width: 168 },
      { x: 262, y: 316, width: 168 },
      { x: 440, y: 316, width: 168 },
    ],
    toCommands: { from: { x: 620, y: 268 }, to: { x: 690, y: 222 }, via: { x: 656, y: 262 } },
  },
  commands: {
    place: { x: 690, y: 70, width: 230, height: 314 },
    chips: [
      { x: 706, y: 128 },
      { x: 706, y: 178 },
      { x: 706, y: 228 },
    ],
  },
  reader: {
    from: { x: -40, y: 159 },
    door: { to: { x: 100, y: 159 }, tag: 'right' },
    manual: { to: { x: 330, y: 132 }, tag: 'right' },
    command: { to: { x: 805, y: 300 }, tag: 'right' },
    exit: { x: 990, y: 404 },
  },
};

export const TALL: Scene = {
  width: 360,
  height: 854,
  project: { x: 6, y: 6, width: 348, height: 634 },
  door: { outline: { x: 20, y: 60, width: 148, height: 68 }, card: { x: 32, y: 72 } },
  hook: { outline: { x: 196, y: 60, width: 150, height: 68 }, row: { x: 204, y: 76, width: 134 } },
  folder: { x: 14, y: 192, width: 332, height: 434 },
  manuals: {
    outline: { x: 26, y: 254, width: 308, height: 358 },
    rows: [
      { x: 34, y: 268, width: 292 },
      { x: 34, y: 310, width: 292 },
      { x: 34, y: 352, width: 292 },
      { x: 34, y: 394, width: 292 },
      { x: 34, y: 436, width: 292 },
      { x: 34, y: 478, width: 292 },
      { x: 34, y: 520, width: 292 },
      { x: 34, y: 562, width: 292 },
    ],
    toCommands: { from: { x: 180, y: 612 }, to: { x: 180, y: 652 }, via: { x: 180, y: 632 } },
  },
  commands: {
    place: { x: 6, y: 652, width: 348, height: 192 },
    chips: [
      { x: 24, y: 698 },
      { x: 24, y: 744 },
      { x: 24, y: 790 },
    ],
  },
  reader: {
    from: { x: -40, y: 146 },
    door: { to: { x: 60, y: 146 }, tag: 'right' },
    manual: { to: { x: 180, y: 236 }, tag: 'right' },
    command: { to: { x: 270, y: 718 }, tag: 'right' },
    exit: { x: 400, y: 836 },
  },
};

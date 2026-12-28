import type { Leg } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

type Linked = { row: Row; link: Bend; moment: Point };

export type Limb = Linked & { children: Linked[] };

export type Scene = {
  width: number;
  height: number;
  door: Point;
  planning: Limb;
  upkeep: Limb;
  reader: { from: Point; door: Leg; planning: Leg; closeOut: Leg; exit: Point };
};

const wideChild = (y: number, parent: Point): Linked => ({
  row: { x: 500, y, width: 196 },
  link: { from: parent, to: { x: 500, y: y + 18 }, via: { x: 450, y: y + 18 } },
  moment: { x: 710, y: y + 23 },
});

const WIDE_PLANNING_EDGE = { x: 400, y: 100 };
const WIDE_UPKEEP_EDGE = { x: 400, y: 290 };

export const WIDE: Scene = {
  width: 940,
  height: 360,
  door: { x: 30, y: 168 },
  planning: {
    row: { x: 220, y: 82, width: 180 },
    link: { from: { x: 160, y: 180 }, to: { x: 220, y: 100 }, via: { x: 190, y: 104 } },
    moment: { x: 224, y: 138 },
    children: [34, 78, 122, 166].map(y => wideChild(y, WIDE_PLANNING_EDGE)),
  },
  upkeep: {
    row: { x: 220, y: 272, width: 180 },
    link: { from: { x: 160, y: 200 }, to: { x: 220, y: 290 }, via: { x: 190, y: 286 } },
    moment: { x: 224, y: 330 },
    children: [250, 294].map(y => wideChild(y, WIDE_UPKEEP_EDGE)),
  },
  reader: {
    from: { x: -40, y: 250 },
    door: { to: { x: 96, y: 246 }, tag: 'right' },
    planning: { to: { x: 310, y: 46 }, tag: 'right' },
    closeOut: { to: { x: 476, y: 196 }, tag: 'left' },
    exit: { x: 990, y: 210 },
  },
};

const tallChild = (y: number, parent: Point): Linked => ({
  row: { x: 56, y, width: 240 },
  link: { from: parent, to: { x: 56, y: y + 18 }, via: { x: parent.x, y: y + 18 } },
  moment: { x: 70, y: y + 56 },
});

const TALL_PLANNING_EDGE = { x: 36, y: 172 };
const TALL_UPKEEP_EDGE = { x: 36, y: 538 };

export const TALL: Scene = {
  width: 360,
  height: 688,
  door: { x: 20, y: 46 },
  planning: {
    row: { x: 20, y: 136, width: 220 },
    link: { from: { x: 60, y: 90 }, to: { x: 60, y: 136 }, via: { x: 60, y: 113 } },
    moment: { x: 74, y: 120 },
    children: [190, 258, 326, 394].map(y => tallChild(y, TALL_PLANNING_EDGE)),
  },
  upkeep: {
    row: { x: 20, y: 502, width: 220 },
    link: { from: { x: 20, y: 72 }, to: { x: 20, y: 520 }, via: { x: -10, y: 296 } },
    moment: { x: 24, y: 490 },
    children: [556, 624].map(y => tallChild(y, TALL_UPKEEP_EDGE)),
  },
  reader: {
    from: { x: 400, y: 30 },
    door: { to: { x: 190, y: 30 }, tag: 'right' },
    planning: { to: { x: 270, y: 154 }, tag: 'right' },
    closeOut: { to: { x: 318, y: 344 }, tag: 'below' },
    exit: { x: 400, y: 620 },
  },
};

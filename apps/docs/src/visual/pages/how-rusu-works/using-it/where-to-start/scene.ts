import type { Leg } from '@/figure/agent/route';
import type { PoolColour } from '@/figure/drawings/pool';
import type { Point } from '@/figure/look/point';
import type { ExamplePlanId, ExampleWorkLayout } from '@/visual/pages/how-rusu-works/example';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

export type Bend = { from: Point; to: Point; via: Point };

export type Scene = {
  width: number;
  height: number;
  project: Box;
  work: ExampleWorkLayout & { box: Box };
  door: { outline: Box; card: Point };
  folder: Box;
  yours: { outline: Box; user: Row };
  ours: { outline: Box; project: Row; conventions: Row; way: Bend };
  engine: { outline: Box; upkeep: Row; planning: Row };
  plans: { outline: Box; tree: Record<ExamplePlanId, Point> };
  flows: { doorToUser: Bend; doorToOurs: Bend; doorToPlanning: Bend; planningToPlans: Bend; plansToWork: Bend };
  reader: { from: Point; door: Leg; planning: Leg; ours: Leg; user: Leg; exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Scene = {
  width: 940,
  height: 484,
  project: { x: 20, y: 14, width: 900, height: 456 },
  work: {
    box: { x: 392, y: 24, width: 512, height: 64 },
    groups: {
      website: { x: 402, y: 34, width: 271, height: 44 },
      payments: { x: 685, y: 34, width: 188, height: 44 },
    },
    chips: { signIn: { x: 489, y: 41 }, account: { x: 580, y: 41 }, refunds: { x: 780, y: 41 } },
  },
  door: { outline: { x: 36, y: 262, width: 148, height: 68 }, card: { x: 48, y: 274 } },
  folder: { x: 216, y: 104, width: 688, height: 350 },
  yours: { outline: { x: 236, y: 176, width: 260, height: 56 }, user: { x: 244, y: 186, width: 108 } },
  ours: {
    outline: { x: 236, y: 256, width: 260, height: 56 },
    project: { x: 244, y: 266, width: 108 },
    conventions: { x: 380, y: 266, width: 108 },
    way: { from: { x: 352, y: 284 }, to: { x: 380, y: 284 }, via: { x: 366, y: 284 } },
  },
  engine: {
    outline: { x: 236, y: 336, width: 260, height: 100 },
    upkeep: { x: 244, y: 346, width: 244 },
    planning: { x: 244, y: 390, width: 244 },
  },
  plans: {
    outline: { x: 590, y: 216, width: 300, height: 186 },
    tree: {
      root: { x: 740, y: 242 },
      website: { x: 687, y: 292 },
      payments: { x: 838, y: 292 },
      signIn: { x: 638, y: 342 },
      account: { x: 736, y: 342 },
      refunds: { x: 838, y: 342 },
    },
  },
  flows: {
    doorToUser: { from: { x: 184, y: 280 }, to: { x: 236, y: 204 }, via: { x: 204, y: 212 } },
    doorToOurs: { from: { x: 184, y: 296 }, to: { x: 236, y: 284 }, via: { x: 210, y: 286 } },
    doorToPlanning: { from: { x: 184, y: 312 }, to: { x: 236, y: 408 }, via: { x: 206, y: 398 } },
    planningToPlans: { from: { x: 496, y: 408 }, to: { x: 590, y: 380 }, via: { x: 543, y: 404 } },
    plansToWork: { from: { x: 770, y: 216 }, to: { x: 770, y: 88 }, via: { x: 770, y: 152 } },
  },
  reader: {
    from: { x: -40, y: 420 },
    door: { to: { x: 110, y: 356 }, tag: 'right' },
    planning: { to: { x: 530, y: 362 }, tag: 'right' },
    ours: { to: { x: 530, y: 284 }, tag: 'right' },
    user: { to: { x: 530, y: 204 }, tag: 'right' },
    exit: { x: 990, y: 56 },
  },
  pools: [
    { at: { x: 360, y: 290 }, r: 280, colour: 'mint' },
    { at: { x: 660, y: 70 }, r: 190, colour: 'cyan' },
    { at: { x: 110, y: 300 }, r: 170, colour: 'blue' },
  ],
};

const TALL: Scene = {
  width: 360,
  height: 822,
  project: { x: 6, y: 6, width: 348, height: 810 },
  work: {
    box: { x: 16, y: 686, width: 328, height: 116 },
    groups: {
      website: { x: 26, y: 696, width: 308, height: 44 },
      payments: { x: 26, y: 748, width: 308, height: 44 },
    },
    chips: { signIn: { x: 122, y: 703 }, account: { x: 213, y: 703 }, refunds: { x: 122, y: 755 } },
  },
  door: { outline: { x: 106, y: 56, width: 148, height: 68 }, card: { x: 118, y: 68 } },
  folder: { x: 14, y: 140, width: 332, height: 524 },
  yours: { outline: { x: 62, y: 200, width: 260, height: 56 }, user: { x: 70, y: 210, width: 108 } },
  ours: {
    outline: { x: 62, y: 280, width: 260, height: 56 },
    project: { x: 70, y: 290, width: 108 },
    conventions: { x: 206, y: 290, width: 108 },
    way: { from: { x: 178, y: 308 }, to: { x: 206, y: 308 }, via: { x: 192, y: 308 } },
  },
  engine: {
    outline: { x: 62, y: 360, width: 260, height: 100 },
    upkeep: { x: 70, y: 370, width: 244 },
    planning: { x: 70, y: 414, width: 244 },
  },
  plans: {
    outline: { x: 30, y: 490, width: 300, height: 160 },
    tree: {
      root: { x: 180, y: 510 },
      website: { x: 127, y: 558 },
      payments: { x: 278, y: 558 },
      signIn: { x: 78, y: 606 },
      account: { x: 176, y: 606 },
      refunds: { x: 278, y: 606 },
    },
  },
  flows: {
    doorToUser: { from: { x: 254, y: 88 }, to: { x: 322, y: 228 }, via: { x: 340, y: 140 } },
    doorToOurs: { from: { x: 254, y: 100 }, to: { x: 322, y: 308 }, via: { x: 366, y: 190 } },
    doorToPlanning: { from: { x: 254, y: 112 }, to: { x: 322, y: 432 }, via: { x: 390, y: 260 } },
    planningToPlans: { from: { x: 250, y: 460 }, to: { x: 250, y: 490 }, via: { x: 250, y: 475 } },
    plansToWork: { from: { x: 250, y: 650 }, to: { x: 250, y: 686 }, via: { x: 250, y: 668 } },
  },
  reader: {
    from: { x: -40, y: 90 },
    door: { to: { x: 88, y: 90 }, tag: 'left' },
    planning: { to: { x: 40, y: 406 }, tag: 'below' },
    ours: { to: { x: 40, y: 304 }, tag: 'below' },
    user: { to: { x: 40, y: 224 }, tag: 'below' },
    exit: { x: 400, y: 770 },
  },
  pools: [
    { at: { x: 180, y: 400 }, r: 300, colour: 'mint' },
    { at: { x: 180, y: 740 }, r: 170, colour: 'cyan' },
    { at: { x: 180, y: 90 }, r: 160, colour: 'blue' },
  ],
};

export const SCENES = { wide: WIDE, tall: TALL } as const;

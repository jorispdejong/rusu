import type { Leg } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import type { ExamplePlanId, ExampleWorkLayout } from '@/visual/pages/for-humans/example';
import type { Row } from '@/visual/pages/for-humans/parts';

export type Scene = {
  width: number;
  height: number;
  project: Box;
  work: ExampleWorkLayout & { box: Box };
  door: { outline: Box; card: Point };
  folder: Box;
  yours: { outline: Box; user: Row };
  ours: { outline: Box; project: Row; conventions: Row; way: Bend };
  engine: { outline: Box; upkeep: Row; communication: Row; planning: Row };
  plans: { outline: Box; tree: Record<ExamplePlanId, Point> };
  flows: {
    doorToUser: Bend;
    doorToOurs: Bend;
    doorToCommunication: Bend;
    doorToPlanning: Bend;
    planningToPlans: Bend;
    plansToWork: Bend;
  };
  reader: { from: Point; door: Leg; planning: Leg; ours: Leg; user: Leg; communication: Leg; exit: Point };
  pools: PoolSpot[];
};

const WIDE: Scene = {
  width: 940,
  height: 528,
  project: { x: 20, y: 14, width: 900, height: 500 },
  work: {
    box: { x: 392, y: 24, width: 512, height: 64 },
    groups: {
      website: { x: 402, y: 34, width: 271, height: 44 },
      payments: { x: 685, y: 34, width: 188, height: 44 },
    },
    chips: { signIn: { x: 489, y: 41 }, account: { x: 580, y: 41 }, refunds: { x: 780, y: 41 } },
  },
  door: { outline: { x: 36, y: 262, width: 148, height: 68 }, card: { x: 48, y: 274 } },
  folder: { x: 216, y: 104, width: 688, height: 394 },
  yours: { outline: { x: 236, y: 176, width: 260, height: 56 }, user: { x: 244, y: 186, width: 108 } },
  ours: {
    outline: { x: 236, y: 256, width: 260, height: 56 },
    project: { x: 244, y: 266, width: 108 },
    conventions: { x: 380, y: 266, width: 108 },
    way: { from: { x: 352, y: 284 }, to: { x: 380, y: 284 }, via: { x: 366, y: 284 } },
  },
  engine: {
    outline: { x: 236, y: 336, width: 260, height: 144 },
    upkeep: { x: 244, y: 346, width: 244 },
    communication: { x: 244, y: 390, width: 244 },
    planning: { x: 244, y: 434, width: 244 },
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
    doorToUser: { from: { x: 184, y: 276 }, to: { x: 236, y: 204 }, via: { x: 204, y: 212 } },
    doorToOurs: { from: { x: 184, y: 290 }, to: { x: 236, y: 284 }, via: { x: 210, y: 286 } },
    doorToCommunication: { from: { x: 184, y: 304 }, to: { x: 236, y: 408 }, via: { x: 212, y: 396 } },
    doorToPlanning: { from: { x: 184, y: 318 }, to: { x: 236, y: 452 }, via: { x: 194, y: 440 } },
    planningToPlans: { from: { x: 496, y: 452 }, to: { x: 590, y: 380 }, via: { x: 556, y: 446 } },
    plansToWork: { from: { x: 770, y: 216 }, to: { x: 770, y: 88 }, via: { x: 770, y: 152 } },
  },
  reader: {
    from: { x: -40, y: 420 },
    door: { to: { x: 110, y: 356 }, tag: 'right' },
    planning: { to: { x: 516, y: 480 }, tag: 'right' },
    ours: { to: { x: 530, y: 284 }, tag: 'right' },
    user: { to: { x: 530, y: 204 }, tag: 'right' },
    communication: { to: { x: 530, y: 384 }, tag: 'above' },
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
  height: 866,
  project: { x: 6, y: 6, width: 348, height: 854 },
  work: {
    box: { x: 16, y: 730, width: 328, height: 116 },
    groups: {
      website: { x: 26, y: 740, width: 308, height: 44 },
      payments: { x: 26, y: 792, width: 308, height: 44 },
    },
    chips: { signIn: { x: 122, y: 747 }, account: { x: 213, y: 747 }, refunds: { x: 122, y: 799 } },
  },
  door: { outline: { x: 106, y: 56, width: 148, height: 68 }, card: { x: 118, y: 68 } },
  folder: { x: 14, y: 140, width: 332, height: 568 },
  yours: { outline: { x: 62, y: 200, width: 260, height: 56 }, user: { x: 70, y: 210, width: 108 } },
  ours: {
    outline: { x: 62, y: 280, width: 260, height: 56 },
    project: { x: 70, y: 290, width: 108 },
    conventions: { x: 206, y: 290, width: 108 },
    way: { from: { x: 178, y: 308 }, to: { x: 206, y: 308 }, via: { x: 192, y: 308 } },
  },
  engine: {
    outline: { x: 62, y: 360, width: 260, height: 144 },
    upkeep: { x: 70, y: 370, width: 244 },
    communication: { x: 70, y: 414, width: 244 },
    planning: { x: 70, y: 458, width: 244 },
  },
  plans: {
    outline: { x: 30, y: 534, width: 300, height: 160 },
    tree: {
      root: { x: 180, y: 554 },
      website: { x: 127, y: 602 },
      payments: { x: 278, y: 602 },
      signIn: { x: 78, y: 650 },
      account: { x: 176, y: 650 },
      refunds: { x: 278, y: 650 },
    },
  },
  flows: {
    doorToUser: { from: { x: 254, y: 76 }, to: { x: 322, y: 228 }, via: { x: 340, y: 140 } },
    doorToOurs: { from: { x: 254, y: 88 }, to: { x: 322, y: 308 }, via: { x: 366, y: 190 } },
    doorToCommunication: { from: { x: 254, y: 100 }, to: { x: 322, y: 432 }, via: { x: 390, y: 240 } },
    doorToPlanning: { from: { x: 254, y: 112 }, to: { x: 322, y: 476 }, via: { x: 408, y: 290 } },
    planningToPlans: { from: { x: 250, y: 494 }, to: { x: 250, y: 534 }, via: { x: 250, y: 514 } },
    plansToWork: { from: { x: 250, y: 694 }, to: { x: 250, y: 730 }, via: { x: 250, y: 712 } },
  },
  reader: {
    from: { x: -40, y: 90 },
    door: { to: { x: 88, y: 90 }, tag: 'left' },
    planning: { to: { x: 40, y: 476 }, tag: 'below' },
    ours: { to: { x: 40, y: 304 }, tag: 'below' },
    user: { to: { x: 40, y: 224 }, tag: 'below' },
    communication: { to: { x: 40, y: 402 }, tag: 'below' },
    exit: { x: 400, y: 814 },
  },
  pools: [
    { at: { x: 180, y: 400 }, r: 300, colour: 'mint' },
    { at: { x: 180, y: 784 }, r: 170, colour: 'cyan' },
    { at: { x: 180, y: 90 }, r: 160, colour: 'blue' },
  ],
};

export const SCENES = { wide: WIDE, tall: TALL } as const;

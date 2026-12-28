import type { Route } from '@/figure/agent/route';

import { type Bead, MAIN_Y, type Scene, TALL_SCENE, WIDE_SCENE } from './scene';

export type Lane = { d: string; work: Bead; stamp: Bead; label: string };

export type ConflictScene = {
  scene: Scene;
  width: number;
  height: number;
  retry: Lane;
  limit: Lane;
  firstMerge: Bead;
  secondMerge: Bead;
  restamp: Bead;
  retryRoute: Route;
  limitRoute: Route;
};

const LANE_Y = { wide: { retry: 338, limit: 418 }, tall: { retry: 548, limit: 632 } };

export const WIDE: ConflictScene = {
  scene: WIDE_SCENE,
  width: 940,
  height: 486,
  retry: {
    d: `M 150 ${MAIN_Y.wide} C 190 ${MAIN_Y.wide}, 180 ${LANE_Y.wide.retry}, 220 ${LANE_Y.wide.retry} H 540 C 580 ${LANE_Y.wide.retry}, 570 ${MAIN_Y.wide}, 610 ${MAIN_Y.wide}`,
    work: { at: { x: 280, y: LANE_Y.wide.retry }, side: 'below' },
    stamp: { at: { x: 420, y: LANE_Y.wide.retry }, side: 'below' },
    label: 'retry',
  },
  limit: {
    d: `M 50 ${MAIN_Y.wide} C 90 ${MAIN_Y.wide}, 70 ${LANE_Y.wide.limit}, 120 ${LANE_Y.wide.limit} H 640 C 690 ${LANE_Y.wide.limit}, 670 ${MAIN_Y.wide}, 720 ${MAIN_Y.wide}`,
    work: { at: { x: 300, y: LANE_Y.wide.limit }, side: 'below' },
    stamp: { at: { x: 480, y: LANE_Y.wide.limit }, side: 'below' },
    label: 'limit',
  },
  firstMerge: { at: { x: 610, y: MAIN_Y.wide }, side: 'above' },
  secondMerge: { at: { x: 720, y: MAIN_Y.wide }, side: 'above' },
  restamp: { at: { x: 830, y: MAIN_Y.wide }, side: 'above' },
  retryRoute: {
    from: { x: -40, y: 310 },
    legs: [
      { to: { x: 350, y: 310 }, via: { x: 150, y: 310 } },
      { to: { x: 650, y: 320 }, via: { x: 500, y: 306 }, tag: 'below' },
    ],
    exit: { x: 980, y: 346 },
  },
  limitRoute: {
    from: { x: -40, y: 456 },
    legs: [
      { to: { x: 560, y: 384 }, via: { x: 250, y: 456 } },
      { to: { x: 856, y: 179 }, via: { x: 880, y: 316 } },
      { to: { x: 775, y: 320 }, via: { x: 830, y: 266 }, tag: 'below' },
    ],
    exit: { x: 980, y: 396 },
  },
};

export const TALL: ConflictScene = {
  scene: TALL_SCENE,
  width: 360,
  height: 700,
  retry: {
    d: `M 40 ${MAIN_Y.tall} C 62 ${MAIN_Y.tall}, 52 ${LANE_Y.tall.retry}, 74 ${LANE_Y.tall.retry} H 168 C 190 ${LANE_Y.tall.retry}, 182 ${MAIN_Y.tall}, 204 ${MAIN_Y.tall}`,
    work: { at: { x: 92, y: LANE_Y.tall.retry }, side: 'below' },
    stamp: { at: { x: 148, y: LANE_Y.tall.retry }, side: 'below' },
    label: 'retry',
  },
  limit: {
    d: `M 20 ${MAIN_Y.tall} C 42 ${MAIN_Y.tall}, 28 ${LANE_Y.tall.limit}, 52 ${LANE_Y.tall.limit} H 226 C 252 ${LANE_Y.tall.limit}, 244 ${MAIN_Y.tall}, 270 ${MAIN_Y.tall}`,
    work: { at: { x: 104, y: LANE_Y.tall.limit }, side: 'below' },
    stamp: { at: { x: 176, y: LANE_Y.tall.limit }, side: 'below' },
    label: 'limit',
  },
  firstMerge: { at: { x: 204, y: MAIN_Y.tall }, side: 'above' },
  secondMerge: { at: { x: 270, y: MAIN_Y.tall }, side: 'above' },
  restamp: { at: { x: 334, y: MAIN_Y.tall }, side: 'above' },
  retryRoute: {
    from: { x: 400, y: 548 },
    legs: [
      { to: { x: 306, y: 548 }, tag: 'right' },
      { to: { x: 322, y: 512 }, tag: 'below' },
    ],
    exit: { x: 400, y: 520 },
  },
  limitRoute: {
    from: { x: 400, y: 660 },
    legs: [
      { to: { x: 306, y: 632 }, tag: 'right' },
      { to: { x: 334, y: 359 }, via: { x: 370, y: 500 }, tag: 'below' },
      { to: { x: 300, y: 596 }, via: { x: 370, y: 500 }, tag: 'below' },
    ],
    exit: { x: 400, y: 600 },
  },
};

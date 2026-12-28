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

const LANE_Y = { wide: { retry: 376, limit: 456 }, tall: { retry: 592, limit: 676 } };

export const WIDE: ConflictScene = {
  scene: WIDE_SCENE,
  width: 940,
  height: 524,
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
    from: { x: -40, y: 348 },
    legs: [
      { to: { x: 350, y: 348 }, via: { x: 150, y: 348 } },
      { to: { x: 650, y: 358 }, via: { x: 500, y: 344 }, tag: 'below' },
    ],
    exit: { x: 980, y: 384 },
  },
  limitRoute: {
    from: { x: -40, y: 494 },
    legs: [
      { to: { x: 560, y: 422 }, via: { x: 250, y: 494 } },
      { to: { x: 856, y: 217 }, via: { x: 880, y: 354 } },
      { to: { x: 775, y: 358 }, via: { x: 830, y: 304 }, tag: 'below' },
    ],
    exit: { x: 980, y: 434 },
  },
};

export const TALL: ConflictScene = {
  scene: TALL_SCENE,
  width: 360,
  height: 744,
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
    from: { x: 400, y: 592 },
    legs: [
      { to: { x: 306, y: 592 }, tag: 'right' },
      { to: { x: 322, y: 556 }, tag: 'below' },
    ],
    exit: { x: 400, y: 564 },
  },
  limitRoute: {
    from: { x: 400, y: 704 },
    legs: [
      { to: { x: 306, y: 676 }, tag: 'right' },
      { to: { x: 334, y: 403 }, via: { x: 370, y: 544 }, tag: 'below' },
      { to: { x: 300, y: 640 }, via: { x: 370, y: 544 }, tag: 'below' },
    ],
    exit: { x: 400, y: 644 },
  },
};

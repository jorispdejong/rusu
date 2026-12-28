import type { Route } from '@/figure/agent/route';
import type { Point } from '@/figure/look/point';

import { type Bead, MAIN_Y, type Scene, TALL_SCENE, WIDE_SCENE } from './scene';

export type AccountScene = {
  scene: Scene;
  width: number;
  height: number;
  bead: Bead;
  struckCommand: Point;
  worker: Route;
};

export const WIDE_ACCOUNT: AccountScene = {
  scene: WIDE_SCENE,
  width: 940,
  height: 390,
  bead: { at: { x: 300, y: MAIN_Y.wide }, side: 'below' },
  struckCommand: { x: 130, y: 14 },
  worker: {
    from: { x: -40, y: 196 },
    legs: [{ to: { x: 237, y: 196 }, via: { x: 100, y: 234 }, orbit: { x: 250, y: 196 } }],
  },
};

export const TALL_ACCOUNT: AccountScene = {
  scene: TALL_SCENE,
  width: 360,
  height: 588,
  bead: { at: { x: 110, y: MAIN_Y.tall }, side: 'below' },
  struckCommand: { x: 130, y: 7 },
  worker: {
    from: { x: 400, y: 176 },
    legs: [{ to: { x: 227, y: 176 }, tag: 'below', orbit: { x: 240, y: 176 } }],
  },
};

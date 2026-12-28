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
  height: 352,
  bead: { at: { x: 300, y: MAIN_Y.wide }, side: 'below' },
  struckCommand: { x: 226, y: 35 },
  worker: {
    from: { x: -40, y: 158 },
    legs: [{ to: { x: 237, y: 158 }, via: { x: 100, y: 196 }, orbit: { x: 250, y: 158 } }],
  },
};

export const TALL_ACCOUNT: AccountScene = {
  scene: TALL_SCENE,
  width: 360,
  height: 544,
  bead: { at: { x: 110, y: MAIN_Y.tall }, side: 'below' },
  struckCommand: { x: 176, y: 11 },
  worker: {
    from: { x: 400, y: 132 },
    legs: [{ to: { x: 227, y: 132 }, tag: 'below', orbit: { x: 240, y: 132 } }],
  },
};

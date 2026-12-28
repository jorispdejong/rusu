import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { Point } from '@/figure/look/point';

import { type Bead, MAIN_Y, type Scene, TALL_SCENE, WIDE_SCENE } from './scene';

export type MergeScene = {
  scene: Scene;
  width: number;
  height: number;
  branch: string;
  branchLabel: Point;
  work: Bead;
  stamp: Bead;
  squash: Bead;
  merge: Bead;
  pointer: Bend;
  lost: string;
  route: Route;
};

const BRANCH_Y = { wide: 352, tall: 564 };

export const WIDE: MergeScene = {
  scene: WIDE_SCENE,
  width: 940,
  height: 420,
  branch: `M 120 ${MAIN_Y.wide} C 170 ${MAIN_Y.wide}, 160 ${BRANCH_Y.wide}, 210 ${BRANCH_Y.wide} H 650 C 700 ${BRANCH_Y.wide}, 690 ${MAIN_Y.wide}, 740 ${MAIN_Y.wide}`,
  branchLabel: { x: 214, y: 392 },
  work: { at: { x: 360, y: BRANCH_Y.wide }, side: 'below' },
  stamp: { at: { x: 520, y: BRANCH_Y.wide }, side: 'below' },
  squash: { at: { x: 600, y: MAIN_Y.wide }, side: 'above' },
  merge: { at: { x: 740, y: MAIN_Y.wide }, side: 'above' },
  pointer: { from: { x: 504, y: 334 }, to: { x: 376, y: 334 }, via: { x: 440, y: 306 } },
  lost: 'M 586 296 C 540 328, 420 316, 376 336',
  route: {
    from: { x: -40, y: 158 },
    legs: [
      { to: { x: 237, y: 158 }, via: { x: 100, y: 196 } },
      { to: { x: 330, y: 316 }, via: { x: 300, y: 240 }, tag: 'left' },
      { to: { x: 528, y: 314 }, via: { x: 450, y: 266 } },
      { to: { x: 790, y: 316 }, via: { x: 680, y: 316 } },
    ],
    exit: { x: 980, y: 356 },
  },
};

export const TALL: MergeScene = {
  scene: TALL_SCENE,
  width: 360,
  height: 634,
  branch: `M 46 ${MAIN_Y.tall} C 76 ${MAIN_Y.tall}, 66 ${BRANCH_Y.tall}, 96 ${BRANCH_Y.tall} H 250 C 280 ${BRANCH_Y.tall}, 270 ${MAIN_Y.tall}, 300 ${MAIN_Y.tall}`,
  branchLabel: { x: 20, y: 614 },
  work: { at: { x: 140, y: BRANCH_Y.tall }, side: 'below' },
  stamp: { at: { x: 220, y: BRANCH_Y.tall }, side: 'below' },
  squash: { at: { x: 200, y: MAIN_Y.tall }, side: 'above' },
  merge: { at: { x: 300, y: MAIN_Y.tall }, side: 'above' },
  pointer: { from: { x: 208, y: 546 }, to: { x: 152, y: 546 }, via: { x: 180, y: 524 } },
  lost: 'M 192 492 C 182 522, 162 532, 150 547',
  route: {
    from: { x: 400, y: 132 },
    legs: [
      { to: { x: 227, y: 132 }, tag: 'below' },
      { to: { x: 104, y: 522 }, via: { x: 0, y: 340 }, tag: 'left' },
      { to: { x: 254, y: 524 }, via: { x: 180, y: 494 }, tag: 'right' },
      { to: { x: 322, y: 524 }, tag: 'below' },
    ],
    exit: { x: 400, y: 584 },
  },
};

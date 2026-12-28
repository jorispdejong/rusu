import type { LabelSide } from '@/figure/drawings/history';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import {
  type ExamplePlanId,
  type ExampleWorkLayout,
  exampleLabel,
  examplePlan,
} from '@/visual/pages/for-humans/example';
import { capsuleBox } from '@/visual/pages/for-humans/parts';

export const PROJECT_STEP = 1;

export const MAIN_Y = { wide: 320, tall: 520 };

export type Scene = {
  project: Box;
  code: Box;
  work: ExampleWorkLayout;
  outline: Box;
  tree: Record<ExamplePlanId, Point>;
  main: string;
  mainLabel: Point;
  pools: PoolSpot[];
};

export type Bead = { at: Point; side: LabelSide };

export const WIDE_SCENE: Scene = {
  project: { x: 8, y: 8, width: 924, height: 252 },
  code: { x: 20, y: 68, width: 380, height: 180 },
  work: {
    groups: {
      website: { x: 36, y: 118, width: 348, height: 44 },
      payments: { x: 36, y: 174, width: 348, height: 44 },
    },
    chips: { signIn: { x: 123, y: 125 }, account: { x: 214, y: 125 }, refunds: { x: 131, y: 181 } },
  },
  outline: { x: 440, y: 68, width: 480, height: 180 },
  tree: {
    root: { x: 680, y: 86 },
    website: { x: 590, y: 144 },
    payments: { x: 790, y: 144 },
    signIn: { x: 540, y: 202 },
    account: { x: 640, y: 202 },
    refunds: { x: 790, y: 202 },
  },
  main: `M 30 ${MAIN_Y.wide} H 910`,
  mainLabel: { x: 30, y: MAIN_Y.wide - 18 },
  pools: [
    { at: { x: 210, y: 158 }, r: 200, colour: 'cyan' },
    { at: { x: 680, y: 158 }, r: 240, colour: 'mint' },
    { at: { x: 470, y: 378 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

export const TALL_SCENE: Scene = {
  project: { x: 4, y: 4, width: 352, height: 444 },
  code: { x: 10, y: 50, width: 340, height: 170 },
  work: {
    groups: {
      website: { x: 16, y: 98, width: 328, height: 44 },
      payments: { x: 16, y: 154, width: 328, height: 44 },
    },
    chips: { signIn: { x: 108, y: 105 }, account: { x: 199, y: 105 }, refunds: { x: 116, y: 161 } },
  },
  outline: { x: 16, y: 244, width: 328, height: 196 },
  tree: {
    root: { x: 180, y: 264 },
    website: { x: 130, y: 324 },
    payments: { x: 274, y: 324 },
    signIn: { x: 82, y: 388 },
    account: { x: 178, y: 388 },
    refunds: { x: 274, y: 388 },
  },
  main: `M 20 ${MAIN_Y.tall} H 340`,
  mainLabel: { x: 20, y: MAIN_Y.tall - 18 },
  pools: [
    { at: { x: 180, y: 134 }, r: 180, colour: 'cyan' },
    { at: { x: 180, y: 344 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 594 }, r: 200, colour: 'cyan', strength: 0.6 },
  ],
};

export const capsuleOf = (scene: Scene, id: ExamplePlanId): Box =>
  capsuleBox({ ...scene.tree[id], label: exampleLabel(id) });

export const planOf = (scene: Scene, id: ExamplePlanId) => examplePlan(id, scene.tree);

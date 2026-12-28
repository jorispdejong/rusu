import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import { chipBox } from '@/visual/pages/for-humans/parts';

import { beside, midpoint } from './scene';

const LINK_END_GAP = 4;
const CODE_STAND_GAP = 14;
const PLAN_STAND_GAP = 22;

export const FILES = ['signIn', 'account', 'refunds'] as const;

type File = (typeof FILES)[number];

export const CODE_NAMES: Record<File, string> = { signIn: 'sign-in.ts', account: 'account.ts', refunds: 'refunds.ts' };
export const PLAN_NAMES: Record<File, string> = { signIn: 'sign-in.md', account: 'account.md', refunds: 'refunds.md' };

export const CHANGED: File = 'refunds';

type Side = 'across' | 'down';

export type FlagScene = {
  width: number;
  height: number;
  side: Side;
  project: Box;
  boundary: Box;
  plans: Box;
  code: Record<File, Point>;
  plan: Record<File, Point>;
  next: File;
  flagVerdict: Point;
  fixVerdict: Point;
  keeper: Route;
  pools: PoolSpot[];
};

const WIDE_CODE: Record<File, Point> = {
  signIn: { x: 68, y: 118 },
  account: { x: 68, y: 170 },
  refunds: { x: 68, y: 222 },
};

const WIDE_PLAN: Record<File, Point> = {
  signIn: { x: 672, y: 118 },
  account: { x: 672, y: 170 },
  refunds: { x: 672, y: 222 },
};

const TALL_CODE: Record<File, Point> = {
  signIn: { x: 34, y: 142 },
  account: { x: 117, y: 84 },
  refunds: { x: 200, y: 142 },
};

const TALL_PLAN: Record<File, Point> = {
  signIn: { x: 34, y: 316 },
  account: { x: 117, y: 374 },
  refunds: { x: 200, y: 316 },
};

export const WIDE: FlagScene = {
  width: 940,
  height: 330,
  flagVerdict: { x: 461, y: 106 },
  fixVerdict: { x: 461, y: 272 },
  side: 'across',
  project: { x: 14, y: 14, width: 912, height: 294 },
  boundary: { x: 38, y: 92, width: 242, height: 186 },
  plans: { x: 642, y: 92, width: 260, height: 186 },
  code: WIDE_CODE,
  plan: WIDE_PLAN,
  next: 'signIn',
  keeper: {
    from: { x: 260, y: -40 },
    legs: [
      { to: beside(chipBox(WIDE_CODE.refunds, CODE_NAMES.refunds), CODE_STAND_GAP), tag: 'below' },
      {
        to: beside(chipBox(WIDE_PLAN.refunds, PLAN_NAMES.refunds), PLAN_STAND_GAP),
        via: { x: 500, y: 350 },
        tag: 'right',
      },
      {
        to: beside(chipBox(WIDE_CODE.signIn, CODE_NAMES.signIn), CODE_STAND_GAP),
        via: { x: 500, y: -60 },
        tag: 'above',
      },
      {
        to: beside(chipBox(WIDE_PLAN.signIn, PLAN_NAMES.signIn), PLAN_STAND_GAP),
        via: { x: 500, y: -10 },
        tag: 'right',
      },
    ],
    exit: { x: 980, y: 60 },
  },
  pools: [
    { at: { x: 175, y: 165 }, r: 200, colour: 'cyan' },
    { at: { x: 480, y: 185 }, r: 220, colour: 'mint', strength: 0.6 },
    { at: { x: 780, y: 185 }, r: 200, colour: 'mint' },
  ],
};

export const TALL: FlagScene = {
  width: 360,
  height: 470,
  flagVerdict: { x: 180, y: 254 },
  fixVerdict: { x: 180, y: 452 },
  side: 'down',
  project: { x: 4, y: 4, width: 352, height: 462 },
  boundary: { x: 16, y: 66, width: 328, height: 126 },
  plans: { x: 16, y: 296, width: 328, height: 130 },
  code: TALL_CODE,
  plan: TALL_PLAN,
  next: 'account',
  keeper: {
    from: { x: 400, y: 240 },
    legs: [
      { to: beside(chipBox(TALL_CODE.refunds, CODE_NAMES.refunds), CODE_STAND_GAP), tag: 'above' },
      {
        to: beside(chipBox(TALL_PLAN.refunds, PLAN_NAMES.refunds), PLAN_STAND_GAP),
        via: { x: 346, y: 244 },
        tag: 'below',
      },
      {
        to: beside(chipBox(TALL_CODE.account, CODE_NAMES.account), CODE_STAND_GAP),
        via: { x: 336, y: 230 },
        tag: 'right',
      },
      {
        to: beside(chipBox(TALL_PLAN.account, PLAN_NAMES.account), PLAN_STAND_GAP),
        via: { x: 384, y: 244 },
        tag: 'right',
      },
    ],
    exit: { x: 400, y: 440 },
  },
  pools: [
    { at: { x: 180, y: 110 }, r: 190, colour: 'cyan' },
    { at: { x: 180, y: 250 }, r: 170, colour: 'mint', strength: 0.6 },
    { at: { x: 180, y: 360 }, r: 190, colour: 'mint' },
  ],
};

export const codeBox = (layout: FlagScene, file: File): Box => chipBox(layout.code[file], CODE_NAMES[file]);

export const planBox = (layout: FlagScene, file: File): Box => chipBox(layout.plan[file], PLAN_NAMES[file]);

export const linkEnds = (layout: FlagScene, file: File): Bend => {
  const code = codeBox(layout, file);
  const plan = planBox(layout, file);
  const from =
    layout.side === 'across'
      ? { x: code.x + code.width, y: code.y + code.height / 2 }
      : { x: code.x + code.width / 2, y: code.y + code.height };
  const to =
    layout.side === 'across'
      ? { x: plan.x - LINK_END_GAP, y: plan.y + plan.height / 2 }
      : { x: plan.x + plan.width / 2, y: plan.y - LINK_END_GAP };
  return { from, to, via: midpoint(from, to) };
};

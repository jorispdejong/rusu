import type { Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import { cardBox } from '@/visual/pages/for-humans/parts';

import { ACCOUNT_STEP, REFUNDS_STEP } from './coverage-story';

const PILL_WIDTH = 52;
const PILL_HEIGHT = 22;

export type PlanFile = 'refunds' | 'account';
export type CodeFile = 'refunds' | 'rules' | 'account';

export const PLAN_NAMES: Record<PlanFile, string> = { refunds: 'refunds.md', account: 'account.md' };
export const CODE_NAMES: Record<CodeFile, string> = { refunds: 'refunds.ts', rules: 'rules.ts', account: 'account.ts' };

export const COMMITS = ['a0ac', '7b2e'];

type Link = { plan: PlanFile; code: CodeFile; commit: number; step: number };

export const LINKS: Link[] = [
  { plan: 'refunds', code: 'refunds', commit: 0, step: REFUNDS_STEP },
  { plan: 'refunds', code: 'rules', commit: 0, step: REFUNDS_STEP },
  { plan: 'account', code: 'account', commit: 1, step: ACCOUNT_STEP },
];

type Ends = { from: Point; to: Point };

type Side = 'across' | 'down';
type PerLink = Record<CodeFile, number>;

export type CoverageScene = {
  width: number;
  height: number;
  side: Side;
  plansOutline: Box;
  readme: Point;
  plans: Record<PlanFile, Point>;
  band: Box;
  project: Box;
  codeArea: Box;
  code: Record<CodeFile, Point>;
  along: PerLink;
  bend: PerLink;
  rail: { label: Point; y: number; from: number; to: number; xs: number[] };
  command: Point;
  writer: Route;
  pools: PoolSpot[];
};

export const WIDE: CoverageScene = {
  width: 940,
  height: 440,
  side: 'across',
  plansOutline: { x: 20, y: 70, width: 230, height: 250 },
  readme: { x: 40, y: 100 },
  plans: { refunds: { x: 40, y: 150 }, account: { x: 40, y: 250 } },
  band: { x: 300, y: 70, width: 340, height: 250 },
  project: { x: 6, y: 6, width: 928, height: 328 },
  codeArea: { x: 690, y: 70, width: 230, height: 250 },
  code: { refunds: { x: 712, y: 120 }, rules: { x: 712, y: 180 }, account: { x: 712, y: 260 } },
  along: { refunds: 0.4, rules: 0.6, account: 0.5 },
  bend: { refunds: 30, rules: -30, account: 30 },
  rail: { label: { x: 28, y: 356 }, y: 380, from: 28, to: 912, xs: [470, 560] },
  command: { x: 390, y: 14 },
  writer: { from: { x: 300, y: -40 }, legs: [{ to: { x: 372, y: 34 }, tag: 'left' }], exit: { x: 980, y: 20 } },
  pools: [
    { at: { x: 135, y: 200 }, r: 170, colour: 'mint' },
    { at: { x: 470, y: 200 }, r: 260, colour: 'mint' },
    { at: { x: 805, y: 200 }, r: 170, colour: 'cyan' },
    { at: { x: 470, y: 390 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

export const TALL: CoverageScene = {
  width: 360,
  height: 710,
  side: 'down',
  plansOutline: { x: 16, y: 64, width: 328, height: 122 },
  readme: { x: 236, y: 80 },
  plans: { refunds: { x: 40, y: 122 }, account: { x: 190, y: 122 } },
  band: { x: 16, y: 206, width: 328, height: 200 },
  project: { x: 4, y: 4, width: 352, height: 608 },
  codeArea: { x: 16, y: 426, width: 328, height: 176 },
  code: { refunds: { x: 40, y: 470 }, rules: { x: 155, y: 540 }, account: { x: 206, y: 470 } },
  along: { refunds: 0.6, rules: 0.3, account: 0.45 },
  bend: { refunds: -158, rules: -169, account: 108 },
  rail: { label: { x: 130, y: 636 }, y: 660, from: 20, to: 340, xs: [60, 320] },
  command: { x: 98, y: 8 },
  writer: { from: { x: 400, y: 28 }, legs: [{ to: { x: 334, y: 28 }, tag: 'below' }], exit: { x: 400, y: 60 } },
  pools: [
    { at: { x: 180, y: 130 }, r: 170, colour: 'mint' },
    { at: { x: 180, y: 306 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 514 }, r: 170, colour: 'cyan' },
    { at: { x: 180, y: 660 }, r: 170, colour: 'cyan', strength: 0.6 },
  ],
};

const planCard = (layout: CoverageScene, file: PlanFile): Box => cardBox(layout.plans[file], PLAN_NAMES[file]);

export const codeCard = (layout: CoverageScene, file: CodeFile): Box => cardBox(layout.code[file], CODE_NAMES[file]);

export const linkEnds = (layout: CoverageScene, plan: PlanFile, code: CodeFile): Ends => {
  const source = planCard(layout, plan);
  const target = codeCard(layout, code);
  if (layout.side === 'across')
    return {
      from: { x: source.x + source.width, y: source.y + source.height / 2 },
      to: { x: target.x - 4, y: target.y + target.height / 2 },
    };
  return {
    from: { x: source.x + source.width / 2, y: source.y + source.height },
    to: { x: target.x + target.width / 2, y: target.y - 4 },
  };
};

export const pillOf = (layout: CoverageScene, plan: PlanFile, code: CodeFile): Point => {
  const { from, to } = linkEnds(layout, plan, code);
  const share = layout.along[code];
  return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
};

export const pillBox = (centre: Point): Box => ({
  x: centre.x - PILL_WIDTH / 2,
  y: centre.y - PILL_HEIGHT / 2,
  width: PILL_WIDTH,
  height: PILL_HEIGHT,
});

export const beadAt = (layout: CoverageScene, index: number): Point => ({
  x: layout.rail.xs[index] ?? 0,
  y: layout.rail.y,
});

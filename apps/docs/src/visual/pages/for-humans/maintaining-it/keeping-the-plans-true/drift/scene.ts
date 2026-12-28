import { BEAD } from '@/figure/drawings/history';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';
import { chipBox } from '@/visual/pages/for-humans/parts';

export type CodeFile = 'refunds' | 'rules' | 'fees';

export type PlanFile = 'root' | 'signIn' | 'account' | 'readme' | 'refunds' | 'coverage' | 'fees' | 'drift';

export const CODE_NAMES: Record<CodeFile, string> = { refunds: 'refunds.ts', rules: 'rules.ts', fees: 'fees.ts' };

export const PLAN_NAMES: Record<PlanFile, string> = {
  root: 'README.md',
  signIn: 'sign-in.md',
  account: 'account.md',
  readme: 'README.md',
  refunds: 'refunds.md',
  coverage: 'coverage.json',
  fees: 'fees.md',
  drift: 'DRIFT.md',
};

export const TO_CARD_CODE = "to: 'card'";
export const TO_CREDIT_CODE = "to: 'credit'";
export const TO_CARD_PLAN = 'refunds go to the card';
export const TO_CREDIT_PLAN = 'refunds go to store credit';

export const COMMITS = ['3e8a', 'a0ac', 'c41d', '7b2e', 'e5f0', '9d14', 'b3a7'] as const;

export const FIRST = 0;
export const STAMPED = 1;
export const CHANGED = 2;
export const EDITED = 3;
export const RESTAMPED = 4;
export const ADDED = 5;
export const COVERED = 6;

const STAMP_WIDTH = 52;
const STAMP_HEIGHT = 22;
const STAMP_OFFSET = 90;

export type Layout = {
  width: number;
  height: number;
  project: Box;
  work: { website: Box; payments: Box };
  workChips: { signIn: Point; account: Point };
  code: Record<CodeFile, Point>;
  codeLine: Box;
  outline: Box;
  plans: { website: Box; payments: Box };
  planChips: Record<PlanFile, Point>;
  planLine: Box;
  entries: Record<CodeFile, Point>;
  history: { label: Point; d: string; y: number; xs: number[] };
  command: Point;
  oneWay: { from: Point; to: Point; via?: Point };
  pools: PoolSpot[];
};

export const WIDE_BASE = {
  width: 940,
  height: 410,
  project: { x: 14, y: 20, width: 370, height: 270 },
  work: {
    website: { x: 28, y: 88, width: 342, height: 44 },
    payments: { x: 28, y: 144, width: 342, height: 132 },
  },
  workChips: { signIn: { x: 120, y: 95 }, account: { x: 211, y: 95 } },
  code: { refunds: { x: 120, y: 152 }, rules: { x: 235, y: 152 }, fees: { x: 120, y: 234 } },
  codeLine: { x: 120, y: 190, width: 126, height: 30 },
  outline: { x: 414, y: 20, width: 512, height: 270 },
  plans: {
    website: { x: 428, y: 88, width: 484, height: 44 },
    payments: { x: 428, y: 144, width: 484, height: 132 },
  },
  planChips: {
    root: { x: 432, y: 44 },
    drift: { x: 542, y: 44 },
    signIn: { x: 514, y: 95 },
    account: { x: 629, y: 95 },
    readme: { x: 514, y: 152 },
    refunds: { x: 621, y: 152 },
    coverage: { x: 745, y: 152 },
    fees: { x: 621, y: 234 },
  },
  planLine: { x: 518, y: 190, width: 227, height: 30 },
  entries: { refunds: { x: 753, y: 192 }, rules: { x: 753, y: 218 }, fees: { x: 753, y: 244 } },
  history: { label: { x: 28, y: 324 }, d: 'M 28 348 H 912', y: 348, xs: [110, 230, 350, 470, 590, 710, 830] },
  command: { x: 690, y: 36 },
  oneWay: { from: { x: 254, y: 214 }, to: { x: 514, y: 222 }, via: { x: 384, y: 292 } },
  pools: [
    { at: { x: 200, y: 160 }, r: 200, colour: 'cyan' },
    { at: { x: 670, y: 160 }, r: 240, colour: 'mint' },
    { at: { x: 470, y: 350 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
} satisfies Layout;

export const TALL_BASE = {
  width: 360,
  height: 724,
  project: { x: 6, y: 6, width: 348, height: 244 },
  work: {
    website: { x: 16, y: 54, width: 328, height: 44 },
    payments: { x: 16, y: 110, width: 328, height: 128 },
  },
  workChips: { signIn: { x: 108, y: 61 }, account: { x: 199, y: 61 } },
  code: { refunds: { x: 108, y: 118 }, rules: { x: 223, y: 118 }, fees: { x: 108, y: 198 } },
  codeLine: { x: 108, y: 156, width: 126, height: 30 },
  outline: { x: 10, y: 278, width: 340, height: 330 },
  plans: {
    website: { x: 20, y: 342, width: 320, height: 44 },
    payments: { x: 20, y: 398, width: 320, height: 200 },
  },
  planChips: {
    root: { x: 30, y: 298 },
    drift: { x: 137, y: 298 },
    signIn: { x: 104, y: 349 },
    account: { x: 219, y: 349 },
    readme: { x: 104, y: 406 },
    refunds: { x: 211, y: 406 },
    coverage: { x: 111, y: 482 },
    fees: { x: 249, y: 482 },
  },
  planLine: { x: 100, y: 444, width: 226, height: 30 },
  entries: { refunds: { x: 116, y: 520 }, rules: { x: 116, y: 546 }, fees: { x: 116, y: 572 } },
  history: { label: { x: 20, y: 630 }, d: 'M 20 666 H 340', y: 666, xs: [32, 82, 132, 182, 232, 282, 332] },
  command: { x: 120, y: 292 },
  oneWay: { from: { x: 310, y: 242 }, to: { x: 310, y: 292 } },
  pools: [
    { at: { x: 180, y: 130 }, r: 190, colour: 'cyan' },
    { at: { x: 180, y: 440 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 660 }, r: 190, colour: 'cyan', strength: 0.6 },
  ],
} satisfies Layout;

export const codeBox = (layout: Layout, file: CodeFile): Box => chipBox(layout.code[file], CODE_NAMES[file]);

export const planBox = (layout: Layout, file: PlanFile): Box => chipBox(layout.planChips[file], PLAN_NAMES[file]);

export const commitAt = (layout: Layout, index: number): Point => ({
  x: layout.history.xs[index] ?? 0,
  y: layout.history.y,
});

export const stampBox = (layout: Layout, file: CodeFile): Box => ({
  x: layout.entries[file].x + STAMP_OFFSET,
  y: layout.entries[file].y,
  width: STAMP_WIDTH,
  height: STAMP_HEIGHT,
});

export const midpoint = (from: Point, to: Point): Point => ({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 });

export const beside = (box: Box, gap = 16): Point => ({ x: box.x + box.width + gap, y: box.y + box.height / 2 });

export const under = (box: Box, gap = 16): Point => ({ x: box.x + box.width / 2, y: box.y + box.height + gap });

export const underPlanLine = (layout: Layout, shift = 0): Point => ({
  x: layout.planLine.x + layout.planLine.width - 28 + shift,
  y: layout.planLine.y + layout.planLine.height + 14,
});

export const overBead = (layout: Layout, index: number): Point => ({
  x: commitAt(layout, index).x,
  y: layout.history.y - BEAD - 16,
});

export const stampEnd = (layout: Layout, index: number): Point => ({
  x: commitAt(layout, index).x + 16,
  y: layout.history.y - BEAD - 14,
});

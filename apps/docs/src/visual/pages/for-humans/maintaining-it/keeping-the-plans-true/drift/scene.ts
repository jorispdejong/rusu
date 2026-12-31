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
const LINK_END_GAP = 4;

export type LinkSide = 'across' | 'down';

export type Layout = {
  width: number;
  height: number;
  project: Box;
  codeArea: Box;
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
  oneWay: { from: Point; to: Point; via?: Point };
  pools: PoolSpot[];
};

export const WIDE_BASE = {
  width: 940,
  height: 458,
  project: { x: 4, y: 4, width: 932, height: 338 },
  codeArea: { x: 14, y: 60, width: 370, height: 270 },
  work: {
    website: { x: 28, y: 128, width: 342, height: 44 },
    payments: { x: 28, y: 184, width: 342, height: 132 },
  },
  workChips: { signIn: { x: 120, y: 135 }, account: { x: 211, y: 135 } },
  code: { refunds: { x: 120, y: 192 }, rules: { x: 235, y: 192 }, fees: { x: 120, y: 274 } },
  codeLine: { x: 120, y: 230, width: 126, height: 30 },
  outline: { x: 414, y: 60, width: 512, height: 270 },
  plans: {
    website: { x: 428, y: 128, width: 484, height: 44 },
    payments: { x: 428, y: 184, width: 484, height: 132 },
  },
  planChips: {
    root: { x: 432, y: 84 },
    drift: { x: 542, y: 84 },
    signIn: { x: 514, y: 135 },
    account: { x: 629, y: 135 },
    readme: { x: 514, y: 192 },
    refunds: { x: 621, y: 192 },
    coverage: { x: 745, y: 192 },
    fees: { x: 621, y: 274 },
  },
  planLine: { x: 518, y: 230, width: 227, height: 30 },
  entries: { refunds: { x: 753, y: 232 }, rules: { x: 753, y: 258 }, fees: { x: 753, y: 284 } },
  history: { label: { x: 28, y: 372 }, d: 'M 28 396 H 912', y: 396, xs: [110, 230, 350, 470, 590, 710, 830] },
  oneWay: { from: { x: 254, y: 254 }, to: { x: 514, y: 262 }, via: { x: 384, y: 332 } },
  pools: [
    { at: { x: 200, y: 200 }, r: 200, colour: 'cyan' },
    { at: { x: 670, y: 200 }, r: 240, colour: 'mint' },
    { at: { x: 470, y: 390 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
} satisfies Layout;

export const TALL_BASE = {
  width: 360,
  height: 776,
  project: { x: 4, y: 4, width: 352, height: 656 },
  codeArea: { x: 10, y: 50, width: 340, height: 244 },
  work: {
    website: { x: 16, y: 98, width: 328, height: 44 },
    payments: { x: 16, y: 154, width: 328, height: 128 },
  },
  workChips: { signIn: { x: 108, y: 105 }, account: { x: 199, y: 105 } },
  code: { refunds: { x: 108, y: 162 }, rules: { x: 223, y: 162 }, fees: { x: 108, y: 242 } },
  codeLine: { x: 108, y: 200, width: 126, height: 30 },
  outline: { x: 10, y: 322, width: 340, height: 330 },
  plans: {
    website: { x: 20, y: 386, width: 320, height: 44 },
    payments: { x: 20, y: 442, width: 320, height: 200 },
  },
  planChips: {
    root: { x: 30, y: 342 },
    drift: { x: 137, y: 342 },
    signIn: { x: 104, y: 393 },
    account: { x: 219, y: 393 },
    readme: { x: 104, y: 450 },
    refunds: { x: 211, y: 450 },
    coverage: { x: 111, y: 526 },
    fees: { x: 249, y: 526 },
  },
  planLine: { x: 100, y: 488, width: 226, height: 30 },
  entries: { refunds: { x: 116, y: 564 }, rules: { x: 116, y: 590 }, fees: { x: 116, y: 616 } },
  history: { label: { x: 20, y: 682 }, d: 'M 20 718 H 340', y: 718, xs: [32, 82, 132, 182, 232, 282, 332] },
  oneWay: { from: { x: 310, y: 286 }, to: { x: 310, y: 336 } },
  pools: [
    { at: { x: 180, y: 174 }, r: 190, colour: 'cyan' },
    { at: { x: 180, y: 484 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 704 }, r: 190, colour: 'cyan', strength: 0.6 },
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

export const linkBetween = (source: Box, target: Box, side: LinkSide): { from: Point; to: Point } => {
  if (side === 'across')
    return {
      from: { x: source.x + source.width, y: source.y + source.height / 2 },
      to: { x: target.x - LINK_END_GAP, y: target.y + target.height / 2 },
    };
  return {
    from: { x: source.x + source.width / 2, y: source.y + source.height },
    to: { x: target.x + target.width / 2, y: target.y - LINK_END_GAP },
  };
};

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

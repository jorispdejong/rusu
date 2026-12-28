import type { Route } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

const FIX_HEIGHT = 36;
const ENTRY_TOP = 62;
const ENTRY_HEIGHT = 88;
const ENTRY_INSET = 16;

export type MemoryScene = {
  width: number;
  height: number;
  outline: Box;
  leftBehind: Row;
  kept: Bend;
  folder: Box;
  memory: Box;
  readme: Row;
  refunds: Box;
  fix: Box;
  route: Route;
  pools: { mint: Point; cyan: Point };
};

export const WIDE: MemoryScene = {
  width: 940,
  height: 414,
  outline: { x: 14, y: 24, width: 316, height: 186 },
  leftBehind: { x: 14, y: 226, width: 316 },
  kept: { from: { x: 330, y: 267 }, to: { x: 384, y: 231 }, via: { x: 357, y: 267 } },
  folder: { x: 352, y: 77, width: 574, height: 260 },
  memory: { x: 368, y: 125, width: 290, height: 190 },
  readme: { x: 674, y: 125, width: 236 },
  refunds: { x: 674, y: 175, width: 236, height: 96 },
  fix: { x: 674, y: 285, width: 236, height: FIX_HEIGHT },
  route: {
    from: { x: 980, y: 450 },
    legs: [
      { to: { x: 892, y: 193 }, via: { x: 960, y: 330 }, tag: 'left' },
      { to: { x: 666, y: 223 }, via: { x: 780, y: 343 }, tag: 'below' },
      { to: { x: 886, y: 199 }, via: { x: 780, y: 163 }, tag: 'left' },
    ],
    exit: { x: 980, y: 100 },
    exitVia: { x: 940, y: 160 },
  },
  pools: { mint: { x: 520, y: 240 }, cyan: { x: 170, y: 200 } },
};

export const TALL: MemoryScene = {
  width: 360,
  height: 874,
  outline: { x: 6, y: 14, width: 348, height: 186 },
  leftBehind: { x: 6, y: 214, width: 348 },
  kept: { from: { x: 334, y: 276 }, to: { x: 300, y: 514 }, via: { x: 344, y: 410 } },
  folder: { x: 6, y: 404, width: 348, height: 456 },
  memory: { x: 22, y: 452, width: 316, height: 190 },
  readme: { x: 22, y: 652, width: 316 },
  refunds: { x: 22, y: 702, width: 316, height: 96 },
  fix: { x: 22, y: 808, width: 316, height: FIX_HEIGHT },
  route: {
    from: { x: 420, y: 920 },
    legs: [
      { to: { x: 318, y: 720 }, via: { x: 380, y: 830 }, tag: 'left' },
      { to: { x: 318, y: 470 }, via: { x: 372, y: 600 }, tag: 'left' },
      { to: { x: 312, y: 728 }, via: { x: 372, y: 610 }, tag: 'left' },
    ],
    exit: { x: 420, y: 420 },
    exitVia: { x: 380, y: 540 },
  },
  pools: { mint: { x: 180, y: 640 }, cyan: { x: 180, y: 200 } },
};

export const entryBox = ({ memory }: MemoryScene): Box => ({
  x: memory.x + ENTRY_INSET,
  y: memory.y + ENTRY_TOP,
  width: memory.width - ENTRY_INSET * 2,
  height: ENTRY_HEIGHT,
});

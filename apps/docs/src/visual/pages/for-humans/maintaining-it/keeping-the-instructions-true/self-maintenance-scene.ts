import type { Route } from '@/figure/agent/route';
import { fileWidth } from '@/figure/drawings/file-card';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import { noteHeight } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

import { MANUAL } from './self-maintenance-story';

const QUOTE_HEIGHT = noteHeight(1);

export type Layout = {
  width: number;
  height: number;
  user: Point;
  quote: Row;
  moments: Row;
  said: { from: Point; via: Point };
  reasons: { said: Point; rule: Point };
  task: Point;
  call: Point;
  starts: Box;
  handOff: Bend;
  brief: Row;
  manual: Point;
  leads: Bend;
  manualNote?: string;
  folder: Box;
  pointing: Row;
  ruleSheet: Row;
  runbook: Row;
  plans: Row;
  pointer: Bend;
  toast?: Point;
  worker: Route;
  helper: Route;
  pools: PoolSpot[];
};

const WIDE_TASK = { x: 160, y: 330 };

const WIDE_CALL = { x: 242, y: 330 };

export const WIDE: Layout = {
  width: 940,
  height: 534,
  user: { x: 34, y: 89 },
  quote: { x: 70, y: 56, width: 256 },
  moments: { x: 40, y: 140, width: 220 },
  said: { from: { x: 290, y: 56 + QUOTE_HEIGHT }, via: { x: 290, y: 220 } },
  reasons: { said: { x: 450, y: 95 }, rule: { x: 760, y: 338 } },
  task: WIDE_TASK,
  call: WIDE_CALL,
  starts: { x: 306, y: 140, width: 268, height: 258 },
  handOff: { from: { x: 252, y: 330 }, to: { x: 350, y: 338 }, via: { x: 300, y: 346 } },
  brief: { x: 350, y: 294, width: 212 },
  manual: { x: 350, y: 166 },
  manualNote: 'the manual it follows',
  leads: { from: { x: 350 + fileWidth(MANUAL), y: 188 }, to: { x: 630, y: 136 }, via: { x: 606, y: 188 } },
  folder: { x: 610, y: 60, width: 300, height: 454 },
  pointing: { x: 630, y: 108, width: 260 },
  ruleSheet: { x: 630, y: 184, width: 260 },
  runbook: { x: 630, y: 362, width: 260 },
  plans: { x: 630, y: 416, width: 260 },
  pointer: { from: { x: 890, y: 128 }, to: { x: 890, y: 206 }, via: { x: 928, y: 167 } },
  toast: { x: 642, y: 492 },
  worker: {
    from: { x: 160, y: 540 },
    legs: [{ to: WIDE_CALL, via: { x: 110, y: 440 }, orbit: WIDE_TASK }],
  },
  helper: {
    from: WIDE_CALL,
    legs: [
      { to: { x: 372, y: 284 }, via: { x: 300, y: 294 }, tag: 'above' },
      { to: { x: 329, y: 188 }, via: { x: 324, y: 240 }, tag: 'above' },
      { to: { x: 592, y: 112 }, via: { x: 470, y: 110 }, tag: 'above' },
      { to: { x: 596, y: 266 }, via: { x: 570, y: 200 }, tag: 'above' },
      { to: { x: 596, y: 382 }, via: { x: 584, y: 324 }, tag: 'above' },
    ],
    exit: { x: 760, y: 594 },
    exitVia: { x: 620, y: 524 },
  },
  pools: [
    { at: WIDE_TASK, r: 230, colour: 'cyan' },
    { at: { x: 760, y: 220 }, r: 260, colour: 'mint' },
  ],
};

const TALL_TASK = { x: 130, y: 300 };

const TALL_CALL = { x: 212, y: 300 };

export const TALL: Layout = {
  width: 360,
  height: 1038,
  user: { x: 26, y: 43 },
  quote: { x: 58, y: 10, width: 270 },
  moments: { x: 58, y: 90, width: 230 },
  said: { from: { x: 310, y: 10 + QUOTE_HEIGHT }, via: { x: 330, y: 200 } },
  reasons: { said: { x: 160, y: 202 }, rule: { x: 168, y: 888 } },
  task: TALL_TASK,
  call: TALL_CALL,
  starts: { x: 24, y: 428, width: 312, height: 176 },
  handOff: { from: { x: 212, y: 310 }, to: { x: 220, y: 448 }, via: { x: 240, y: 382 } },
  brief: { x: 62, y: 448, width: 230 },
  manual: { x: 62, y: 548 },
  leads: { from: { x: 200, y: 592 }, to: { x: 200, y: 670 }, via: { x: 212, y: 630 } },
  folder: { x: 20, y: 622, width: 320, height: 400 },
  pointing: { x: 40, y: 670, width: 256 },
  ruleSheet: { x: 40, y: 736, width: 256 },
  runbook: { x: 40, y: 908, width: 280 },
  plans: { x: 40, y: 962, width: 280 },
  pointer: { from: { x: 40, y: 690 }, to: { x: 40, y: 758 }, via: { x: 8, y: 724 } },
  worker: {
    from: { x: -40, y: 260 },
    legs: [{ to: TALL_CALL, via: { x: 60, y: 250 }, orbit: TALL_TASK }],
  },
  helper: {
    from: TALL_CALL,
    legs: [
      { to: { x: 314, y: 492 }, via: { x: 300, y: 374 }, tag: 'above' },
      { to: { x: 300, y: 570 }, via: { x: 322, y: 532 }, tag: 'above' },
      { to: { x: 314, y: 690 }, via: { x: 330, y: 628 }, tag: 'above' },
      { to: { x: 314, y: 818 }, via: { x: 330, y: 752 }, tag: 'above' },
      { to: { x: 338, y: 928 }, via: { x: 334, y: 872 }, tag: 'above' },
    ],
    exit: { x: 420, y: 1038 },
    exitVia: { x: 380, y: 1018 },
  },
  pools: [
    { at: { x: 140, y: 310 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 780 }, r: 220, colour: 'mint' },
  ],
};

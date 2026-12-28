import type { Route } from '@/figure/agent/route';
import { commandChipBox } from '@/figure/drawings/command-chip';
import type { Bend } from '@/figure/drawings/flow';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { Box, Point } from '@/figure/look/point';

import { QUESTION_ID } from './refund-question';

export const COMMANDS = {
  raise: 'rusu questions raise',
  list: 'rusu questions list',
  show: `rusu questions show ${QUESTION_ID}`,
  answer: `rusu questions answer ${QUESTION_ID}`,
  resolve: `rusu questions resolve ${QUESTION_ID}`,
} as const;

type Command = keyof typeof COMMANDS;

export const ORDER: Command[] = ['raise', 'list', 'show', 'answer', 'resolve'];

const CHIP_GAP = 50;

export type CommandsScene = {
  width: number;
  height: number;
  program: Box;
  chips: Point;
  store: Box;
  view: Box;
  user: Point;
  userRuns: Bend | null;
  viewRuns: Bend[];
  raiser: Route;
  resolver: Route;
  pools: PoolSpot[];
};

export const chipAt = (chips: Point, command: Command): Point => ({
  x: chips.x,
  y: chips.y + ORDER.indexOf(command) * CHIP_GAP,
});

export const chipOf = (chips: Point, command: Command): Box =>
  commandChipBox(chipAt(chips, command), COMMANDS[command]);

const rightEnd = (chips: Point, command: Command): Point => {
  const box = chipOf(chips, command);
  return { x: box.x + box.width, y: box.y + box.height / 2 };
};

const WIDE_CHIPS = { x: 270, y: 66 };

export const WIDE: CommandsScene = {
  width: 940,
  height: 476,
  program: { x: 250, y: 16, width: 370, height: 312 },
  chips: WIDE_CHIPS,
  store: { x: 270, y: 356, width: 330, height: 100 },
  view: { x: 650, y: 16, width: 272, height: 226 },
  user: { x: 786, y: 300 },
  userRuns: { from: { x: 766, y: 296 }, to: rightEnd(WIDE_CHIPS, 'answer'), via: { x: 690, y: 236 } },
  viewRuns: [
    { from: { x: 650, y: 96 }, to: rightEnd(WIDE_CHIPS, 'list'), via: { x: 580, y: 96 } },
    { from: { x: 650, y: 140 }, to: rightEnd(WIDE_CHIPS, 'show'), via: { x: 620, y: 160 } },
  ],
  raiser: {
    from: { x: -40, y: 86 },
    legs: [{ to: { x: 226, y: 86 }, tag: 'above' }],
    exit: { x: -40, y: 40 },
  },
  resolver: {
    from: { x: -40, y: 300 },
    legs: [
      { to: { x: 226, y: 136 }, via: { x: 120, y: 200 }, tag: 'above' },
      { to: { x: 226, y: 286 }, via: { x: 180, y: 220 }, tag: 'below' },
    ],
    exit: { x: -40, y: 420 },
  },
  pools: [
    { at: { x: 435, y: 200 }, r: 260, colour: 'blue' },
    { at: { x: 786, y: 160 }, r: 220, colour: 'cyan' },
    { at: { x: 435, y: 400 }, r: 200, colour: 'mint' },
  ],
};

export const TALL: CommandsScene = {
  width: 360,
  height: 812,
  program: { x: 6, y: 6, width: 348, height: 306 },
  chips: { x: 18, y: 56 },
  store: { x: 16, y: 330, width: 328, height: 100 },
  view: { x: 6, y: 460, width: 348, height: 226 },
  user: { x: 180, y: 734 },
  userRuns: null,
  viewRuns: [],
  raiser: {
    from: { x: 400, y: 30 },
    legs: [{ to: { x: 316, y: 92 }, via: { x: 380, y: 60 }, tag: 'above' }],
    exit: { x: 400, y: 120 },
  },
  resolver: {
    from: { x: 400, y: 300 },
    legs: [
      { to: { x: 300, y: 126 }, via: { x: 380, y: 220 }, tag: 'above' },
      { to: { x: 180, y: 330 }, via: { x: 330, y: 320 }, tag: 'right' },
    ],
    exit: { x: 400, y: 420 },
  },
  pools: [
    { at: { x: 180, y: 160 }, r: 220, colour: 'blue' },
    { at: { x: 180, y: 380 }, r: 180, colour: 'mint' },
    { at: { x: 180, y: 600 }, r: 220, colour: 'cyan' },
  ],
};

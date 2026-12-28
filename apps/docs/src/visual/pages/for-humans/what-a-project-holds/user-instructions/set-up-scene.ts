import type { Leg, Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { SheetLine } from '@/figure/drawings/sheet';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';
import type { Note } from '@/visual/pages/for-humans/scope-note';

import { INIT_LINES, NOTICE_LINES, QUESTION_LINES } from './set-up-story';

export type SetUpScene = {
  width: number;
  height: number;
  chip: Point;
  output: { x: number; y: number; width: number };
  user: { outline: Box; face: Point; choice: Point; file: Row; answer: Row; empty: Point; note: Note };
  question: { x: number; y: number; width: number };
  project: { outline: Box; manual: Row; need: Row; note: Note };
  engine: { outline: Box; guide: Row };
  agent: { from: Point; chip: Leg; guide: Leg; project: Leg; question: Leg; user: Leg };
  pools: PoolSpot[];
};

const WIDE: SetUpScene = {
  width: 940,
  height: 424,
  chip: { x: 500, y: 20 },
  output: { x: 500, y: 76, width: 420 },
  user: {
    outline: { x: 110, y: 20, width: 330, height: 96 },
    face: { x: 50, y: 60 },
    choice: { x: 4, y: 128 },
    file: { x: 126, y: 50, width: 120 },
    answer: { x: 258, y: 50, width: 166 },
    empty: { x: 275, y: 73 },
    note: { at: { x: 440, y: 132 }, anchor: 'end' },
  },
  question: { x: 500, y: 228, width: 320 },
  project: {
    outline: { x: 30, y: 176, width: 410, height: 72 },
    manual: { x: 46, y: 194, width: 150 },
    need: { x: 212, y: 194, width: 212 },
    note: { at: { x: 440, y: 266 }, anchor: 'end' },
  },
  engine: { outline: { x: 30, y: 300, width: 410, height: 72 }, guide: { x: 46, y: 318, width: 230 } },
  agent: {
    from: { x: 980, y: 40 },
    chip: { to: { x: 472, y: 40 }, tag: 'below' },
    guide: { to: { x: 300, y: 336 }, tag: 'right' },
    project: { to: { x: 472, y: 212 }, tag: 'below' },
    question: { to: { x: 852, y: 260 }, tag: 'below' },
    user: { to: { x: 472, y: 68 }, tag: 'below' },
  },
  pools: [
    { at: { x: 240, y: 260 }, r: 260, colour: 'cyan' },
    { at: { x: 700, y: 200 }, r: 260, colour: 'mint' },
  ],
};

const TALL_OUTPUT = { x: 12, y: 80, width: 336 };
const TALL_USER_TOP =
  TALL_OUTPUT.y +
  Math.max(
    sheetHeight({ ...TALL_OUTPUT, isNote: true }, NOTICE_LINES),
    sheetHeight({ ...TALL_OUTPUT, isNote: true }, INIT_LINES),
  ) +
  100;

const TALL: SetUpScene = {
  width: 360,
  height: TALL_USER_TOP + 548,
  chip: { x: 12, y: 28 },
  output: TALL_OUTPUT,
  user: {
    outline: { x: 12, y: TALL_USER_TOP, width: 336, height: 82 },
    face: { x: 36, y: TALL_USER_TOP - 64 },
    choice: { x: 76, y: TALL_USER_TOP - 80 },
    file: { x: 28, y: TALL_USER_TOP + 28, width: 120 },
    answer: { x: 160, y: TALL_USER_TOP + 28, width: 172 },
    empty: { x: 180, y: TALL_USER_TOP + 51 },
    note: { at: { x: 348, y: TALL_USER_TOP + 104 }, anchor: 'end' },
  },
  question: { x: 12, y: TALL_USER_TOP + 132, width: 300 },
  project: {
    outline: { x: 12, y: TALL_USER_TOP + 280, width: 336, height: 72 },
    manual: { x: 28, y: TALL_USER_TOP + 298, width: 130 },
    need: { x: 170, y: TALL_USER_TOP + 298, width: 162 },
    note: { at: { x: 348, y: TALL_USER_TOP + 270 }, anchor: 'end' },
  },
  engine: {
    outline: { x: 12, y: TALL_USER_TOP + 432, width: 336, height: 72 },
    guide: { x: 28, y: TALL_USER_TOP + 450, width: 230 },
  },
  agent: {
    from: { x: 400, y: 48 },
    chip: { to: { x: 326, y: 48 }, tag: 'above' },
    guide: { to: { x: 290, y: TALL_USER_TOP + 468 }, tag: 'below' },
    project: { to: { x: 180, y: TALL_USER_TOP + 386 }, tag: 'right' },
    question: { to: { x: 334, y: TALL_USER_TOP + 164 }, tag: 'below' },
    user: { to: { x: 326, y: TALL_USER_TOP - 30 }, tag: 'left' },
  },
  pools: [
    { at: { x: 180, y: 300 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: TALL_USER_TOP + 360 }, r: 220, colour: 'cyan' },
  ],
};

export const SET_UP_SCENES = { wide: WIDE, tall: TALL } as const;

export const routeOf = ({ agent }: SetUpScene): Route => ({
  from: agent.from,
  legs: [agent.chip, agent.guide, agent.project, agent.question, agent.user, agent.chip],
});

export const outputBox = (scene: SetUpScene, lines: SheetLine[]): Box => ({
  ...scene.output,
  height: sheetHeight({ ...scene.output, isNote: true }, lines),
});

export const questionBox = (scene: SetUpScene): Box => ({
  ...scene.question,
  height: sheetHeight({ ...scene.question, isNote: true }, QUESTION_LINES),
});

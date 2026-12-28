import type { Leg } from '@/figure/agent/route';
import type { Bend } from '@/figure/drawings/flow';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

export type ProjectScene = { place: Box; manuals: Row; calls: Bend };

export type Visitor = { from: Point; chip: Leg; exit: Point };

export type Scene = {
  width: number;
  height: number;
  first: ProjectScene;
  second: ProjectScene;
  program: Box;
  version: Point;
  groups: { caption: Point; chip: Point }[];
  firstAgent: Visitor;
  secondAgent: Visitor;
};

export const WIDE: Scene = {
  width: 940,
  height: 410,
  first: {
    place: { x: 20, y: 14, width: 300, height: 171 },
    manuals: { x: 44, y: 76, width: 252 },
    calls: { from: { x: 296, y: 94 }, to: { x: 380, y: 120 }, via: { x: 344, y: 100 } },
  },
  second: {
    place: { x: 20, y: 219, width: 300, height: 171 },
    manuals: { x: 44, y: 281, width: 252 },
    calls: { from: { x: 296, y: 299 }, to: { x: 380, y: 275 }, via: { x: 344, y: 295 } },
  },
  program: { x: 380, y: 14, width: 540, height: 376 },
  version: { x: 816, y: 48 },
  groups: [
    { caption: { x: 404, y: 96 }, chip: { x: 604, y: 72 } },
    { caption: { x: 404, y: 148 }, chip: { x: 604, y: 124 } },
    { caption: { x: 404, y: 200 }, chip: { x: 604, y: 176 } },
    { caption: { x: 404, y: 252 }, chip: { x: 604, y: 228 } },
    { caption: { x: 404, y: 304 }, chip: { x: 604, y: 280 } },
    { caption: { x: 404, y: 356 }, chip: { x: 604, y: 332 } },
  ],
  firstAgent: { from: { x: -40, y: 140 }, chip: { to: { x: 842, y: 144 }, tag: 'right' }, exit: { x: 990, y: 110 } },
  secondAgent: { from: { x: -40, y: 340 }, chip: { to: { x: 852, y: 248 }, tag: 'right' }, exit: { x: 990, y: 296 } },
};

export const TALL: Scene = {
  width: 360,
  height: 746,
  first: {
    place: { x: 6, y: 6, width: 170, height: 128 },
    manuals: { x: 20, y: 74, width: 142 },
    calls: { from: { x: 91, y: 110 }, to: { x: 120, y: 180 }, via: { x: 96, y: 150 } },
  },
  second: {
    place: { x: 184, y: 6, width: 170, height: 128 },
    manuals: { x: 198, y: 74, width: 142 },
    calls: { from: { x: 269, y: 110 }, to: { x: 240, y: 180 }, via: { x: 264, y: 150 } },
  },
  program: { x: 6, y: 180, width: 348, height: 556 },
  version: { x: 262, y: 214 },
  groups: [
    { caption: { x: 26, y: 256 }, chip: { x: 24, y: 266 } },
    { caption: { x: 26, y: 334 }, chip: { x: 24, y: 344 } },
    { caption: { x: 26, y: 412 }, chip: { x: 24, y: 422 } },
    { caption: { x: 26, y: 490 }, chip: { x: 24, y: 500 } },
    { caption: { x: 26, y: 568 }, chip: { x: 24, y: 578 } },
    { caption: { x: 26, y: 646 }, chip: { x: 24, y: 656 } },
  ],
  firstAgent: { from: { x: 91, y: -30 }, chip: { to: { x: 264, y: 364 }, tag: 'right' }, exit: { x: 400, y: 330 } },
  secondAgent: { from: { x: 269, y: -30 }, chip: { to: { x: 272, y: 520 }, tag: 'right' }, exit: { x: 400, y: 548 } },
};

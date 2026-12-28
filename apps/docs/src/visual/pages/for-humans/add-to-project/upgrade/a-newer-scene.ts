import type { Box, Point } from '@/figure/look/point';
import type { RecordLayout } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine-record';
import type { HistoryLayout } from '@/visual/pages/for-humans/add-to-project/source-and-project/history';

import { type PictureLayout, TALL_PICTURE, WIDE_PICTURE } from './picture-layout';

export type NewerScene = PictureLayout & {
  width: number;
  height: number;
  project: Box;
  record: RecordLayout;
  history: HistoryLayout;
  beads: { earlier: number[]; install: number; work: number[]; upgrade: number };
  agent: { from: Point; atRecord: Point; exit: Point };
};

export const WIDE: NewerScene = {
  ...WIDE_PICTURE,
  width: 940,
  height: 320,
  project: { x: 310, y: 14, width: 610, height: 156 },
  record: { card: { x: 720, y: 71 }, versionAt: { x: 746, y: 138 } },
  history: { outline: { x: 310, y: 194, width: 610, height: 112 }, rail: { from: 330, to: 900, y: 232 } },
  beads: { earlier: [360], install: 420, work: [490, 550], upgrade: 660 },
  agent: { from: { x: -40, y: 288 }, atRecord: { x: 910, y: 93 }, exit: { x: 990, y: 300 } },
};

export const TALL: NewerScene = {
  ...TALL_PICTURE,
  width: 360,
  height: 512,
  project: { x: 6, y: 202, width: 348, height: 190 },
  record: { card: { x: 20, y: 326 }, versionAt: { x: 212, y: 353 } },
  history: { outline: { x: 6, y: 410, width: 348, height: 92 }, rail: { from: 20, to: 340, y: 442 } },
  beads: { earlier: [34], install: 80, work: [140, 190], upgrade: 270 },
  agent: { from: { x: -40, y: 166 }, atRecord: { x: 310, y: 350 }, exit: { x: 400, y: 480 } },
};

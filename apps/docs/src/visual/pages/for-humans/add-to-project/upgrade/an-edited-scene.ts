import type { TagSide } from '@/figure/agent/name-tag';
import type { Route } from '@/figure/agent/route';
import type { Box, Point } from '@/figure/look/point';
import { besideChip } from '@/visual/pages/for-humans/add-to-project/source-and-project/command';
import type { RecordLayout } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine-record';
import type { Bead, HistoryLayout } from '@/visual/pages/for-humans/add-to-project/source-and-project/history';
import type { WorkspaceRow } from '@/visual/pages/for-humans/add-to-project/source-and-project/workspace';
import type { Row } from '@/visual/pages/for-humans/parts';

import { EDIT_STEP, FINISH, FINISH_STEP, UPGRADE } from './an-edited-story';
import { type PictureLayout, TALL_PICTURE, WIDE_PICTURE } from './picture-layout';

export type EditedScene = PictureLayout & {
  width: number;
  height: number;
  project: Box;
  record: RecordLayout;
  workspace: { folder: Box; rows: Record<WorkspaceRow, Row> };
  history: HistoryLayout;
  beads: { earlier: number[]; install: number; upgrade: number; work: number[]; edit: number; next: number };
  agent: { from: Point; atMerged: Point; mergedTag: TagSide; exit: Point };
  nextFrom: Point;
  note: Point;
};

export const WIDE: EditedScene = {
  ...WIDE_PICTURE,
  width: 940,
  height: 422,
  project: { x: 310, y: 14, width: 610, height: 258 },
  record: { card: { x: 720, y: 71 }, versionAt: { x: 746, y: 138 } },
  workspace: {
    folder: { x: 330, y: 160, width: 570, height: 96 },
    rows: {
      old: { x: 346, y: 200, width: 124 },
      new: { x: 482, y: 200, width: 124 },
      local: { x: 618, y: 200, width: 124 },
      merged: { x: 754, y: 200, width: 130 },
    },
  },
  history: { outline: { x: 310, y: 296, width: 610, height: 112 }, rail: { from: 330, to: 900, y: 334 } },
  beads: { earlier: [350], install: 400, upgrade: 470, work: [530], edit: 590, next: 780 },
  agent: { from: { x: -40, y: 288 }, atMerged: { x: 900, y: 220 }, mergedTag: 'above', exit: { x: 990, y: 380 } },
  nextFrom: { x: 990, y: 220 },
  note: { x: 150, y: 336 },
};

export const TALL: EditedScene = {
  ...TALL_PICTURE,
  width: 360,
  height: 686,
  project: { x: 6, y: 202, width: 348, height: 340 },
  record: { card: { x: 20, y: 332 }, versionAt: { x: 212, y: 359 } },
  workspace: {
    folder: { x: 20, y: 392, width: 320, height: 138 },
    rows: {
      old: { x: 36, y: 430, width: 140 },
      new: { x: 184, y: 430, width: 140 },
      local: { x: 36, y: 476, width: 140 },
      merged: { x: 184, y: 476, width: 140 },
    },
  },
  history: { outline: { x: 6, y: 576, width: 348, height: 100 }, rail: { from: 20, to: 340, y: 610 } },
  beads: { earlier: [], install: 44, upgrade: 116, work: [164], edit: 212, next: 290 },
  agent: { from: { x: -40, y: 166 }, atMerged: { x: 300, y: 396 }, mergedTag: 'left', exit: { x: 400, y: 634 } },
  nextFrom: { x: 400, y: 396 },
  note: { x: 180, y: 563 },
};

export const agentRoute = (layout: EditedScene): Route => ({
  from: layout.agent.from,
  legs: [
    { to: besideChip(layout.chip, UPGRADE), tag: 'right' },
    { to: layout.agent.atMerged, tag: layout.agent.mergedTag },
  ],
  exit: layout.agent.exit,
});

export const nextAgentRoute = (layout: EditedScene): Route => ({
  from: layout.nextFrom,
  legs: [
    { to: layout.agent.atMerged, tag: layout.agent.mergedTag },
    { to: besideChip(layout.chip, FINISH), tag: 'above' },
  ],
  exit: layout.agent.exit,
});

export const beadsOf = (layout: EditedScene): Bead[] => [
  ...layout.beads.earlier.map(x => ({ x, step: EDIT_STEP })),
  { x: layout.beads.install, label: 'install', step: EDIT_STEP },
  { x: layout.beads.upgrade, label: 'upgrade', step: EDIT_STEP },
  ...layout.beads.work.map(x => ({ x, step: EDIT_STEP })),
  { x: layout.beads.edit, label: 'edit', step: EDIT_STEP, delay: 1100 },
  { x: layout.beads.next, label: 'upgrade', step: FINISH_STEP, delay: 1600 },
];

import type { TagSide } from '@/figure/agent/name-tag';
import type { Route } from '@/figure/agent/route';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';
import type { WorkspaceRow } from '@/visual/pages/for-humans/add-to-project/source-and-project/workspace';
import type { Row } from '@/visual/pages/for-humans/parts';

import { QUESTION } from './in-the-workspace-story';

export type DiffBend = { from: Point; to: Point; via?: Point; label: Point; anchor: 'start' | 'middle' | 'end' };

export type WorkspaceScene = {
  width: number;
  height: number;
  folder: Box;
  rows: Record<WorkspaceRow, Row>;
  noteInsets: Record<WorkspaceRow, number>;
  sourceDiff: DiffBend;
  projectDiff: DiffBend;
  user: Point;
  question: { x: number; y: number; width: number };
  note: Point;
  agent: { from: Point; atDiffs: Point; diffsTag: TagSide; atMerged: Point; atUser: Point; exit: Point };
};

const EDGE = 14;

const heightOf = (layout: Omit<WorkspaceScene, 'height'>): number =>
  Math.max(layout.folder.y + layout.folder.height, layout.question.y + sheetHeight(layout.question, QUESTION)) + EDGE;

const wideScene = (): WorkspaceScene => {
  const layout: Omit<WorkspaceScene, 'height'> = {
    width: 940,
    folder: { x: 330, y: 14, width: 570, height: 192 },
    rows: {
      old: { x: 346, y: 54, width: 196 },
      new: { x: 640, y: 54, width: 244 },
      local: { x: 640, y: 100, width: 244 },
      merged: { x: 640, y: 150, width: 244 },
    },
    noteInsets: { old: 110, new: 110, local: 110, merged: 110 },
    sourceDiff: { from: { x: 542, y: 74 }, to: { x: 640, y: 74 }, label: { x: 591, y: 64 }, anchor: 'middle' },
    projectDiff: {
      from: { x: 542, y: 74 },
      via: { x: 596, y: 120 },
      to: { x: 640, y: 120 },
      label: { x: 628, y: 146 },
      anchor: 'end',
    },
    user: { x: 44, y: 40 },
    question: { x: 20, y: 74, width: 260 },
    note: { x: 160, y: 100 },
    agent: {
      from: { x: -40, y: 120 },
      atDiffs: { x: 444, y: 116 },
      diffsTag: 'left',
      atMerged: { x: 900, y: 170 },
      atUser: { x: 210, y: 40 },
      exit: { x: 990, y: 200 },
    },
  };
  return { ...layout, height: heightOf(layout) };
};

const tallScene = (): WorkspaceScene => {
  const layout: Omit<WorkspaceScene, 'height'> = {
    width: 360,
    folder: { x: 20, y: 6, width: 320, height: 236 },
    rows: {
      old: { x: 36, y: 44, width: 288 },
      new: { x: 160, y: 94, width: 168 },
      local: { x: 160, y: 140, width: 168 },
      merged: { x: 36, y: 190, width: 250 },
    },
    noteInsets: { old: 190, new: 96, local: 96, merged: 106 },
    sourceDiff: {
      from: { x: 144, y: 84 },
      via: { x: 144, y: 114 },
      to: { x: 160, y: 114 },
      label: { x: 36, y: 119 },
      anchor: 'start',
    },
    projectDiff: {
      from: { x: 144, y: 84 },
      via: { x: 144, y: 160 },
      to: { x: 160, y: 160 },
      label: { x: 36, y: 165 },
      anchor: 'start',
    },
    user: { x: 30, y: 276 },
    question: { x: 6, y: 308, width: 348 },
    note: { x: 180, y: 284 },
    agent: {
      from: { x: -40, y: 276 },
      atDiffs: { x: 140, y: 90 },
      diffsTag: 'right',
      atMerged: { x: 306, y: 210 },
      atUser: { x: 200, y: 276 },
      exit: { x: 400, y: 276 },
    },
  };
  return { ...layout, height: heightOf(layout) };
};

export const WIDE = wideScene();
export const TALL = tallScene();

export const agentRoute = (layout: WorkspaceScene): Route => ({
  from: layout.agent.from,
  legs: [
    { to: layout.agent.atDiffs, tag: layout.agent.diffsTag },
    { to: layout.agent.atMerged, tag: 'above' },
    { to: layout.agent.atUser, tag: 'right' },
    { to: layout.agent.atMerged, tag: 'above' },
  ],
  exit: layout.agent.exit,
});

export const noteAt = (layout: WorkspaceScene, id: WorkspaceRow): Point => {
  const row = layout.rows[id];
  return { x: row.x + layout.noteInsets[id], y: row.y + 25 };
};

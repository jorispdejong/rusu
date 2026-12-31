import type { Route } from '@/figure/agent/route';
import { commandChipBox } from '@/figure/drawings/command-chip';
import { ROW_HEIGHT } from '@/figure/drawings/folder-row';
import type { Plan } from '@/figure/drawings/plan-tree';
import type { Box, Point } from '@/figure/look/point';

import { BLOCK_HEIGHT } from './block';
import { CHIP_HEIGHT, chipWidth } from './work-group';

export type Row = { x: number; y: number; width: number };

const KEEP_GAP = 14;
const CHIP_STAND_GAP = 18;

export const chipBox = (at: Point, name: string): Box => ({ ...at, width: chipWidth(name), height: CHIP_HEIGHT });

export const blockBox = (row: Row): Box => ({ ...row, height: BLOCK_HEIGHT });

export const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });

export const openPlan = (id: string, label: string, at: Point, parent?: string): Plan => ({
  id,
  label,
  ...at,
  state: 'open',
  parent,
});

export const standBy = (box: Box): Point => ({ x: box.x + box.width + KEEP_GAP, y: box.y + box.height / 2 });

export const besideChip = (at: Point, command: string): Point => {
  const chip = commandChipBox(at, command);
  return { x: chip.x + chip.width + CHIP_STAND_GAP, y: chip.y + chip.height / 2 };
};

export const keeperRoute = (home: Point, kept: Box[]): Route => ({
  from: home,
  legs: kept.flatMap(box => [{ to: standBy(box), tag: 'right' as const }, { to: home }]),
});

export const markOf = (box: Box): Point => ({ x: box.x + box.width - 2, y: box.y + 2 });

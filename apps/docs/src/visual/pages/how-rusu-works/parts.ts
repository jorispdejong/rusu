import type { Route } from '@/figure/agent/route';
import { fileWidth } from '@/figure/drawings/file-card';
import type { Plan } from '@/figure/drawings/plan-tree';
import type { Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';

import { BLOCK_HEIGHT } from './block';
import { CHIP_HEIGHT, chipWidth } from './work-group';

export type Box = { x: number; y: number; width: number; height: number };

export type Row = { x: number; y: number; width: number };

const CARD_HEIGHT = 44;
const CAPSULE_HEIGHT = 30;
const CAPSULE_NAME = 14;
const CAPSULE_ROOM = 30;
const KEEP_GAP = 14;

export const cardBox = (at: Point, name: string): Box => ({ ...at, width: fileWidth(name), height: CARD_HEIGHT });

export const chipBox = (at: Point, name: string): Box => ({ ...at, width: chipWidth(name), height: CHIP_HEIGHT });

export const blockBox = (row: Row): Box => ({ ...row, height: BLOCK_HEIGHT });

export const capsuleBox = (plan: Pick<Plan, 'x' | 'y' | 'label'>): Box => {
  const width = Math.round(monoWidth(plan.label, CAPSULE_NAME) + CAPSULE_ROOM);
  return { x: plan.x - width / 2, y: plan.y, width, height: CAPSULE_HEIGHT };
};

export const openPlan = (id: string, label: string, at: Point, parent?: string): Plan => ({
  id,
  label,
  ...at,
  state: 'open',
  parent,
});

export const standBy = (box: Box): Point => ({ x: box.x + box.width + KEEP_GAP, y: box.y + box.height / 2 });

export const keeperRoute = (home: Point, kept: Box[]): Route => ({
  from: home,
  legs: kept.flatMap(box => [{ to: standBy(box), tag: 'right' as const }, { to: home }]),
});

export const markOf = (box: Box): Point => ({ x: box.x + box.width - 2, y: box.y + 2 });

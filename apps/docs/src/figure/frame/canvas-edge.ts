import type { Point } from '@/figure/look/point';

export const SOFT_EDGE = 22;

export type Canvas = { width: number; height: number };

const shareIn = (distance: number): number => Math.min(Math.max(distance / SOFT_EDGE, 0), 1);

export const edgeFade = (point: Point, canvas: Canvas): number =>
  shareIn(Math.min(point.x, canvas.width - point.x)) * shareIn(Math.min(point.y, canvas.height - point.y));

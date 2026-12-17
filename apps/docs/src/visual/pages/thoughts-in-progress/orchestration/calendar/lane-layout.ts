import type { Point } from '@/figure/look/point';

export type Box = { x: number; y: number; width: number; height: number };

export type Track = { x: number; y: number; width: number };

export type LanePlace = { card: Box; name: Point; example: Point; track: Track };

export type Span = { from: number; to: number };

const LANE_GAP = 10;
const EDGE = 16;

export const WIDE_WIDTH = 940;
export const TALL_WIDTH = 360;
export const WIDE_LANE = 68;
export const TALL_LANE = 120;

export const wideLane = (index: number, height = WIDE_LANE, top = EDGE): LanePlace => {
  const y = top + index * (height + LANE_GAP);
  const middle = y + height / 2;
  return {
    card: { x: EDGE, y, width: WIDE_WIDTH - EDGE * 2, height },
    name: { x: 40, y: middle - 4 },
    example: { x: 40, y: middle + 17 },
    track: { x: 320, y: middle - 4, width: 570 },
  };
};

export const tallLane = (index: number, height = TALL_LANE, top = EDGE): LanePlace => {
  const y = top + index * (height + LANE_GAP);
  return {
    card: { x: 6, y, width: TALL_WIDTH - 12, height },
    name: { x: 24, y: y + 28 },
    example: { x: 24, y: y + 48 },
    track: { x: 30, y: y + 84, width: 300 },
  };
};

export const lanesHeight = (count: number, height: number): number =>
  EDGE * 2 + count * height + (count - 1) * LANE_GAP;

export const along = (track: Track, share: number): number => track.x + track.width * share;

export const spotOn = (track: Track, share: number): Point => ({ x: along(track, share), y: track.y });

export const atRestOnly = (stepCount: number): number => stepCount + 1;

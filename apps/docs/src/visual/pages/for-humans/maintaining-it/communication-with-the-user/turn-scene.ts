import type { Box, Point } from '@/figure/look/point';

export const TURN_WIDTH = 400;
export const TURN_HEIGHT = 440;

export const PROMPT_STEP = 1;
export const MANUAL_STEP = 2;
export const CROSSROAD_STEP = 3;

export const CROSSROAD = 'a refund limit?';
export const PROMPT: Box = { x: 12, y: 28, width: 168, height: 110 };
export const MANUALS: Box = { x: 204, y: 28, width: 184, height: 110 };
export const REFUNDS: Box = { x: 12, y: 168, width: 168, height: 136 };
export const LOWER_RIGHT: Box = { x: 204, y: 168, width: 184, height: 190 };
export const USER_AT: Point = { x: 296, y: 386 };
export const ANSWER_LINE: Point = { x: REFUNDS.x + 30, y: REFUNDS.y + 106 };

export const STAND: Record<'prompt' | 'manuals' | 'crossroad' | 'right', Point> = {
  prompt: { x: 96, y: 152 },
  manuals: { x: 296, y: 152 },
  crossroad: { x: 192, y: 273 },
  right: { x: 192, y: 214 },
};

export const CROSSROAD_BOX: Box = { x: REFUNDS.x + 12, y: REFUNDS.y + 86, width: 144, height: 34 };

export type Presence = 'there' | 'away';

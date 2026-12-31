import type { Box, Point } from '@/figure/look/point';

export const BUBBLE_CORNER = 16;
export const BUBBLE_TEXT_SIZE = 14.5;
export const BUBBLE_LEADING = 21;
export const BUBBLE_PAD_X = 14;
export const BUBBLE_PAD_Y = 9;
export const OPTION_INSET = 26;
export const OPTION_HEIGHT = 27;

const FIRST_BASELINE = 24;
const TITLE_ROOM = 35;

export const bubbleLineAt = (box: Box, line: number): Point => ({
  x: box.x + BUBBLE_PAD_X,
  y: box.y + FIRST_BASELINE + line * BUBBLE_LEADING,
});

const optionsHead = (hasQuestion: boolean): number => TITLE_ROOM + (hasQuestion ? BUBBLE_LEADING : 0);

export const optionsHeight = (optionCount: number, hasQuestion: boolean): number =>
  optionsHead(hasQuestion) + optionCount * OPTION_HEIGHT + BUBBLE_PAD_Y;

export const optionAt = (box: Box, index: number, hasQuestion: boolean): Point => ({
  x: box.x + BUBBLE_PAD_X,
  y: box.y + optionsHead(hasQuestion) + (index + 0.5) * OPTION_HEIGHT,
});

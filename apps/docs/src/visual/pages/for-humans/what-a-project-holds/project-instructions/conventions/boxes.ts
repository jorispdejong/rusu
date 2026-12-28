import type { SheetLine } from '@/figure/drawings/sheet';
import { type SheetSpot, sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Box } from '@/figure/look/point';

export const sheetBox = (spot: SheetSpot, lines: SheetLine[]): Box => ({
  x: spot.x,
  y: spot.y,
  width: spot.width,
  height: sheetHeight(spot, lines),
});

export const middleY = (box: Box): number => box.y + box.height / 2;

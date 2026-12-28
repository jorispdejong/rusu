import type { SheetLine } from '@/figure/drawings/sheet';
import { lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import type { Box, Point } from '@/figure/look/point';

export const SHEET_CORNER = 20;

const LINE_REACH = 6;

export const sheetBox = (at: Point, width: number, lines: SheetLine[], isNote = false): Box => ({
  ...at,
  width,
  height: sheetHeight({ ...at, width, isNote }, lines),
});

export const lineBox = (sheet: Box, lines: SheetLine[], index: number, isNote = false): Box => {
  const { x, y, width, height } = lineBoxes({ ...sheet, isNote }, lines)[index]!;
  return { x: x - LINE_REACH, y, width: width + LINE_REACH * 2, height };
};

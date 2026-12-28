import type { SheetLine } from '@/figure/drawings/sheet';
import { lineBoxes } from '@/figure/drawings/sheet-layout';
import type { Box } from '@/figure/look/point';

const LINE_REACH = 6;

export const lineBox = (sheet: Box, lines: SheetLine[], index: number, isNote = false): Box => {
  const { x, y, width, height } = lineBoxes({ ...sheet, isNote }, lines)[index]!;
  return { x: x - LINE_REACH, y, width: width + LINE_REACH * 2, height };
};

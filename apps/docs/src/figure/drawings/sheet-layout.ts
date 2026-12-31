import type { Box, Point } from '@/figure/look/point';

export const SHEET_CORNER = 20;

export const LINE_CORNER = 11;

export const SHEET_HEAD = 50;

const NOTE_HEAD = 30;

export type SheetLineKind = 'rule' | 'link' | 'name' | 'note' | 'quote' | 'mono';

export type SheetSpot = { x: number; y: number; width: number; isNote?: boolean };

export type LineBox = { x: number; y: number; width: number; height: number; rows: string[] };

const INSET = 16;
const FIRST_GAP = 10;
const FOOT = 14;
const ROW = 21;
const BOX_PAD = 9;
const BOX_GAP = 8;
const BOXED_TEXT_INSET = 26;
const PLAIN_TEXT_INSET = 14;
const CHECK_ROOM = 34;
const PLAIN_ROW = 22;
const CHAR_WIDTH = 6.4;

export const isBoxed = (kind: SheetLineKind): boolean => kind === 'rule' || kind === 'link';

const BOXED_BASELINE = 21;
const PLAIN_BASELINE = 16;
const MARK_DROP = 16;
const MARK_INSET = 17;

export const textInset = (kind: SheetLineKind): number => (isBoxed(kind) ? BOXED_TEXT_INSET : PLAIN_TEXT_INSET);

export const lineTextAt = (box: Box, kind: SheetLineKind = 'rule'): Point => ({
  x: box.x + textInset(kind),
  y: box.y + (isBoxed(kind) ? BOXED_BASELINE : PLAIN_BASELINE),
});

export const lineMarkAt = (box: Box): Point => ({ x: box.x + box.width - MARK_INSET, y: box.y + MARK_DROP });

export const kindOf = (sheet: SheetSpot, kind: SheetLineKind | undefined): SheetLineKind =>
  kind ?? (sheet.isNote ? 'note' : 'rule');

export const wrapText = (text: string, maxChars: number): string[] =>
  text.split(' ').reduce<string[]>((rows, word) => {
    const last = rows.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= maxChars) return [...rows.slice(0, -1), `${last} ${word}`];
    return [...rows, word];
  }, []);

type LaidLine = { text: string; kind?: SheetLineKind; change?: { before?: { text: string; kind?: SheetLineKind } } };

export const rowHeight = (kind: SheetLineKind): number => (isBoxed(kind) ? ROW : PLAIN_ROW);

export const boxHeight = (kind: SheetLineKind, rows: number): number =>
  rows * rowHeight(kind) + (isBoxed(kind) ? BOX_PAD * 2 : 0);

export const lineRows = (kind: SheetLineKind, text: string, boxWidth: number): string[] =>
  isBoxed(kind) ? wrapText(text, Math.floor((boxWidth - BOXED_TEXT_INSET - CHECK_ROOM) / CHAR_WIDTH)) : [text];

export const lineBoxes = (sheet: SheetSpot, lines: LaidLine[]): LineBox[] =>
  lines.reduce<LineBox[]>((boxes, line, index) => {
    const kind = kindOf(sheet, line.kind);
    const previous = boxes.at(-1);
    const previousKind = kindOf(sheet, lines[index - 1]?.kind);
    const gap = previous && isBoxed(kind) && isBoxed(previousKind) ? BOX_GAP : 0;
    const width = sheet.width - INSET * 2;
    const rows = lineRows(kind, line.text, width);
    const before = line.change?.before;
    const beforeKind = kindOf(sheet, before?.kind ?? line.kind);
    const height = Math.max(
      boxHeight(kind, rows.length),
      before ? boxHeight(beforeKind, lineRows(beforeKind, before.text, width).length) : 0,
    );
    return [
      ...boxes,
      {
        x: sheet.x + INSET,
        y: previous
          ? previous.y + previous.height + gap
          : sheet.y + (sheet.isNote ? NOTE_HEAD : SHEET_HEAD + FIRST_GAP),
        width,
        height,
        rows,
      },
    ];
  }, []);

export const sheetHeight = (sheet: SheetSpot, lines: LaidLine[]): number => {
  const last = lineBoxes(sheet, lines).at(-1);
  return last ? last.y + last.height + FOOT - sheet.y : (sheet.isNote ? NOTE_HEAD : SHEET_HEAD) + FOOT;
};

export const sheetBox = (sheet: SheetSpot, lines: LaidLine[]): Box => ({
  x: sheet.x,
  y: sheet.y,
  width: sheet.width,
  height: sheetHeight(sheet, lines),
});

export const noteHeight = (lineCount: number): number => NOTE_HEAD + lineCount * PLAIN_ROW + FOOT;

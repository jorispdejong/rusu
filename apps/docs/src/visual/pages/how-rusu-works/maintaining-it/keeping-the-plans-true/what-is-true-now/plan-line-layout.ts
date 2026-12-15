import type { TypedLook } from '@/figure/acts/typed-line';
import { SHEET_HEAD } from '@/figure/drawings/sheet-layout';
import type { Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import type { CurrentStep } from '@/figure/player/step-sequence';

export type PlanLine = {
  text: string;
  look?: TypedLook | 'heading';
  change?: { at: number; to?: string };
  markerAt?: number;
};

export type LineMoment = 'before' | 'acting' | 'after';

export const LINE_SIZE = 14;
const TEXT_UNIT = 0.44;
const HEADING_HEIGHT = 30;
const LINE_HEIGHT = 27;
const LINE_INSET = 30;
const FIRST_BASELINE = 30;
const SHEET_FOOT = 20;

export const momentOf = (line: PlanLine, step: CurrentStep): LineMoment => {
  if (!line.change) return 'after';
  if (step === null || step > line.change.at) return 'after';
  return step === line.change.at ? 'acting' : 'before';
};

const isGone = (line: PlanLine, step: CurrentStep): boolean =>
  line.change !== undefined && line.change.to === undefined && momentOf(line, step) !== 'before';

const heightOf = (line: PlanLine): number => (line.look === 'heading' ? HEADING_HEIGHT : LINE_HEIGHT);

export const linesHeight = (lines: PlanLine[], step: CurrentStep): number =>
  lines.filter(line => !isGone(line, step)).reduce((total, line) => total + heightOf(line), 0);

export const lineWidth = (text: string, look: TypedLook): number =>
  look === 'mono' ? monoWidth(text, LINE_SIZE) : text.length * LINE_SIZE * TEXT_UNIT;

export const firstLineSpot = (sheet: Point): Point => ({
  x: sheet.x + LINE_INSET,
  y: sheet.y + SHEET_HEAD + FIRST_BASELINE,
});

export const lineSpot = (sheet: Point, lines: PlanLine[], index: number, step: CurrentStep = null): Point => {
  const first = firstLineSpot(sheet);
  return { x: first.x, y: first.y + linesHeight(lines.slice(0, index), step) };
};

export const planSheetHeight = (lines: PlanLine[], step: CurrentStep = 0): number =>
  SHEET_HEAD + linesHeight(lines, step) + SHEET_FOOT;

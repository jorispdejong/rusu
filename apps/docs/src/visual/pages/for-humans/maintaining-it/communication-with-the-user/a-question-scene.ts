import type { Route } from '@/figure/agent/route';
import type { PoolSpot } from '@/figure/drawings/pool';
import type { TextKind } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import type { Row } from '@/visual/pages/for-humans/parts';

import { OPTIONS_STEP, WRITE_STEP } from './a-question-story';
import { HEADER, NO_LIMIT, PER_REFUND, QUESTION } from './refund-question';

type Line = { text: string; kind: TextKind };

type Field = { key: string; lines: Line[]; step: number };

const fieldsOf = (path: string[], problem: string[]): Field[] => [
  { key: 'path', lines: path.map(text => ({ text, kind: 'mono' })), step: WRITE_STEP },
  { key: 'header', lines: [{ text: HEADER, kind: 'name' }], step: WRITE_STEP },
  { key: 'problem', lines: problem.map(text => ({ text, kind: 'note' })), step: WRITE_STEP },
  { key: 'question', lines: [{ text: QUESTION, kind: 'name' }], step: WRITE_STEP },
  {
    key: 'options',
    lines: [
      { text: NO_LIMIT, kind: 'name' },
      { text: 'every refund goes through', kind: 'note' },
      { text: PER_REFUND, kind: 'name' },
      { text: 'large ones wait for a check', kind: 'note' },
    ],
    step: OPTIONS_STEP,
  },
  { key: 'multiSelect', lines: [{ text: 'false', kind: 'mono' }], step: OPTIONS_STEP },
];

export const LINE = 22;
const FIELD_GAP = 12;
const FIRST_FIELD = 82;
const CARD_FOOT = 34;
const SLOT_HEIGHT = 30;

export type QuestionScene = {
  width: number;
  height: number;
  card: Row;
  keyInset: number;
  valueInset: number;
  fields: Field[];
  view: Box;
  user: Point;
  writer: Route;
  pools: PoolSpot[];
};

type PlacedField = Field & { y: number };

const placeFields = (fields: Field[], top: number): PlacedField[] =>
  fields.reduce<PlacedField[]>((placed, field) => {
    const last = placed.at(-1);
    const y = last ? last.y + last.lines.length * LINE + FIELD_GAP : top;
    return [...placed, { ...field, y }];
  }, []);

export const idY = (layout: QuestionScene): number => layout.card.y + FIRST_FIELD;

export const placedOf = (layout: QuestionScene): PlacedField[] =>
  placeFields(layout.fields, idY(layout) + LINE + FIELD_GAP);

export const answerY = (layout: QuestionScene): number => {
  const last = placedOf(layout).at(-1);
  return last ? last.y + last.lines.length * LINE + FIELD_GAP : idY(layout);
};

export const cardHeight = (layout: QuestionScene): number => answerY(layout) + CARD_FOOT - layout.card.y;

export const slotOf = (layout: QuestionScene): Box => ({
  x: layout.card.x + layout.valueInset - 12,
  y: answerY(layout) - 20,
  width: layout.card.x + layout.card.width - 18 - (layout.card.x + layout.valueInset - 12),
  height: SLOT_HEIGHT,
});

export const slotTextOf = (layout: QuestionScene): Point => ({
  x: layout.card.x + layout.valueInset,
  y: answerY(layout),
});

export const WIDE: QuestionScene = {
  width: 940,
  height: 470,
  card: { x: 64, y: 16, width: 500 },
  keyInset: 30,
  valueInset: 150,
  fields: fieldsOf(
    ['_rusu/plans/payments/refunds.md'],
    ['Refunds go to store credit, and a large one', 'may need a check.'],
  ),
  view: { x: 600, y: 40, width: 320, height: 226 },
  user: { x: 760, y: 340 },
  writer: {
    from: { x: -40, y: 60 },
    legs: [
      { to: { x: 40, y: 150 }, tag: 'above' },
      { to: { x: 40, y: 300 }, tag: 'below' },
    ],
  },
  pools: [
    { at: { x: 320, y: 230 }, r: 280, colour: 'mint' },
    { at: { x: 760, y: 240 }, r: 220, colour: 'cyan' },
  ],
};

export const TALL: QuestionScene = {
  width: 360,
  height: 860,
  card: { x: 6, y: 14, width: 348 },
  keyInset: 22,
  valueInset: 136,
  fields: fieldsOf(
    ['_rusu/plans/payments/', 'refunds.md'],
    ['Refunds go to store credit,', 'and a large one may need', 'a check.'],
  ),
  view: { x: 20, y: 560, width: 320, height: 226 },
  user: { x: 180, y: 816 },
  writer: {
    from: { x: 400, y: 30 },
    legs: [
      { to: { x: 310, y: 98 }, tag: 'above' },
      { to: { x: 322, y: 334 }, tag: 'left' },
    ],
  },
  pools: [
    { at: { x: 180, y: 260 }, r: 260, colour: 'mint' },
    { at: { x: 180, y: 680 }, r: 220, colour: 'cyan' },
  ],
};

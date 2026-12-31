import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { Pool } from '@/figure/drawings/pool';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box, Point } from '@/figure/look/point';
import { Added } from '@/visual/pages/for-humans/added';
import { BLOCK_CORNER, BLOCK_HEIGHT, Block } from '@/visual/pages/for-humans/block';
import { OUTLINE_HEIGHT, PlansBeside } from '@/visual/pages/for-humans/maintaining-it/plans-beside';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';
import { PoppedNote } from '@/visual/pages/for-humans/popped-note';

import { EXAMPLE_STATES } from './example-states';
import { type PlanLine, planSheetHeight } from './plan-line-layout';
import { PlanSheet } from './plan-lines';

const LABEL =
  'What follows from it. Beside the plan folders, refunds.md stands open, written over many sessions, and above the rules stands the one idea: a plan states what is true now. The rules of writing follow from it, one at a time, each striking a sentence of refunds.md. No history of the work: verified in the last session goes, because the next agent never saw that session. No dates: credit lasts a year, since 3 March, loses its date, because a date is stale the moment the next change lands. The marker is the only status: store credit is done and tested goes, and the marker [x] speaks. Only what is there: there is no refund limit yet goes, because it says nothing about what the plan is. No list of files: this plan covers refunds.ts goes, because a reader sees the files already. What is deleted leaves no trace: the done step to remove refunds to the card goes, and with it every mention of the card. An agent arrives and reads refunds.md, and every sentence it reads is true now.';

const SUMMARY = 'the rules of writing a plan follow from one idea: a plan states what is true now';

const STEPS: FigureStep[] = [
  { text: 'refunds.md, written over many sessions, and one idea: a plan states what is true now' },
  { text: 'no history of the work: the next agent never saw that session' },
  { text: 'no dates: a date is stale the moment the next change lands' },
  { text: 'the marker is the only status' },
  { text: 'only what is there: a sentence about what is not says nothing' },
  { text: 'no list of files: a reader sees the files already' },
  { text: 'what is deleted leaves no trace, and every mention of it goes too' },
  { agent: 'e41b', text: 'arrived knowing nothing, and every sentence it read is true now' },
];

const OPEN_STEP = 1;
const HISTORY_STEP = 2;
const DATES_STEP = 3;
const STATUS_STEP = 4;
const ABSENCE_STEP = 5;
const FILES_STEP = 6;
const TRACE_STEP = 7;
const READ_STEP = 8;

const RULES = [
  { step: HISTORY_STEP, name: 'no history', reason: 'the next agent never saw that session' },
  { step: DATES_STEP, name: 'no dates', reason: 'a date is stale at the next change' },
  { step: STATUS_STEP, name: 'the marker speaks', reason: 'the marker already says it is done' },
  { step: ABSENCE_STEP, name: 'only what is there', reason: 'what is not there tells nothing' },
  { step: FILES_STEP, name: 'no file list', reason: 'a reader sees the files already' },
  { step: TRACE_STEP, name: 'no trace', reason: 'every mention of it goes too' },
];

const LINES: PlanLine[] = [
  { text: 'Approach', look: 'heading' },
  { text: 'refunds go to store credit, not the card', change: { at: TRACE_STEP, to: 'refunds go to store credit' } },
  { text: 'verified in the last session', change: { at: HISTORY_STEP } },
  { text: 'credit lasts a year, since 3 March', change: { at: DATES_STEP, to: 'credit lasts a year' } },
  { text: 'store credit is done and tested', change: { at: STATUS_STEP } },
  { text: 'there is no refund limit yet', change: { at: ABSENCE_STEP } },
  { text: 'this plan covers refunds.ts', change: { at: FILES_STEP } },
  { text: 'Steps', look: 'heading' },
  { text: '[x] Refunds to store credit', look: 'mono', markerAt: STATUS_STEP },
  { text: '[x] Remove refunds to the card', look: 'mono', change: { at: TRACE_STEP } },
];

const READER = 'reader';
const NAMES = ['e41b', '9b05', 'c2d7', '51fa'];
const READ_STOP = 0;
const STEP_STOPS = STEPS.map((_, index) => (index + 1 === READ_STEP ? READ_STOP : ABSENT));
const CHECK_INSET = 26;
const CHECK_DROP = 25;

type Layout = {
  width: number;
  height: number;
  outline: Box;
  sheet: Row;
  idea: Row;
  rules: Row[];
  ties: Bend[];
  link: Bend;
  reason: Point;
  route: Route;
  pools: { mint: Point; cyan: Point };
};

const RULE_GAP = 46;
const TIE_DROP = BLOCK_HEIGHT / 2;
const WIDE_STEM_X = 762;
const TALL_STEM_X = 176;

const wideRule = (index: number): Row => ({ x: 772, y: 78 + index * RULE_GAP, width: 154 });

const WIDE_RULES = RULES.map((_, index) => wideRule(index));

const WIDE: Layout = {
  width: 940,
  height: 410,
  outline: { x: 14, y: 30, width: 316, height: OUTLINE_HEIGHT },
  sheet: { x: 360, y: 14, width: 364 },
  idea: { x: 752, y: 18, width: 174 },
  rules: WIDE_RULES,
  ties: WIDE_RULES.map(rule => ({
    from: { x: WIDE_STEM_X, y: 54 },
    via: { x: WIDE_STEM_X, y: rule.y + TIE_DROP },
    to: { x: rule.x, y: rule.y + TIE_DROP },
  })),
  link: { from: { x: 311, y: 188 }, to: { x: 360, y: 170 }, via: { x: 340, y: 190 } },
  reason: { x: 542, y: 392 },
  route: {
    from: { x: 640, y: 450 },
    legs: [{ to: { x: 560, y: 262 }, via: { x: 640, y: 330 }, tag: 'right' }],
    exit: { x: 460, y: 450 },
    exitVia: { x: 470, y: 320 },
  },
  pools: { mint: { x: 540, y: 190 }, cyan: { x: 170, y: 150 } },
};

const TALL_COLUMNS = [14, 182];
const TALL_ROWS = [298, 344, 390];

const TALL_RULES = RULES.map((_, index) => ({
  x: TALL_COLUMNS[index % 2] ?? 14,
  y: TALL_ROWS[Math.floor(index / 2)] ?? 298,
  width: 156,
}));

const TALL: Layout = {
  width: 360,
  height: 836,
  outline: { x: 6, y: 18, width: 348, height: OUTLINE_HEIGHT },
  sheet: { x: 6, y: 444, width: 348 },
  idea: { x: 89, y: 238, width: 174 },
  rules: TALL_RULES,
  ties: TALL_RULES.map(rule => {
    const isLeft = rule.x < TALL_STEM_X;
    const side = isLeft ? rule.x + rule.width : rule.x;
    return {
      from: { x: TALL_STEM_X, y: 274 },
      via: { x: TALL_STEM_X, y: rule.y + TIE_DROP },
      to: { x: side, y: rule.y + TIE_DROP },
    };
  }),
  link: { from: { x: 310, y: 204 }, to: { x: 330, y: 444 }, via: { x: 366, y: 330 } },
  reason: { x: 180, y: 818 },
  route: {
    from: { x: 250, y: 880 },
    legs: [{ to: { x: 180, y: 686 }, via: { x: 250, y: 760 }, tag: 'right' }],
    exit: { x: 100, y: 880 },
    exitVia: { x: 110, y: 760 },
  },
  pools: { mint: { x: 180, y: 600 }, cyan: { x: 180, y: 120 } },
};

const drawingOf = (layout: Layout) => {
  const { sheet } = layout;
  const readBox: Box = { ...sheet, height: planSheetHeight(LINES, null) };
  const check = { x: sheet.x + sheet.width - CHECK_INSET, y: sheet.y + CHECK_DROP };

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
      <PlansBeside outline={layout.outline} states={EXAMPLE_STATES} steps={[OPEN_STEP]} />
      <Flow {...layout.link} owner='project' width={1.5} delay={500} steps={[OPEN_STEP]} />
      <PlanSheet {...sheet} name='refunds.md' lines={LINES} delay={300} steps={[OPEN_STEP]} />
      <Block {...layout.idea} name='timeless present' owner='engine' nameKind='thing' delay={400} steps={[OPEN_STEP]} />
      {RULES.map((rule, index) => {
        const spot = layout.rules[index];
        const tie = layout.ties[index];
        if (!spot || !tie) return null;
        return (
          <g key={rule.name}>
            <Flow {...tie} owner='engine' width={1.5} phase={index * 300} steps={[rule.step]} />
            <Added step={rule.step} box={blockBox(spot)} corner={BLOCK_CORNER}>
              <Block {...spot} name={rule.name} owner='engine' nameKind='thing' delay={200} steps={[rule.step]} />
            </Added>
            <PoppedNote at={layout.reason} step={rule.step} until={rule.step + 1} lines={[rule.reason]} />
          </g>
        );
      })}
      <OnArrival actor={READER} stop={READ_STOP} still={<Mark {...check} kind='holds' />}>
        <ReadSweep {...readBox} corner={SHEET_CORNER} />
        <PopCheck {...check} delay={900} />
      </OnArrival>
      <Actor id={READER} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const WhatFollows = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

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
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { OUTLINE_HEIGHT, PlansBeside } from '@/visual/pages/for-humans/maintaining-it/plans-beside';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';
import { PoppedNote } from '@/visual/pages/for-humans/popped-note';

import { EXAMPLE_STATES } from './example-states';
import { type PlanLine, lineSpot, lineWidth, planSheetHeight } from './plan-line-layout';
import { PlanSheet } from './plan-lines';

const LABEL =
  'A plan states what is true now. Beside the plan folders, with their tree of plans, refunds.md stands open. It says that refunds were moved to store credit last week, which tells what happened to refunds and not what they are. The timeless present applies to it: a plan states what is true now, never what happened to it. The sentence is struck and rewritten as a state: refunds go to store credit. An agent that arrives later knows nothing, reads every sentence as true now, and can trust this one. Agent after agent arrives and reads it.';

const SUMMARY = 'a plan states what is true now, so an agent that arrives later can trust it';

const STEPS: FigureStep[] = [
  { text: 'refunds.md tells what happened to refunds last week' },
  { text: 'a plan states what is true now, so the sentence is rewritten as a state' },
  { agent: 'e41b', text: 'arrived knowing nothing, read refunds.md, and can trust it' },
];

const OPEN_STEP = 1;
const IDEA_STEP = 2;
const READ_STEP = 3;

const READER = 'reader';
const NAMES = ['e41b', '9b05', 'c2d7', '51fa'];
const READ_STOP = 0;
const STEP_STOPS = STEPS.map((_, index) => (index + 1 === READ_STEP ? READ_STOP : ABSENT));

const TRUE_LINE = 'refunds go to store credit';
const MISREAD = 'a later agent reads it as true now';

const LINES: PlanLine[] = [
  { text: 'Approach', look: 'heading' },
  { text: 'refunds moved to store credit last week', change: { at: IDEA_STEP, to: TRUE_LINE } },
  { text: 'Steps', look: 'heading' },
  { text: '[x] Refunds to store credit', look: 'mono' },
];

const TRUE_INDEX = 1;
const CHECK_GAP = 22;
const CHECK_LIFT = 5;

type Layout = {
  width: number;
  height: number;
  outline: Box;
  sheet: Box;
  idea: Row;
  link: Bend;
  rule: Bend;
  misread: Point;
  route: Route;
  pools: { mint: Point; cyan: Point };
};

const sheetAt = (x: number, y: number, width: number): Box => ({ x, y, width, height: planSheetHeight(LINES) });

const WIDE_SHEET = sheetAt(384, 22, 340);

const WIDE: Layout = {
  width: 940,
  height: 268,
  outline: { x: 14, y: 36, width: 316, height: OUTLINE_HEIGHT },
  sheet: WIDE_SHEET,
  idea: { x: 758, y: 58, width: 168 },
  link: { from: { x: 311, y: 198 }, to: { x: 384, y: 178 }, via: { x: 350, y: 200 } },
  rule: { from: { x: 842, y: 94 }, to: { x: 724, y: 127 }, via: { x: 842, y: 127 } },
  misread: { x: 554, y: 238 },
  route: {
    from: { x: 640, y: 330 },
    legs: [{ to: { x: 560, y: 236 }, via: { x: 640, y: 270 }, tag: 'right' }],
    exit: { x: 470, y: 330 },
    exitVia: { x: 480, y: 260 },
  },
  pools: { mint: { x: 560, y: 130 }, cyan: { x: 170, y: 150 } },
};

const TALL_SHEET = sheetAt(6, 304, 348);

const TALL: Layout = {
  width: 360,
  height: 548,
  outline: { x: 6, y: 18, width: 348, height: OUTLINE_HEIGHT },
  sheet: TALL_SHEET,
  idea: { x: 14, y: 236, width: 168 },
  link: { from: { x: 286, y: 204 }, to: { x: 286, y: 304 }, via: { x: 300, y: 260 } },
  rule: { from: { x: 182, y: 254 }, to: { x: 214, y: 304 }, via: { x: 214, y: 256 } },
  misread: { x: 180, y: 520 },
  route: {
    from: { x: 260, y: 640 },
    legs: [{ to: { x: 180, y: 518 }, via: { x: 260, y: 560 }, tag: 'right' }],
    exit: { x: 90, y: 640 },
    exitVia: { x: 100, y: 560 },
  },
  pools: { mint: { x: 180, y: 380 }, cyan: { x: 180, y: 120 } },
};

const checkOf = (sheet: Box): Point => {
  const line = lineSpot(sheet, LINES, TRUE_INDEX);
  return { x: line.x + lineWidth(TRUE_LINE, 'text') + CHECK_GAP, y: line.y - CHECK_LIFT };
};

const drawingOf = (layout: Layout) => {
  const { sheet } = layout;
  const check = checkOf(sheet);

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={240} colour='mint' />
      <PlansBeside outline={layout.outline} states={EXAMPLE_STATES} steps={[OPEN_STEP]} />
      <Flow {...layout.link} owner='project' width={1.5} delay={500} steps={[OPEN_STEP]} />
      <PlanSheet {...sheet} name='refunds.md' lines={LINES} delay={300} steps={[OPEN_STEP]} />
      <PoppedNote at={layout.misread} step={OPEN_STEP} until={OPEN_STEP + 1} lines={[MISREAD]} />
      <Added step={IDEA_STEP} box={blockBox(layout.idea)} corner={BLOCK_CORNER}>
        <Block {...layout.idea} name='timeless present' owner='engine' nameKind='thing' steps={[IDEA_STEP]} />
      </Added>
      <Flow {...layout.rule} owner='engine' delay={150} steps={[IDEA_STEP]} />
      <OnArrival actor={READER} stop={READ_STOP} still={<Mark {...check} kind='holds' />}>
        <ReadSweep {...sheet} corner={SHEET_CORNER} />
        <PopCheck {...check} delay={900} />
      </OnArrival>
      <Actor id={READER} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const TrueNow = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

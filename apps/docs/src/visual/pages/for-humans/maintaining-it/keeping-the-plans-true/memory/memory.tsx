import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import type { Box, Row } from '@/visual/pages/for-humans/parts';

import { NoteLine } from './note-parts';
import { PlansBeside } from './plans-beside';

const LABEL =
  'Memory. The plan folder payments is open beside the tree of plans, with its README.md, its plan refunds.md, which says refunds go to store credit, and an empty MEMORY.md. Beside it stands everything the work on refunds left behind: refunds go to store credit, store credit shipped in May, the plan was split in two, all the tests pass, it took three sessions. Four of these are struck, because they would trip up no one, and they are written nowhere. One stays and goes into MEMORY.md as an entry: refunds go to store credit, why, because a card refund costs a fee, and the mistake it stops, a fix back to the card. An agent comes to send refunds back to the card. It reads MEMORY.md first, its idea is struck, and refunds.md keeps its check. Agent after agent reads the one entry before it works.';

const SUMMARY = 'the memory keeps only what would trip up the next agent';

const STEPS: FigureStep[] = [
  { text: 'payments/ beside the tree, with refunds.md and an empty MEMORY.md' },
  { text: 'everything the work on refunds left behind' },
  { text: 'most of it would trip up no one, so it is written nowhere' },
  { text: 'one note would, so it goes in MEMORY.md, with why and what it stops' },
  { agent: 'e41b', text: 'came to send refunds back to the card' },
  { agent: 'e41b', text: 'read MEMORY.md first' },
  { agent: 'e41b', text: 'left refunds as they are, on purpose' },
];

const FOLDER_STEP = 1;
const LEFT_STEP = 2;
const BAR_STEP = 3;
const ENTRY_STEP = 4;
const FIX_STEP = 5;
const READ_STEP = 6;
const KEPT_STEP = 7;

const AGENT = 'later';

const NAMES = ['e41b', '9b05', 'c2d7', '51fa'];

const FIX_STOP = 0;
const READ_STOP = 1;
const KEPT_STOP = 2;

const STOP_AT_STEP: Record<number, number> = { [FIX_STEP]: FIX_STOP, [READ_STEP]: READ_STOP, [KEPT_STEP]: KEPT_STOP };

const STEP_STOPS = STEPS.map((_, index) => STOP_AT_STEP[index + 1] ?? ABSENT);

const PLAN_LINE = 'refunds go to store credit';
const FIX = 'send them back to the card?';

const struck = (text: string): SheetLine => ({ text, state: 'struck', change: { step: BAR_STEP, before: { text } } });

const LEFT_BEHIND: SheetLine[] = [
  { text: PLAN_LINE, kind: 'name', state: 'holds', change: { step: BAR_STEP, before: { text: PLAN_LINE } } },
  struck('store credit shipped in May'),
  struck('the plan was split in two'),
  struck('all the tests pass'),
  struck('it took three sessions'),
  { text: 'these would trip up no one', kind: 'name', steps: [BAR_STEP] },
];

const ENTRY_TOP = 62;
const ENTRY_ROWS = [86, 112, 136];
const ENTRY_HEIGHT = 88;
const LINE_INSET = 30;
const PLAN_LINE_DROP = 78;
const FIX_HEIGHT = 36;

type Layout = {
  width: number;
  height: number;
  outline: Box;
  leftBehind: Row;
  kept: { from: Point; to: Point; via: Point };
  folder: Box;
  memory: Box;
  readme: Row;
  refunds: Box;
  fix: Box;
  route: Route;
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 414,
  outline: { x: 14, y: 24, width: 316, height: 186 },
  leftBehind: { x: 14, y: 226, width: 316 },
  kept: { from: { x: 330, y: 267 }, to: { x: 384, y: 231 }, via: { x: 357, y: 267 } },
  folder: { x: 352, y: 77, width: 574, height: 260 },
  memory: { x: 368, y: 125, width: 290, height: 190 },
  readme: { x: 674, y: 125, width: 236 },
  refunds: { x: 674, y: 175, width: 236, height: 96 },
  fix: { x: 674, y: 285, width: 236, height: FIX_HEIGHT },
  route: {
    from: { x: 980, y: 450 },
    legs: [
      { to: { x: 892, y: 193 }, via: { x: 960, y: 330 }, tag: 'left' },
      { to: { x: 666, y: 223 }, via: { x: 780, y: 343 }, tag: 'below' },
      { to: { x: 886, y: 199 }, via: { x: 780, y: 163 }, tag: 'left' },
    ],
    exit: { x: 980, y: 100 },
    exitVia: { x: 940, y: 160 },
  },
  pools: { mint: { x: 520, y: 240 }, cyan: { x: 170, y: 200 } },
};

const TALL: Layout = {
  width: 360,
  height: 874,
  outline: { x: 6, y: 14, width: 348, height: 186 },
  leftBehind: { x: 6, y: 214, width: 348 },
  kept: { from: { x: 334, y: 276 }, to: { x: 300, y: 514 }, via: { x: 344, y: 410 } },
  folder: { x: 6, y: 404, width: 348, height: 456 },
  memory: { x: 22, y: 452, width: 316, height: 190 },
  readme: { x: 22, y: 652, width: 316 },
  refunds: { x: 22, y: 702, width: 316, height: 96 },
  fix: { x: 22, y: 808, width: 316, height: FIX_HEIGHT },
  route: {
    from: { x: 420, y: 920 },
    legs: [
      { to: { x: 318, y: 720 }, via: { x: 380, y: 830 }, tag: 'left' },
      { to: { x: 318, y: 470 }, via: { x: 372, y: 600 }, tag: 'left' },
      { to: { x: 312, y: 728 }, via: { x: 372, y: 610 }, tag: 'left' },
    ],
    exit: { x: 420, y: 420 },
    exitVia: { x: 380, y: 540 },
  },
  pools: { mint: { x: 180, y: 640 }, cyan: { x: 180, y: 200 } },
};

interface EntryProps {
  memory: Box;
}

const Entry = ({ memory }: EntryProps) => {
  const left = memory.x + LINE_INSET;
  const row = (index: number) => memory.y + (ENTRY_ROWS[index] ?? 0);

  return (
    <>
      <rect
        x={memory.x + 16}
        y={memory.y + ENTRY_TOP}
        width={memory.width - 32}
        height={ENTRY_HEIGHT}
        rx='12'
        className='fill-ink/[0.035] dark:fill-ink/[0.06]'
      />
      <NoteLine x={left} y={row(0)} text={PLAN_LINE} delay={100} />
      <NoteLine x={left} y={row(1)} kind='note' text='why: a card refund costs a fee' delay={250} />
      <NoteLine x={left} y={row(2)} kind='note' text='stops: a “fix” back to the card' delay={400} />
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { memory, refunds, fix } = layout;
  const planLine = { x: refunds.x + LINE_INSET, y: refunds.y + PLAN_LINE_DROP };
  const check = { x: refunds.x + refunds.width - 26, y: planLine.y - 5 };
  const entryBox = { x: memory.x + 16, y: memory.y + ENTRY_TOP, width: memory.width - 32, height: ENTRY_HEIGHT };
  const fixText = { x: fix.x + 18, y: fix.y + 23 };

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
      <PlansBeside outline={layout.outline} steps={[FOLDER_STEP]} />
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={[FOLDER_STEP]}>
        <FolderRow {...layout.readme} name='README.md' owner='project' delay={250} />
        <Sheet {...refunds} name='refunds.md' owner='project' delay={350}>
          <NoteLine {...planLine} kind='note' text={PLAN_LINE} className='fill-ink' delay={500} />
        </Sheet>
        <Sheet {...memory} name='MEMORY.md' owner='project' delay={450} />
      </FolderCard>
      <Sheet
        {...layout.leftBehind}
        owner='outside'
        caps='left by the work'
        lines={LEFT_BEHIND}
        delay={100}
        steps={[LEFT_STEP]}
      />
      <Flow {...layout.kept} owner='agent' delay={200} steps={[ENTRY_STEP]} />
      <Part steps={[ENTRY_STEP]}>
        <Added step={ENTRY_STEP} box={entryBox} corner={12}>
          <Entry memory={memory} />
        </Added>
      </Part>
      <StepGate at={[FIX_STEP, READ_STEP]}>
        <rect {...fix} rx='12' fill='none' strokeWidth='1.5' strokeDasharray={OUTSIDE_DASH} className='stroke-coral' />
        <text {...fixText} className='fill-coral font-text text-[14px] font-semibold'>
          {FIX}
        </text>
      </StepGate>
      <Part steps={[KEPT_STEP]} until={KEPT_STEP + 1}>
        <Rewrite {...fixText} before={FIX} after='' size={14} look='text' delay={200} className='fill-coral' />
      </Part>
      <Part steps={[KEPT_STEP]}>
        <HoldsCheck {...check} />
      </Part>
      <OnArrival actor={AGENT} stop={FIX_STOP}>
        <Flash {...refunds} corner={20} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={READ_STOP}>
        <ReadSweep {...entryBox} corner={12} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={KEPT_STOP}>
        <PopCheck {...check} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const Memory = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

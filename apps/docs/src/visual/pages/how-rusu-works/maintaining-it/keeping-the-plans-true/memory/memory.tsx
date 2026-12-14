import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, HoldsCheck } from '@/figure/folder-row';
import { OUTSIDE_DASH } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

import { NoteLine } from './note-parts';
import { PlansBeside } from './plans-beside';

const LABEL =
  'Memory. The plan folder payments is open beside the tree of plans, with its README.md, its plan refunds.md, which says refunds go to store credit, and its MEMORY.md. An entry appears in MEMORY.md: refunds go to store credit, why, because a card refund costs a fee, and the mistake it stops, a fix back to the card. A second note appears, store credit shipped in May, and is struck: it tells what happened and stops no mistake, so it is not written. An agent comes to send refunds back to the card. It reads MEMORY.md first, its idea is struck, and refunds.md keeps its check. Agent after agent reads the memory before it works.';

const SUMMARY = 'a memory entry stops the next agent from undoing what is that way on purpose';

const STEPS: FigureStep[] = [
  { text: 'payments/ beside the tree, with refunds.md and an empty MEMORY.md' },
  { text: 'an entry: store credit is on purpose, why, and the mistake it stops' },
  { text: 'a note of what happened is never written' },
  { agent: 'e41b', text: 'came to send refunds back to the card' },
  { agent: 'e41b', text: 'read MEMORY.md first' },
  { agent: 'e41b', text: 'left refunds as they are, on purpose' },
];

const FOLDER_STEP = 1;
const ENTRY_STEP = 2;
const BAR_STEP = 3;
const FIX_STEP = 4;
const READ_STEP = 5;
const KEPT_STEP = 6;

const AGENT = 'later';

const NAMES = ['e41b', '9b05', 'c2d7', '51fa'];

const FIX_STOP = 0;
const READ_STOP = 1;
const KEPT_STOP = 2;

const STOP_AT_STEP: Record<number, number> = { [FIX_STEP]: FIX_STOP, [READ_STEP]: READ_STOP, [KEPT_STEP]: KEPT_STOP };

const STEP_STOPS = STEPS.map((_, index) => STOP_AT_STEP[index + 1] ?? ABSENT);

const PLAN_LINE = 'refunds go to store credit';
const CANDIDATE = 'store credit shipped in May';
const FIX = 'send them back to the card?';

const ENTRY_TOP = 62;
const ENTRY_ROWS = [86, 112, 136];
const ENTRY_HEIGHT = 88;
const CANDIDATE_DROP = 180;
const CANDIDATE_NOTE_DROP = 204;
const LINE_INSET = 30;
const PLAN_LINE_DROP = 78;
const FIX_HEIGHT = 36;

type Layout = {
  width: number;
  height: number;
  outline: Box;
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
  height: 314,
  outline: { x: 14, y: 64, width: 316, height: 186 },
  folder: { x: 352, y: 14, width: 574, height: 286 },
  memory: { x: 368, y: 62, width: 290, height: 222 },
  readme: { x: 674, y: 62, width: 236 },
  refunds: { x: 674, y: 112, width: 236, height: 96 },
  fix: { x: 674, y: 222, width: 236, height: FIX_HEIGHT },
  route: {
    from: { x: 980, y: 380 },
    legs: [
      { to: { x: 892, y: 130 }, via: { x: 960, y: 260 }, tag: 'left' },
      { to: { x: 666, y: 160 }, via: { x: 780, y: 280 }, tag: 'below' },
      { to: { x: 886, y: 136 }, via: { x: 780, y: 100 }, tag: 'left' },
    ],
    exit: { x: 980, y: 40 },
    exitVia: { x: 940, y: 100 },
  },
  pools: { mint: { x: 520, y: 180 }, cyan: { x: 170, y: 160 } },
};

const TALL: Layout = {
  width: 360,
  height: 710,
  outline: { x: 6, y: 14, width: 348, height: 186 },
  folder: { x: 6, y: 214, width: 348, height: 484 },
  readme: { x: 22, y: 262, width: 316 },
  memory: { x: 22, y: 312, width: 316, height: 222 },
  refunds: { x: 22, y: 544, width: 316, height: 96 },
  fix: { x: 22, y: 650, width: 316, height: FIX_HEIGHT },
  route: {
    from: { x: 420, y: 760 },
    legs: [
      { to: { x: 318, y: 562 }, via: { x: 380, y: 680 }, tag: 'left' },
      { to: { x: 318, y: 330 }, via: { x: 372, y: 440 }, tag: 'left' },
      { to: { x: 312, y: 570 }, via: { x: 372, y: 450 }, tag: 'left' },
    ],
    exit: { x: 420, y: 200 },
    exitVia: { x: 380, y: 380 },
  },
  pools: { mint: { x: 180, y: 450 }, cyan: { x: 180, y: 110 } },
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
  const candidate = { x: memory.x + LINE_INSET, y: memory.y + CANDIDATE_DROP };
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
      <Part steps={[ENTRY_STEP]}>
        <Added step={ENTRY_STEP} box={entryBox} corner={12}>
          <Entry memory={memory} />
        </Added>
      </Part>
      <Part steps={[BAR_STEP]} until={FIX_STEP}>
        <NoteLine {...candidate} text={CANDIDATE} isStruck delay={100} />
        <NoteLine
          x={candidate.x}
          y={memory.y + CANDIDATE_NOTE_DROP}
          kind='note'
          text='it stops no mistake'
          delay={300}
        />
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

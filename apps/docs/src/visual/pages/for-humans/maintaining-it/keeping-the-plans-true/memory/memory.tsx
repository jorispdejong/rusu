import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { PlansBeside } from '@/visual/pages/for-humans/maintaining-it/plans-beside';

import { Entry } from './entry';
import { type MemoryScene, TALL, WIDE, entryBox } from './memory-scene';
import {
  ENTRY_STEP,
  FIX,
  FIX_STEP,
  FOLDER_STEP,
  KEPT_STEP,
  LABEL,
  LEFT_BEHIND,
  LEFT_STEP,
  PLAN_LINE,
  READ_STEP,
  STEPS,
  SUMMARY,
} from './memory-story';

const AGENT = 'later';

const NAMES = ['e41b', '9b05', 'c2d7', '51fa'];

const FIX_STOP = 0;
const READ_STOP = 1;
const KEPT_STOP = 2;

const STOP_AT_STEP: Record<number, number> = { [FIX_STEP]: FIX_STOP, [READ_STEP]: READ_STOP, [KEPT_STEP]: KEPT_STOP };

const STEP_STOPS = STEPS.map((_, index) => STOP_AT_STEP[index + 1] ?? ABSENT);

const LINE_INSET = 30;
const PLAN_LINE_DROP = 78;

const drawingOf = (layout: MemoryScene) => {
  const { memory, refunds, fix } = layout;
  const entry = entryBox(layout);
  const planLine = { x: refunds.x + LINE_INSET, y: refunds.y + PLAN_LINE_DROP };
  const check = { x: refunds.x + refunds.width - 26, y: planLine.y - 5 };
  const fixText = { x: fix.x + 18, y: fix.y + 23 };

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
      <PlansBeside outline={layout.outline} steps={[FOLDER_STEP]} />
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={[FOLDER_STEP]}>
        <FolderRow {...layout.readme} name='README.md' owner='project' delay={250} />
        <Sheet {...refunds} name='refunds.md' owner='project' delay={350}>
          <FigureText {...planLine} kind='note' className='fill-ink' delay={500}>
            {PLAN_LINE}
          </FigureText>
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
        <Added step={ENTRY_STEP} box={entry} corner={12}>
          <Entry box={entry} />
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
        <Flash {...refunds} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={READ_STOP}>
        <ReadSweep {...entry} corner={12} />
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

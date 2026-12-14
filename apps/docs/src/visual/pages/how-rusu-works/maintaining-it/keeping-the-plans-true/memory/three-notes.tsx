import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, HoldsCheck, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

import { type Lane, Lifetime, NoteLine } from './note-parts';
import { PlansBeside } from './plans-beside';

const LABEL =
  'Three notes, three lifetimes. The plan folder payments is open beside the tree of plans, with its README.md, its plan refunds.md and its MEMORY.md. An open thread appears in the README: how slow is the card provider? It is an unknown that the work settles, and a line shows that it lives until then. An agent works on refunds, the thread is struck and leaves, and its line ends with a check. An entry appears in MEMORY.md: store credit is on purpose. Its line runs on to the edge, because it lasts. QUESTIONS.md appears in the folder with a question: does a refund have a limit? Its line ends at the user, because it waits until the user answers. Agents keep arriving to work on refunds.';

const SUMMARY = 'an open thread, a memory entry and a question, each living for its own time';

const STEPS: FigureStep[] = [
  { text: 'payments/ beside the tree, with its README, its plan and its memory' },
  { text: 'an open thread in the README: an unknown the work settles' },
  { agent: 'a7f2', text: 'worked on refunds, and the thread left' },
  { text: 'an entry in MEMORY.md lasts, for every agent after' },
  { text: 'a question in QUESTIONS.md waits for the user' },
];

const FOLDER_STEP = 1;
const THREAD_STEP = 2;
const SETTLED_STEP = 3;
const MEMORY_STEP = 4;
const QUESTION_STEP = 5;

const AGENT = 'worker';

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const WORK_STOP = 0;

const STEP_STOPS = STEPS.map((_, index) => (index + 1 >= SETTLED_STEP ? WORK_STOP : ABSENT));

const THREAD = 'how slow is the card provider?';
const ENTRY = 'store credit is on purpose';
const QUESTION = 'does a refund have a limit?';

const LINE_DROP = 78;
const LINE_INSET = 30;

type Layout = {
  width: number;
  height: number;
  outline: Box;
  folder: Box;
  readme: Box;
  refunds: Row;
  memory: Box;
  questions: Box;
  thread: Lane;
  lasts: Lane;
  waits: Lane;
  settled: Point;
  user: Point;
  route: Route;
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 438,
  outline: { x: 14, y: 126, width: 316, height: 186 },
  folder: { x: 352, y: 14, width: 300, height: 410 },
  readme: { x: 368, y: 62, width: 268, height: 92 },
  refunds: { x: 368, y: 164, width: 268 },
  memory: { x: 368, y: 214, width: 268, height: 92 },
  questions: { x: 368, y: 316, width: 268, height: 92 },
  thread: { from: { x: 680, y: 135 }, to: { x: 768, y: 135 }, label: { x: 680, y: 163 } },
  lasts: { from: { x: 680, y: 287 }, to: { x: 916, y: 287 }, label: { x: 680, y: 315 } },
  waits: { from: { x: 680, y: 389 }, to: { x: 844, y: 389 }, label: { x: 680, y: 417 } },
  settled: { x: 786, y: 135 },
  user: { x: 874, y: 389 },
  route: {
    from: { x: 980, y: 480 },
    legs: [{ to: { x: 612, y: 184 }, via: { x: 760, y: 230 }, tag: 'left' }],
    exit: { x: 980, y: 40 },
    exitVia: { x: 760, y: 150 },
  },
  pools: { mint: { x: 502, y: 220 }, cyan: { x: 170, y: 220 } },
};

const TALL: Layout = {
  width: 360,
  height: 742,
  outline: { x: 6, y: 14, width: 348, height: 186 },
  folder: { x: 6, y: 214, width: 348, height: 516 },
  readme: { x: 22, y: 262, width: 316, height: 130 },
  refunds: { x: 22, y: 400, width: 316 },
  memory: { x: 22, y: 448, width: 316, height: 130 },
  questions: { x: 22, y: 586, width: 316, height: 130 },
  thread: { from: { x: 52, y: 358 }, to: { x: 120, y: 358 }, label: { x: 160, y: 363 } },
  lasts: { from: { x: 52, y: 544 }, to: { x: 324, y: 544 }, label: { x: 52, y: 570 } },
  waits: { from: { x: 52, y: 682 }, to: { x: 150, y: 682 }, label: { x: 52, y: 708 } },
  settled: { x: 138, y: 358 },
  user: { x: 178, y: 682 },
  route: {
    from: { x: 420, y: 520 },
    legs: [{ to: { x: 312, y: 420 }, via: { x: 370, y: 470 }, tag: 'left' }],
    exit: { x: 420, y: 300 },
    exitVia: { x: 370, y: 380 },
  },
  pools: { mint: { x: 180, y: 480 }, cyan: { x: 180, y: 110 } },
};

const lineAt = (sheet: Box): Point => ({ x: sheet.x + LINE_INSET, y: sheet.y + LINE_DROP });

const drawingOf = (layout: Layout) => {
  const thread = lineAt(layout.readme);
  const entry = lineAt(layout.memory);
  const question = lineAt(layout.questions);
  const refundsBox = { ...layout.refunds, height: ROW_HEIGHT };

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
      <PlansBeside outline={layout.outline} steps={[FOLDER_STEP]} />
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={[FOLDER_STEP]}>
        <Sheet {...layout.readme} name='README.md' note='open threads' owner='project' delay={250} />
        <FolderRow {...layout.refunds} name='refunds.md' owner='project' delay={350} />
        <Sheet {...layout.memory} name='MEMORY.md' owner='project' delay={450} />
      </FolderCard>
      <Part steps={[THREAD_STEP]} until={SETTLED_STEP}>
        <NoteLine {...thread} text={THREAD} delay={200} />
      </Part>
      <OnArrival actor={AGENT} stop={WORK_STOP}>
        <Rewrite {...thread} before={THREAD} after='' size={15} look='text' className='fill-ink font-semibold' />
      </OnArrival>
      <Lifetime
        lane={layout.thread}
        label='until the work settles it'
        owner='project'
        steps={[THREAD_STEP]}
        delay={400}
      />
      <Part steps={[SETTLED_STEP]}>
        <Added
          step={SETTLED_STEP}
          box={{ x: layout.settled.x - 10, y: layout.settled.y - 10, width: 20, height: 20 }}
          corner={10}
        >
          <HoldsCheck {...layout.settled} />
        </Added>
      </Part>
      <Part steps={[MEMORY_STEP]}>
        <Added step={MEMORY_STEP} box={{ x: entry.x - 8, y: entry.y - 20, width: 210, height: 28 }} corner={8}>
          <NoteLine {...entry} text={ENTRY} />
        </Added>
      </Part>
      <Lifetime lane={layout.lasts} label='lasts' owner='project' steps={[MEMORY_STEP]} delay={400} />
      <Part steps={[QUESTION_STEP]}>
        <Added step={QUESTION_STEP} box={layout.questions} corner={20}>
          <Sheet {...layout.questions} name='QUESTIONS.md' owner='project' delay={100}>
            <NoteLine {...question} text={QUESTION} delay={300} />
          </Sheet>
        </Added>
      </Part>
      <Lifetime lane={layout.waits} label='until the user answers' owner='agent' steps={[QUESTION_STEP]} delay={500} />
      <User {...layout.user} delay={900} steps={[QUESTION_STEP]} />
      <OnArrival actor={AGENT} stop={WORK_STOP}>
        <Flash {...refundsBox} corner={12} />
      </OnArrival>
      <Actor id={AGENT} route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const ThreeNotes = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

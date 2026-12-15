import { Mark } from '@/figure/acts/flip';
import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import type { PlanState } from '@/figure/drawings/plan-tree';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { NoteLine } from '@/visual/pages/how-rusu-works/maintaining-it/keeping-the-plans-true/memory/note-parts';
import {
  PlansBeside,
  TreeChange,
  type TreeStates,
  capsuleIn,
} from '@/visual/pages/how-rusu-works/maintaining-it/keeping-the-plans-true/memory/plans-beside';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'Questions. The plan folder payments is open beside the tree of plans, with its README.md, its plan refunds.md and its MEMORY.md. The README holds the Approach of payments and marks refunds in progress. An agent working on refunds meets a crossroad that is not its own: does a refund have a limit? It writes the question into QUESTIONS.md, which appears in the folder, with two directions, no limit and a limit per refund. It recommends neither, and leaves the answer empty. The README marks refunds as blocked, and refunds and payments turn blocked in the tree. The agent goes on with account, which the question does not block. The user answers when it suits them, and their answer, a limit per refund, fills the empty answer. A later agent picks the work up from the answer and moves it into the Approach. QUESTIONS.md is deleted, and refunds is in progress again. Agents keep arriving and reading the README before they work.';

const SUMMARY = 'a crossroad that is not the agent’s own waits in QUESTIONS.md for the user';

const STEPS: FigureStep[] = [
  { text: 'payments/ beside the tree, with refunds in progress' },
  { agent: 'a7f2', text: 'met a crossroad that is not its own: a refund limit?' },
  { agent: 'a7f2', text: 'wrote it into QUESTIONS.md, chose no direction, and left the answer empty' },
  { agent: 'a7f2', text: 'marked refunds [!], and the marker travelled up the tree' },
  { agent: 'a7f2', text: 'went on with account, which the question does not block' },
  { text: 'the user answered when it suited them, into the empty answer' },
  { agent: 'e41b', text: 'picked the work up, and moved the answer into the Approach' },
  { agent: 'e41b', text: 'deleted QUESTIONS.md, and refunds is in progress again' },
];

const FOLDER_STEP = 1;
const CROSSROAD_STEP = 2;
const QUESTION_STEP = 3;
const BLOCKED_STEP = 4;
const ON_STEP = 5;
const ANSWER_STEP = 6;
const PICKED_STEP = 7;
const DELETED_STEP = 8;

const ASKER = 'asker';
const LATER = 'later';

const ASKER_STOPS: Record<number, number> = {
  [CROSSROAD_STEP]: 0,
  [QUESTION_STEP]: 1,
  [BLOCKED_STEP]: 2,
  [ON_STEP]: 3,
};

const LATER_STOPS: Record<number, number> = { [PICKED_STEP]: 0, [DELETED_STEP]: 1 };

const stopsOf = (stops: Record<number, number>): number[] => STEPS.map((_, index) => stops[index + 1] ?? ABSENT);

const IN_PROGRESS: TreeStates = {
  root: 'started',
  website: 'started',
  payments: 'started',
  signIn: 'done',
  account: 'started',
  refunds: 'started',
};

const BLOCKED: PlanState = 'blocked';

const WAITING: TreeStates = { ...IN_PROGRESS, payments: BLOCKED, refunds: BLOCKED };

const QUESTION = 'a refund limit?';
const NO_LIMIT = 'no limit';
const PER_REFUND = 'a limit per refund';

const README_ROWS = { approach: 80, current: 104, added: 128, plans: 164 };
const QUESTION_ROWS = { title: 78, first: 108, second: 134, answer: 150 };
const ANSWER_SLOT = { height: 28, inset: 12, baseline: 19, right: 16 };
const SECTION_INSET = 30;
const DIRECTION_INSET = 56;
const BULLET_INSET = 38;

type Layout = {
  width: number;
  height: number;
  outline: Box;
  folder: Box;
  readme: Box;
  refunds: Row;
  memory: Row;
  questions: Box;
  user: Point;
  asker: Route;
  later: Route;
  pools: { mint: Point; cyan: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 382,
  outline: { x: 14, y: 78, width: 316, height: 186 },
  folder: { x: 352, y: 14, width: 520, height: 354 },
  readme: { x: 368, y: 62, width: 262, height: 182 },
  refunds: { x: 646, y: 62, width: 210 },
  memory: { x: 646, y: 112, width: 210 },
  questions: { x: 646, y: 162, width: 210, height: 190 },
  user: { x: 906, y: 292 },
  asker: {
    from: { x: 980, y: 420 },
    legs: [
      { to: { x: 836, y: 82 }, via: { x: 960, y: 200 }, tag: 'left' },
      { to: { x: 840, y: 182 }, via: { x: 890, y: 130 }, tag: 'left' },
      { to: { x: 640, y: 200 }, via: { x: 740, y: 280 }, tag: 'above' },
      { to: { x: 170, y: 262 }, via: { x: 420, y: 330 }, tag: 'right' },
    ],
    exit: { x: -40, y: 360 },
    exitVia: { x: 100, y: 340 },
  },
  later: {
    from: { x: 980, y: 420 },
    legs: [
      { to: { x: 640, y: 172 }, via: { x: 760, y: 330 }, tag: 'above' },
      { to: { x: 830, y: 86 }, via: { x: 740, y: 110 }, tag: 'left' },
    ],
    exit: { x: 980, y: 20 },
    exitVia: { x: 920, y: 60 },
  },
  pools: { mint: { x: 610, y: 180 }, cyan: { x: 170, y: 170 } },
};

const TALL: Layout = {
  width: 360,
  height: 800,
  outline: { x: 6, y: 14, width: 348, height: 186 },
  folder: { x: 6, y: 214, width: 348, height: 496 },
  readme: { x: 22, y: 262, width: 316, height: 182 },
  refunds: { x: 22, y: 454, width: 153 },
  memory: { x: 185, y: 454, width: 153 },
  questions: { x: 22, y: 504, width: 316, height: 190 },
  user: { x: 180, y: 738 },
  asker: {
    from: { x: 420, y: 820 },
    legs: [
      { to: { x: 160, y: 474 }, via: { x: 300, y: 620 }, tag: 'above' },
      { to: { x: 316, y: 528 }, via: { x: 250, y: 520 }, tag: 'left' },
      { to: { x: 334, y: 382 }, via: { x: 360, y: 470 }, tag: 'above' },
      { to: { x: 178, y: 198 }, via: { x: 360, y: 260 }, tag: 'right' },
    ],
    exit: { x: -40, y: 240 },
    exitVia: { x: 40, y: 230 },
  },
  later: {
    from: { x: 420, y: 820 },
    legs: [
      { to: { x: 330, y: 362 }, via: { x: 390, y: 600 }, tag: 'above' },
      { to: { x: 160, y: 474 }, via: { x: 260, y: 430 }, tag: 'above' },
    ],
    exit: { x: 420, y: 560 },
    exitVia: { x: 380, y: 520 },
  },
  pools: { mint: { x: 180, y: 470 }, cyan: { x: 180, y: 110 } },
};

interface ReadmeLinesProps {
  readme: Box;
}

const ReadmeLines = ({ readme }: ReadmeLinesProps) => {
  const left = readme.x + SECTION_INSET;
  const right = readme.x + readme.width - 20;
  const row = (drop: number) => readme.y + drop;
  const marker = (mark: string, className: string) => (
    <FigureText x={right} y={row(README_ROWS.plans)} kind='mono' anchor='end'>
      <tspan className={className}>{mark}</tspan> refunds.md
    </FigureText>
  );

  return (
    <>
      <FigureText x={left} y={row(README_ROWS.approach)} delay={300}>
        Approach
      </FigureText>
      <NoteLine x={left} y={row(README_ROWS.current)} kind='note' text='refunds go to store credit' delay={360} />
      <FigureText x={left} y={row(README_ROWS.plans)} delay={420}>
        Plans
      </FigureText>
      <StepGate from={BLOCKED_STEP} until={DELETED_STEP} otherwise={marker('[~]', 'fill-ink/50')}>
        <Added
          step={BLOCKED_STEP}
          box={{ x: right - 128, y: row(README_ROWS.plans) - 18, width: 132, height: 26 }}
          corner={8}
        >
          {marker('[!]', 'fill-coral font-bold')}
        </Added>
      </StepGate>
    </>
  );
};

const answerSlotOf = (questions: Box): Box => ({
  x: questions.x + SECTION_INSET,
  y: questions.y + QUESTION_ROWS.answer,
  width: questions.width - SECTION_INSET - ANSWER_SLOT.right,
  height: ANSWER_SLOT.height,
});

const answerTextOf = (questions: Box): Point => {
  const slot = answerSlotOf(questions);
  return { x: slot.x + ANSWER_SLOT.inset, y: slot.y + ANSWER_SLOT.baseline };
};

interface AnswerSlotProps {
  questions: Box;
  user: Point;
}

const AnswerSlot = ({ questions, user }: AnswerSlotProps) => {
  const text = answerTextOf(questions);
  const answer = <NoteLine {...text} kind='note' text={PER_REFUND} className='fill-ink' />;

  return (
    <>
      <rect
        {...answerSlotOf(questions)}
        rx='10'
        fill='none'
        strokeWidth='1.4'
        strokeDasharray={OUTSIDE_DASH}
        className='stroke-ink/40'
      />
      <StepGate
        from={ANSWER_STEP}
        otherwise={<NoteLine {...text} kind='note' text='answer' delay={300} className='fill-ink/35' />}
      >
        <StepGate at={[ANSWER_STEP]} otherwise={answer}>
          <Travel from={user} to={text} delay={500}>
            {answer}
          </Travel>
        </StepGate>
      </StepGate>
    </>
  );
};

interface QuestionLinesProps {
  questions: Box;
  user: Point;
}

const QuestionLines = ({ questions, user }: QuestionLinesProps) => {
  const row = (drop: number) => questions.y + drop;
  const bullet = (drop: number, kind: 'open' | 'holds') => (
    <Mark x={questions.x + BULLET_INSET} y={row(drop) - 5} kind={kind} />
  );
  const direction = (drop: number, text: string, isStruck = false) => (
    <NoteLine x={questions.x + DIRECTION_INSET} y={row(drop)} kind='note' text={text} isStruck={isStruck} />
  );

  return (
    <>
      <NoteLine x={questions.x + SECTION_INSET} y={row(QUESTION_ROWS.title)} text={QUESTION} delay={200} />
      <StepGate
        from={ANSWER_STEP}
        otherwise={
          <>
            {bullet(QUESTION_ROWS.first, 'open')}
            {direction(QUESTION_ROWS.first, NO_LIMIT)}
            {bullet(QUESTION_ROWS.second, 'open')}
            {direction(QUESTION_ROWS.second, PER_REFUND)}
          </>
        }
      >
        {bullet(QUESTION_ROWS.first, 'open')}
        {direction(QUESTION_ROWS.first, NO_LIMIT, true)}
        {bullet(QUESTION_ROWS.second, 'holds')}
        {direction(QUESTION_ROWS.second, PER_REFUND)}
      </StepGate>
      <AnswerSlot questions={questions} user={user} />
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { readme, questions } = layout;
  const refundsBox = { ...layout.refunds, height: ROW_HEIGHT };
  const crossroad = { x: questions.x, y: questions.y + 8, width: questions.width, height: 34 };
  const answerFrom = answerTextOf(questions);
  const answerTo = { x: readme.x + SECTION_INSET, y: readme.y + README_ROWS.added };
  const approachBox = {
    x: readme.x + 16,
    y: readme.y + README_ROWS.approach - 20,
    width: readme.width - 32,
    height: 58,
  };

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={260} colour='mint' />
      <PlansBeside outline={layout.outline} states={IN_PROGRESS} steps={[FOLDER_STEP]} />
      <Part steps={[BLOCKED_STEP, ON_STEP, ANSWER_STEP, PICKED_STEP]} until={DELETED_STEP}>
        <TreeChange outline={layout.outline} ids={['refunds', 'payments']} states={WAITING} step={BLOCKED_STEP} />
      </Part>
      <Part steps={[DELETED_STEP]}>
        <TreeChange outline={layout.outline} ids={['refunds', 'payments']} states={IN_PROGRESS} step={DELETED_STEP} />
      </Part>
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={[FOLDER_STEP]}>
        <Sheet {...readme} name='README.md' owner='project' delay={250}>
          <ReadmeLines readme={readme} />
        </Sheet>
        <FolderRow {...layout.refunds} name='refunds.md' owner='project' delay={350} />
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={450} />
      </FolderCard>
      <StepGate at={[CROSSROAD_STEP]}>
        <rect
          {...crossroad}
          rx='12'
          fill='none'
          strokeWidth='1.5'
          strokeDasharray={OUTSIDE_DASH}
          className='stroke-coral'
        />
        <text x={crossroad.x + 18} y={crossroad.y + 22} className='fill-coral font-text text-[15px] font-semibold'>
          {QUESTION}
        </text>
      </StepGate>
      <Part steps={[QUESTION_STEP, BLOCKED_STEP, ON_STEP, ANSWER_STEP, PICKED_STEP]} until={DELETED_STEP}>
        <Added step={QUESTION_STEP} box={questions} corner={20}>
          <Sheet {...questions} name='QUESTIONS.md' owner='project' delay={100}>
            <QuestionLines questions={questions} user={layout.user} />
          </Sheet>
        </Added>
      </Part>
      <Part steps={[DELETED_STEP]} until={DELETED_STEP + 1}>
        <g data-act='' style={{ animation: 'figure-gone 700ms ease-out 900ms both' }}>
          <g opacity='0.45'>
            <Sheet {...questions} name='QUESTIONS.md' owner='project'>
              <line
                x1={questions.x + 28}
                x2={questions.x + 140}
                y1={questions.y + 26}
                y2={questions.y + 26}
                strokeWidth='1.6'
                className='stroke-ink'
              />
            </Sheet>
          </g>
        </g>
      </Part>
      <Part steps={[ANSWER_STEP, PICKED_STEP]} until={DELETED_STEP}>
        <User {...layout.user} label='user' delay={100} />
      </Part>
      <Part steps={[PICKED_STEP]}>
        <Added step={PICKED_STEP} box={approachBox} corner={12}>
          <StepGate
            at={[PICKED_STEP]}
            otherwise={<NoteLine {...answerTo} kind='note' text={PER_REFUND} className='fill-ink' />}
          >
            <Travel from={answerFrom} to={answerTo} delay={300}>
              <NoteLine {...answerTo} kind='note' text={PER_REFUND} className='fill-ink' />
            </Travel>
          </StepGate>
        </Added>
      </Part>
      <OnArrival actor={ASKER} stop={0}>
        <Flash {...refundsBox} corner={12} />
      </OnArrival>
      <OnArrival actor={ASKER} stop={3}>
        <Flash {...capsuleIn(layout.outline, 'account')} corner={15} />
      </OnArrival>
      <OnArrival actor={LATER} stop={0}>
        <ReadSweep {...approachBox} corner={12} />
      </OnArrival>
      <OnArrival actor={LATER} stop={1}>
        <Flash {...refundsBox} corner={12} />
      </OnArrival>
      <Actor
        id={ASKER}
        route={layout.asker}
        stepStops={stopsOf(ASKER_STOPS)}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <Actor
        id={LATER}
        route={layout.later}
        stepStops={stopsOf(LATER_STOPS)}
        names={['e41b', '9b05', 'c2d7', '51fa']}
      />
    </>
  );
};

export const Questions = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

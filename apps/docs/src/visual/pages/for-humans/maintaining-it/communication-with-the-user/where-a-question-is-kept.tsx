import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import type { Box } from '@/visual/pages/for-humans/parts';

const LABEL =
  'Where a question is kept. A project holds _rusu/, and in it two stores: questions.json, and user/questions.json, which git ignores. The rusu program stands outside the project. Agent a7f2 raises question q-7f3a, refund limit, through rusu questions raise, and the command stores it in questions.json. a7f2 then raises q-5e20, test account, marked as the user’s own, and the command stores it in user/questions.json. The agent never opens a store itself. Git brings the project to another user. questions.json comes along with q-7f3a, and user/questions.json stays behind.';

const SUMMARY = 'the command keeps the questions, and a question about one user stays out of git';

const STEPS: FigureStep[] = [
  { text: 'two stores in _rusu/, one of them ignored by git' },
  { agent: 'a7f2', text: 'raises q-7f3a through the command, which stores it in questions.json' },
  { agent: 'a7f2', text: 'raises q-5e20 as the user’s own, which goes into user/questions.json' },
  { text: 'git brings the project to another user, without user/questions.json' },
];

const STORES_STEP = 1;
const RAISE_STEP = 2;
const OWN_STEP = 3;
const SHARED_STEP = 4;

const RAISER = 'raiser';
const RAISER_STOPS = [ABSENT, 0, 0, 0];

const COMMAND = 'rusu questions raise';
const SHARED_STORE = 'questions.json';
const OWN_STORE = 'user/questions.json';
const SHARED_LINE = { id: 'q-7f3a', header: 'Refund limit' };
const OWN_LINE = { id: 'q-5e20', header: 'Test account' };

const LINE_DROP = 78;
const ID_INSET = 30;
const HEADER_INSET = 98;
const CHIP_CORNER = 20;
const SHEET_CORNER = 20;
const NOTE_DROP = 24;

type Layout = {
  width: number;
  height: number;
  program: Box;
  chip: Point;
  project: Box;
  folder: Box;
  shared: Box;
  own: Box;
  other: Box;
  otherFolder: Box;
  otherStore: Box;
  otherUser: Point;
  raiser: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const WIDE: Layout = {
  width: 940,
  height: 540,
  program: { x: 20, y: 20, width: 290, height: 250 },
  chip: { x: 40, y: 118 },
  project: { x: 340, y: 20, width: 580, height: 250 },
  folder: { x: 360, y: 72, width: 540, height: 178 },
  shared: { x: 380, y: 122, width: 240, height: 96 },
  own: { x: 640, y: 122, width: 240, height: 96 },
  other: { x: 340, y: 300, width: 580, height: 222 },
  otherFolder: { x: 360, y: 352, width: 280, height: 150 },
  otherStore: { x: 380, y: 400, width: 240, height: 96 },
  otherUser: { x: 780, y: 410 },
  raiser: {
    from: { x: -40, y: 220 },
    legs: [{ to: { x: 160, y: 200 }, via: { x: 60, y: 240 }, tag: 'right' }],
  },
  pools: [
    { at: { x: 630, y: 150 }, r: 280, colour: 'mint' },
    { at: { x: 160, y: 140 }, r: 200, colour: 'blue' },
    { at: { x: 630, y: 370 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 846,
  program: { x: 6, y: 6, width: 348, height: 150 },
  chip: { x: 24, y: 70 },
  project: { x: 6, y: 180, width: 348, height: 354 },
  folder: { x: 16, y: 226, width: 328, height: 290 },
  shared: { x: 32, y: 274, width: 296, height: 96 },
  own: { x: 32, y: 384, width: 296, height: 96 },
  other: { x: 6, y: 566, width: 348, height: 264 },
  otherFolder: { x: 16, y: 650, width: 328, height: 164 },
  otherStore: { x: 32, y: 700, width: 296, height: 96 },
  otherUser: { x: 300, y: 606 },
  raiser: {
    from: { x: 400, y: 160 },
    legs: [{ to: { x: 300, y: 130 }, via: { x: 360, y: 150 }, tag: 'below' }],
  },
  pools: [
    { at: { x: 180, y: 380 }, r: 260, colour: 'mint' },
    { at: { x: 180, y: 80 }, r: 180, colour: 'blue' },
    { at: { x: 180, y: 680 }, r: 200, colour: 'cyan' },
  ],
};

type StoreLine = { id: string; header: string };

const lineOf = (store: Box): Point => ({ x: store.x + ID_INSET, y: store.y + LINE_DROP });

interface QuestionLineProps {
  at: Point;
  line: StoreLine;
}

const QuestionLine = ({ at, line }: QuestionLineProps) => (
  <>
    <FigureText {...at} kind='mono' className='fill-coral font-semibold'>
      {line.id}
    </FigureText>
    <FigureText x={at.x + HEADER_INSET - ID_INSET} y={at.y} kind='name'>
      {line.header}
    </FigureText>
  </>
);

interface StoredProps {
  store: Box;
  line: StoreLine;
  step: number;
  from: Point;
}

const Stored = ({ store, line, step, from }: StoredProps) => (
  <Part steps={[step]}>
    <StepGate at={[step]} otherwise={<QuestionLine at={lineOf(store)} line={line} />}>
      <Travel from={from} to={lineOf(store)} delay={300}>
        <QuestionLine at={lineOf(store)} line={line} />
      </Travel>
    </StepGate>
  </Part>
);

const noteOf = (store: Box): Point => ({ x: store.x + store.width / 2, y: store.y + store.height + NOTE_DROP });

const drawingOf = (layout: Layout) => {
  const chipBox = commandChipBox(layout.chip, COMMAND);
  const chipOut = { x: layout.chip.x + chipBox.width - 40, y: layout.chip.y + 6 };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={`${pool.at.x}-${pool.at.y}`} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Place {...layout.program} name='the rusu program' isOutside delay={100} steps={[STORES_STEP]} />
      <CommandChip {...layout.chip} command={COMMAND} delay={300} steps={[STORES_STEP]} />
      <Place {...layout.project} name='project' delay={100} steps={[STORES_STEP]} />
      <FolderCard {...layout.folder} name='_rusu/' delay={200} steps={[STORES_STEP]}>
        <Sheet {...layout.shared} name={SHARED_STORE} owner='project' delay={350} steps={[STORES_STEP]} />
        <Sheet {...layout.own} name={OWN_STORE} owner='project' delay={450} steps={[STORES_STEP]} />
      </FolderCard>
      <Part steps={[STORES_STEP]}>
        <FigureText {...noteOf(layout.own)} kind='note' anchor='middle' delay={600}>
          git ignores it
        </FigureText>
      </Part>
      <Stored store={layout.shared} line={SHARED_LINE} step={RAISE_STEP} from={chipOut} />
      <Stored store={layout.own} line={OWN_LINE} step={OWN_STEP} from={chipOut} />
      <Part steps={[SHARED_STEP]}>
        <Place {...layout.other} name='project' delay={100} />
        <FolderCard {...layout.otherFolder} name='_rusu/' delay={200} />
        <User {...layout.otherUser} label='another user' delay={200} />
        <Added step={SHARED_STEP} box={layout.otherStore} corner={SHEET_CORNER}>
          <StepGate
            at={[SHARED_STEP]}
            otherwise={
              <Sheet {...layout.otherStore} name={SHARED_STORE} owner='project'>
                <QuestionLine at={lineOf(layout.otherStore)} line={SHARED_LINE} />
              </Sheet>
            }
          >
            <Travel from={layout.shared} to={layout.otherStore} delay={500}>
              <Sheet {...layout.otherStore} name={SHARED_STORE} owner='project'>
                <QuestionLine at={lineOf(layout.otherStore)} line={SHARED_LINE} />
              </Sheet>
            </Travel>
          </StepGate>
        </Added>
      </Part>
      <OnArrival actor={RAISER} stop={0}>
        <Flash {...chipBox} corner={CHIP_CORNER} />
      </OnArrival>
      <Actor id={RAISER} route={layout.raiser} stepStops={RAISER_STOPS} rest='stay' names={['a7f2']} />
    </>
  );
};

export const WhereAQuestionIsKept = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

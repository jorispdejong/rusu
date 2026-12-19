import { Mark } from '@/figure/acts/flip';
import { Rewrite } from '@/figure/acts/rewrite';
import { TypedLine } from '@/figure/acts/typed-line';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import type { Box } from '@/visual/pages/for-humans/parts';

const LABEL =
  'The commands. The rusu program holds five commands: rusu questions raise, list, show, answer and resolve. Agent a7f2 runs raise, and _rusu/questions.json appears, holding q-7f3a, open. What the user builds runs list and show, and prints q-7f3a, open, with its header, Refund limit, its question, does a refund have a limit?, and its two options. The user runs answer, and chooses a limit per refund. q-7f3a turns from open to answered, in the store and in what the user builds. A later agent, e41b, runs list and finds the answered question. It acts on the answer and runs resolve. The question is removed, and with it the last line of the store, so the store is gone.';

const SUMMARY = 'five commands are the only way to the questions, and each can print JSON';

const STEPS: FigureStep[] = [
  { text: 'five commands, and no question yet' },
  { agent: 'a7f2', text: 'runs raise, and the store holds q-7f3a, open' },
  { text: 'what the user builds runs list and show' },
  { text: 'the user runs answer, and q-7f3a is answered' },
  { agent: 'e41b', text: 'runs list, and finds the answered question' },
  { agent: 'e41b', text: 'acts on the answer and runs resolve, and the question is gone' },
];

const COMMANDS_STEP = 1;
const RAISE_STEP = 2;
const READ_STEP = 3;
const ANSWER_STEP = 4;
const FOUND_STEP = 5;
const RESOLVE_STEP = 6;

const RAISER = 'raiser';
const RESOLVER = 'resolver';
const RAISER_STOPS = [ABSENT, 0, ABSENT, ABSENT, ABSENT, ABSENT];
const RESOLVER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, 0, 1];

const ID = 'q-7f3a';
const COMMANDS = {
  raise: 'rusu questions raise',
  list: 'rusu questions list',
  show: `rusu questions show ${ID}`,
  answer: `rusu questions answer ${ID}`,
  resolve: `rusu questions resolve ${ID}`,
} as const;

type Command = keyof typeof COMMANDS;

const ORDER: Command[] = ['raise', 'list', 'show', 'answer', 'resolve'];

const STORE = '_rusu/questions.json';
const STATE_INSET = 74;
const LINE_DROP = 78;
const ROW_DROP = { list: 76, header: 112, question: 138, first: 168, second: 196 };
const RING_INSET = 30;
const OPTION_INSET = 48;
const CHIP_GAP = 50;
const CHIP_CORNER = 20;
const SHEET_CORNER = 20;

type Layout = {
  width: number;
  height: number;
  program: Box;
  chips: Point;
  store: Box;
  view: Box;
  user: Point;
  userRuns: Bend | null;
  viewRuns: Bend[];
  raiser: Route;
  resolver: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const chipAt = (layout: Layout, command: Command): Point => ({
  x: layout.chips.x,
  y: layout.chips.y + ORDER.indexOf(command) * CHIP_GAP,
});

const chipOf = (layout: Layout, command: Command): Box => commandChipBox(chipAt(layout, command), COMMANDS[command]);

const rightEnd = (command: Command, chips: Point): Point => {
  const box = commandChipBox({ x: chips.x, y: chips.y + ORDER.indexOf(command) * CHIP_GAP }, COMMANDS[command]);
  return { x: box.x + box.width, y: box.y + box.height / 2 };
};

const WIDE_CHIPS = { x: 270, y: 66 };

const WIDE: Layout = {
  width: 940,
  height: 476,
  program: { x: 250, y: 16, width: 370, height: 312 },
  chips: WIDE_CHIPS,
  store: { x: 270, y: 356, width: 330, height: 100 },
  view: { x: 650, y: 16, width: 272, height: 226 },
  user: { x: 786, y: 300 },
  userRuns: { from: { x: 766, y: 296 }, to: rightEnd('answer', WIDE_CHIPS), via: { x: 690, y: 236 } },
  viewRuns: [
    { from: { x: 650, y: 96 }, to: rightEnd('list', WIDE_CHIPS), via: { x: 580, y: 96 } },
    { from: { x: 650, y: 140 }, to: rightEnd('show', WIDE_CHIPS), via: { x: 620, y: 160 } },
  ],
  raiser: {
    from: { x: -40, y: 86 },
    legs: [{ to: { x: 226, y: 86 }, tag: 'above' }],
    exit: { x: -40, y: 40 },
  },
  resolver: {
    from: { x: -40, y: 300 },
    legs: [
      { to: { x: 226, y: 136 }, via: { x: 120, y: 200 }, tag: 'above' },
      { to: { x: 226, y: 286 }, via: { x: 180, y: 220 }, tag: 'below' },
    ],
    exit: { x: -40, y: 420 },
  },
  pools: [
    { at: { x: 435, y: 200 }, r: 260, colour: 'blue' },
    { at: { x: 786, y: 160 }, r: 220, colour: 'cyan' },
    { at: { x: 435, y: 400 }, r: 200, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 812,
  program: { x: 6, y: 6, width: 348, height: 306 },
  chips: { x: 18, y: 56 },
  store: { x: 16, y: 330, width: 328, height: 100 },
  view: { x: 6, y: 460, width: 348, height: 226 },
  user: { x: 180, y: 734 },
  userRuns: null,
  viewRuns: [],
  raiser: {
    from: { x: 400, y: 30 },
    legs: [{ to: { x: 316, y: 92 }, via: { x: 380, y: 60 }, tag: 'above' }],
    exit: { x: 400, y: 120 },
  },
  resolver: {
    from: { x: 400, y: 300 },
    legs: [
      { to: { x: 300, y: 126 }, via: { x: 380, y: 220 }, tag: 'above' },
      { to: { x: 180, y: 330 }, via: { x: 330, y: 320 }, tag: 'right' },
    ],
    exit: { x: 400, y: 420 },
  },
  pools: [
    { at: { x: 180, y: 160 }, r: 220, colour: 'blue' },
    { at: { x: 180, y: 380 }, r: 180, colour: 'mint' },
    { at: { x: 180, y: 600 }, r: 220, colour: 'cyan' },
  ],
};

interface StateTextProps {
  at: Point;
}

const OpenText = ({ at }: StateTextProps) => (
  <FigureText {...at} kind='mono' className='fill-ink/60'>
    open
  </FigureText>
);

const AnsweredText = ({ at }: StateTextProps) => (
  <FigureText {...at} kind='mono' className='fill-ink'>
    answered
  </FigureText>
);

const State = ({ at }: StateTextProps) => (
  <StepGate from={ANSWER_STEP} otherwise={<OpenText at={at} />}>
    <StepGate at={[ANSWER_STEP]} otherwise={<AnsweredText at={at} />}>
      <Rewrite {...at} before='open' after='answered' delay={500} />
    </StepGate>
  </StepGate>
);

interface LineProps {
  at: Point;
}

const QuestionLine = ({ at }: LineProps) => (
  <>
    <FigureText {...at} kind='mono' className='fill-coral font-semibold'>
      {ID}
    </FigureText>
    <State at={{ x: at.x + STATE_INSET, y: at.y }} />
  </>
);

interface StoreProps {
  store: Box;
}

const StoreSheet = ({ store }: StoreProps) => (
  <Sheet {...store} name={STORE} owner='project'>
    <QuestionLine at={{ x: store.x + 30, y: store.y + LINE_DROP }} />
  </Sheet>
);

const Store = ({ store }: StoreProps) => (
  <>
    <Part steps={[RAISE_STEP, READ_STEP, ANSWER_STEP, FOUND_STEP]} until={RESOLVE_STEP}>
      <Added step={RAISE_STEP} box={store} corner={SHEET_CORNER}>
        <StoreSheet store={store} />
      </Added>
    </Part>
    <Part steps={[RESOLVE_STEP]} until={RESOLVE_STEP + 1}>
      <g data-act='' style={{ animation: 'figure-gone 700ms ease-out 1400ms both' }}>
        <g opacity='0.45'>
          <Sheet {...store} name={STORE} owner='project'>
            <line
              x1={store.x + 28}
              x2={store.x + 210}
              y1={store.y + 26}
              y2={store.y + 26}
              strokeWidth='1.6'
              className='stroke-ink'
            />
          </Sheet>
        </g>
      </g>
    </Part>
  </>
);

interface ViewProps {
  view: Box;
}

interface ViewOptionProps {
  view: Box;
  drop: number;
  text: string;
  isChosen: boolean;
}

const ViewOption = ({ view, drop, text, isChosen }: ViewOptionProps) => {
  const ring = { x: view.x + RING_INSET, y: view.y + drop - 5 };
  const open = <Mark {...ring} kind='open' />;

  return (
    <>
      {isChosen ? (
        <StepGate from={ANSWER_STEP} otherwise={open}>
          <Mark {...ring} kind='holds' />
        </StepGate>
      ) : (
        open
      )}
      <FigureText x={view.x + OPTION_INSET} y={view.y + drop}>
        {text}
      </FigureText>
    </>
  );
};

const View = ({ view }: ViewProps) => {
  const listAt = { x: view.x + 24, y: view.y + ROW_DROP.list };

  return (
    <>
      <Place {...view} name='what the user builds' isOutside delay={100} steps={[COMMANDS_STEP]} />
      <Part steps={[READ_STEP]} until={RESOLVE_STEP}>
        <TypedLine {...listAt} text={ID} className='fill-coral font-semibold' delay={300} hasCaret={false} />
        <State at={{ x: listAt.x + STATE_INSET, y: listAt.y }} />
        <FigureText x={view.x + 24} y={view.y + ROW_DROP.header} kind='caps' className='fill-ink/60' delay={900}>
          Refund limit
        </FigureText>
        <FigureText x={view.x + 24} y={view.y + ROW_DROP.question} delay={1000}>
          Does a refund have a limit?
        </FigureText>
        <ViewOption view={view} drop={ROW_DROP.first} text='no limit' isChosen={false} />
        <ViewOption view={view} drop={ROW_DROP.second} text='a limit per refund' isChosen />
      </Part>
    </>
  );
};

interface RunProps {
  box: Box;
}

const UserRun = ({ box }: RunProps) => (
  <rect
    aria-hidden='true'
    x={box.x - 3}
    y={box.y - 3}
    width={box.width + 6}
    height={box.height + 6}
    rx={CHIP_CORNER + 3}
    strokeWidth='2'
    className='fill-ink/6 stroke-ink/60'
    style={{ animation: 'figure-flash 1600ms ease-out both' }}
  />
);

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={`${pool.at.x}-${pool.at.y}`} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    <Place {...layout.program} name='the rusu program' isOutside delay={100} steps={[COMMANDS_STEP]} />
    {ORDER.map((command, order) => (
      <CommandChip
        key={command}
        {...chipAt(layout, command)}
        command={COMMANDS[command]}
        delay={250 + order * 120}
        steps={[COMMANDS_STEP]}
      />
    ))}
    <Store store={layout.store} />
    <View view={layout.view} />
    <User {...layout.user} label='user' delay={200} steps={[COMMANDS_STEP]} />
    {layout.viewRuns.map(run => (
      <Flow key={`${run.to.x}-${run.to.y}`} {...run} owner='outside' steps={[READ_STEP]} />
    ))}
    {layout.userRuns && <Flow {...layout.userRuns} owner='outside' steps={[ANSWER_STEP]} />}
    <OnStep at={[READ_STEP]}>
      <UserRun box={chipOf(layout, 'list')} />
      <UserRun box={chipOf(layout, 'show')} />
    </OnStep>
    <OnStep at={[ANSWER_STEP]}>
      <UserRun box={chipOf(layout, 'answer')} />
    </OnStep>
    <OnArrival actor={RAISER} stop={0}>
      <Flash {...chipOf(layout, 'raise')} corner={CHIP_CORNER} />
    </OnArrival>
    <OnArrival actor={RESOLVER} stop={0}>
      <Flash {...chipOf(layout, 'list')} corner={CHIP_CORNER} />
      <ReadSweep {...layout.store} corner={SHEET_CORNER} />
    </OnArrival>
    <OnArrival actor={RESOLVER} stop={1}>
      <Flash {...chipOf(layout, 'resolve')} corner={CHIP_CORNER} />
    </OnArrival>
    <Actor id={RAISER} route={layout.raiser} stepStops={RAISER_STOPS} restStop={ABSENT} rest='stay' names={['a7f2']} />
    <Actor id={RESOLVER} route={layout.resolver} stepStops={RESOLVER_STOPS} names={['e41b', '9b05', 'c2d7']} />
  </>
);

export const TheCommands = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Choice } from '@/figure/choice';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Mark } from '@/figure/flip';
import { Flow } from '@/figure/flow';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { type LineBox, lineBoxes, sheetHeight } from '@/figure/sheet-layout';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox, chipBox } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

const LABEL =
  'A project has no convention until it needs one. A new project has none: the Conventions section of PROJECT.md says none yet, and the folder of conventions is empty. Agent a7f2 is about to write the first test, and no line of PROJECT.md names testing. It looks in the library of Rusu, outside the project, and a template for testing fits. It asks the user whether to take it, and the user says yes. It writes testing.md into the project, with the line when testing a flow, read testing.md. Later agent 3c9e is about to track work in linear.app, and no line names it. It looks in the library, and no template fits. It asks the user whether to research one, and the user says yes. It reads up on linear.app online, and writes issues.md into the project, with the line when tracking work, read issues.md. On a no, nothing is written.';

const SUMMARY = 'a convention comes in when a kind of work first needs one, from a template or from research, on a yes';

const STEPS: FigureStep[] = [
  { text: 'a new project has no conventions: PROJECT.md says none yet, and the folder is empty' },
  { agent: 'a7f2', text: 'is about to write the first test, and no line of PROJECT.md names testing' },
  { agent: 'a7f2', text: 'looks in the library, and a template fits' },
  { agent: 'a7f2', text: 'asks the user whether to take it, and the user says yes' },
  { agent: 'a7f2', text: 'writes testing.md into the project, with its line in PROJECT.md' },
  { agent: '3c9e', text: 'is about to track work in linear.app, and no line names it' },
  { agent: '3c9e', text: 'looks in the library, and no template fits' },
  { agent: '3c9e', text: 'asks the user whether to research one, and the user says yes' },
  { agent: '3c9e', text: 'reads up on linear.app online' },
  { agent: '3c9e', text: 'writes issues.md into the project, with its line in PROJECT.md' },
];

const FIRST_TEST_STEP = 2;
const TEMPLATE_STEP = 3;
const FIRST_YES_STEP = 4;
const TESTING_STEP = 5;
const TRACKING_STEP = 6;
const NO_TEMPLATE_STEP = 7;
const SECOND_YES_STEP = 8;
const RESEARCH_STEP = 9;
const ISSUES_STEP = 10;
const LAST_STEP = STEPS.length;

const fromStep = (first: number): number[] =>
  Array.from({ length: LAST_STEP - first + 1 }, (_, index) => first + index);

const TESTER = 'tester';
const TRACKER = 'tracker';
const AT_MOMENT = 0;
const AT_LIBRARY = 1;
const AT_USER = 2;
const AT_ONLINE = 3;
const TESTER_WRITES = 3;
const TRACKER_WRITES = 4;
const TESTER_STOPS = [ABSENT, AT_MOMENT, AT_LIBRARY, AT_USER, TESTER_WRITES, ...Array(5).fill(TESTER_WRITES)];
const TRACKER_STOPS = [...Array(5).fill(ABSENT), AT_MOMENT, AT_LIBRARY, AT_USER, AT_ONLINE, TRACKER_WRITES];

const MOMENT_LINES: SheetLine[] = [
  { text: 'track work in linear.app', change: { step: TRACKING_STEP, before: { text: 'write the first test' } } },
];

const MANUAL_LINES: SheetLine[] = [
  { kind: 'name', text: 'Conventions' },
  {
    kind: 'link',
    text: 'when testing a flow, read testing.md',
    change: { step: TESTING_STEP, before: { text: 'none yet', kind: 'note' } },
  },
  { kind: 'link', text: 'when tracking work, read issues.md', steps: fromStep(ISSUES_STEP) },
];

const TEMPLATES = ['testing.md', 'python.md', 'react.md'];
const FITTING = 0;
const NONE_NOTE = 'none for linear.app';
const DOCS = 'linear.app docs';
const DOCS_CHIP = 'linear.app';

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;

type Bend = { from: Point; to: Point; via: Point };

type Scene = {
  width: number;
  height: number;
  isCompact: boolean;
  moment: { x: number; y: number; width: number };
  manual: { x: number; y: number; width: number };
  library: Box & { rows: Row[]; none: Point };
  user: Point;
  choice: Point;
  online: Box & { docs: Point };
  outline: Box;
  testing: Row;
  issues: Row;
  fromTemplate: Bend;
  fromDocs: Bend;
  tester: { from: Point; legs: Leg[] };
  tracker: { from: Point; legs: Leg[] };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE_STAND = {
  moment: { to: { x: 36, y: 49 }, tag: 'below' },
  library: { to: { x: 392, y: 86 }, tag: 'above' },
  user: { to: { x: 706, y: 226 }, tag: 'right' },
} satisfies Record<string, Leg>;

const WIDE: Scene = {
  width: 940,
  height: 416,
  isCompact: false,
  moment: { x: 64, y: 16, width: 290 },
  manual: { x: 30, y: 104, width: 330 },
  library: {
    x: 410,
    y: 16,
    width: 210,
    height: 230,
    rows: [64, 112, 160].map(y => ({ x: 426, y, width: 178 })),
    none: { x: 428, y: 226 },
  },
  user: { x: 665, y: 226 },
  choice: { x: 619, y: 262 },
  online: { x: 700, y: 16, width: 220, height: 150, docs: { x: 722, y: 80 } },
  outline: { x: 400, y: 316, width: 520, height: 78 },
  testing: { x: 420, y: 337, width: 170 },
  issues: { x: 730, y: 337, width: 170 },
  fromTemplate: { from: { x: 515, y: 246 }, to: { x: 505, y: 337 }, via: { x: 510, y: 292 } },
  fromDocs: { from: { x: 810, y: 166 }, to: { x: 815, y: 337 }, via: { x: 812, y: 250 } },
  tester: {
    from: { x: -40, y: 49 },
    legs: [WIDE_STAND.moment, WIDE_STAND.library, WIDE_STAND.user, { to: { x: 380, y: 355 }, tag: 'left' }],
  },
  tracker: {
    from: { x: -40, y: 49 },
    legs: [
      WIDE_STAND.moment,
      { to: { x: 392, y: 214 }, tag: 'above' },
      WIDE_STAND.user,
      { to: { x: 684, y: 102 }, tag: 'left' },
      { to: { x: 904, y: 300 }, tag: 'above' },
    ],
  },
  pools: [
    { at: { x: 200, y: 220 }, r: 240, colour: 'cyan' },
    { at: { x: 660, y: 340 }, r: 260, colour: 'mint' },
    { at: { x: 660, y: 120 }, r: 240, colour: 'blue' },
  ],
};

const TALL_STAND = {
  moment: { to: { x: 30, y: 45 }, tag: 'below' },
  library: { to: { x: 213, y: 352 }, tag: 'above' },
  user: { to: { x: 330, y: 300 }, tag: 'left' },
} satisfies Record<string, Leg>;

const TALL: Scene = {
  width: 360,
  height: 640,
  isCompact: true,
  moment: { x: 60, y: 12, width: 288 },
  manual: { x: 12, y: 94, width: 336 },
  library: {
    x: 12,
    y: 300,
    width: 188,
    height: 190,
    rows: [346, 394].map(y => ({ x: 24, y, width: 164 })),
    none: { x: 26, y: 466 },
  },
  user: { x: 284, y: 330 },
  choice: { x: 238, y: 364 },
  online: { x: 222, y: 410, width: 126, height: 80, docs: { x: 234, y: 450 } },
  outline: { x: 12, y: 514, width: 336, height: 76 },
  testing: { x: 28, y: 534, width: 148 },
  issues: { x: 184, y: 534, width: 148 },
  fromTemplate: { from: { x: 106, y: 490 }, to: { x: 102, y: 534 }, via: { x: 104, y: 512 } },
  fromDocs: { from: { x: 285, y: 490 }, to: { x: 258, y: 534 }, via: { x: 272, y: 512 } },
  tester: {
    from: { x: -40, y: 45 },
    legs: [TALL_STAND.moment, TALL_STAND.library, TALL_STAND.user, { to: { x: 102, y: 612 }, tag: 'right' }],
  },
  tracker: {
    from: { x: -40, y: 45 },
    legs: [
      TALL_STAND.moment,
      TALL_STAND.library,
      TALL_STAND.user,
      { to: { x: 211, y: 470 }, tag: 'below' },
      { to: { x: 258, y: 612 }, tag: 'right' },
    ],
  },
  pools: [
    { at: { x: 180, y: 180 }, r: 220, colour: 'cyan' },
    { at: { x: 180, y: 560 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 400 }, r: 200, colour: 'blue' },
  ],
};

const conventionsBox = (scene: Scene): Box => {
  const boxes: LineBox[] = lineBoxes(scene.manual, MANUAL_LINES);
  const first = boxes[0]!;
  const last = boxes.at(-1)!;
  return { x: first.x, y: first.y, width: first.width, height: last.y + last.height - first.y };
};

const rowsBox = (rows: Row[]): Box => {
  const first = rows[0]!;
  const last = rows.at(-1)!;
  return { x: first.x, y: first.y, width: first.width, height: last.y + ROW_HEIGHT - first.y };
};

const docsBox = (scene: Scene): Box =>
  scene.isCompact
    ? chipBox(scene.online.docs, DOCS_CHIP)
    : { ...scene.online.docs, width: fileWidth(DOCS), height: 44 };

const routeOf = (walk: Scene['tester']): Route => ({ from: walk.from, legs: walk.legs });

const Library = ({ scene }: { scene: Scene }) => {
  const { library } = scene;
  const rows = TEMPLATES.slice(0, library.rows.length);
  return (
    <>
      <Place {...library} name='the library' isOutside delay={100} steps={[TEMPLATE_STEP, NO_TEMPLATE_STEP]} />
      <Part steps={[TEMPLATE_STEP, NO_TEMPLATE_STEP]}>
        {rows.map((name, index) => {
          const row = (state: 'standing' | 'holds') => (
            <FolderRow {...library.rows[index]!} name={name} owner='engine' state={state} delay={250 + index * 90} />
          );
          return index === FITTING ? (
            <StepGate key={name} from={TEMPLATE_STEP} otherwise={row('standing')}>
              {row('holds')}
            </StepGate>
          ) : (
            <g key={name}>{row('standing')}</g>
          );
        })}
      </Part>
      <Part steps={[NO_TEMPLATE_STEP]}>
        <Mark x={library.none.x + 8} y={library.none.y - 5} kind='open' />
        <FigureText x={library.none.x + 24} y={library.none.y} kind='note' delay={300}>
          {NONE_NOTE}
        </FigureText>
      </Part>
    </>
  );
};

const Online = ({ scene }: { scene: Scene }) => (
  <>
    <Place {...scene.online} name='online' isOutside delay={100} steps={[RESEARCH_STEP]} />
    {scene.isCompact ? (
      <WorkChip {...scene.online.docs} name={DOCS_CHIP} owner='outside' delay={300} steps={[RESEARCH_STEP]} />
    ) : (
      <FileCard {...scene.online.docs} name={DOCS} owner='outside' delay={300} steps={[RESEARCH_STEP]} />
    )}
  </>
);

const drawingOf = (scene: Scene) => {
  const momentHeight = sheetHeight({ ...scene.moment, isNote: true }, MOMENT_LINES);
  const lines = conventionsBox(scene);
  const templates = rowsBox(scene.library.rows);

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Sheet {...scene.manual} name='PROJECT.md' owner='project' lines={MANUAL_LINES} delay={100} />
      <OwnerOutline {...scene.outline} owner='project' label='conventions' delay={300} />
      <Sheet
        {...scene.moment}
        height={momentHeight}
        caps='about to'
        owner='agent'
        lines={MOMENT_LINES}
        steps={fromStep(FIRST_TEST_STEP)}
      />
      <Library scene={scene} />
      <User {...scene.user} delay={100} steps={[FIRST_YES_STEP, SECOND_YES_STEP]} />
      <Choice {...scene.choice} delay={500} steps={[FIRST_YES_STEP, SECOND_YES_STEP]} />
      <Online scene={scene} />
      <Flow {...scene.fromTemplate} owner='outside' delay={200} steps={[TESTING_STEP]} />
      <Added step={TESTING_STEP} box={blockBox(scene.testing)} corner={BLOCK_CORNER}>
        <Block {...scene.testing} name='testing.md' owner='project' delay={500} steps={[TESTING_STEP]} />
      </Added>
      <Flow {...scene.fromDocs} owner='outside' delay={200} steps={[ISSUES_STEP]} />
      <Added step={ISSUES_STEP} box={blockBox(scene.issues)} corner={BLOCK_CORNER}>
        <Block {...scene.issues} name='issues.md' owner='project' delay={500} steps={[ISSUES_STEP]} />
      </Added>
      <OnArrival actor={TESTER} stop={AT_MOMENT}>
        <Flash {...lines} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={TESTER} stop={AT_LIBRARY}>
        <ReadSweep {...templates} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={TESTER} stop={TESTER_WRITES}>
        <Flash {...blockBox(scene.testing)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={TRACKER} stop={AT_MOMENT}>
        <Flash {...lines} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={TRACKER} stop={AT_LIBRARY}>
        <ReadSweep {...templates} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={TRACKER} stop={AT_ONLINE}>
        <ReadSweep {...docsBox(scene)} corner={OUTLINE_CORNER} />
      </OnArrival>
      <OnArrival actor={TRACKER} stop={TRACKER_WRITES}>
        <Flash {...blockBox(scene.issues)} corner={BLOCK_CORNER} />
      </OnArrival>
      <Actor
        id={TESTER}
        route={routeOf(scene.tester)}
        stepStops={TESTER_STOPS}
        rest='stay'
        restStop={TESTER_WRITES}
        names={['a7f2']}
      />
      <Actor
        id={TRACKER}
        route={routeOf(scene.tracker)}
        stepStops={TRACKER_STOPS}
        rest='stay'
        restStop={TRACKER_WRITES}
        names={['3c9e']}
      />
    </>
  );
};

export const NoneUntilNeeded = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

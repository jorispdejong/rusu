import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { type LineBox, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { APPEAR, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'One kind of work. Under the heading Conventions, PROJECT.md holds one line per convention, and each line names the moment to read it: when testing a flow, read testing.md, and when tracking work, read issues.md. The first line leads to testing.md, one file in the folder of conventions. It holds the rules of one kind of work, testing: a flow gets an end-to-end test, and tests run on a fresh database. The second line leads to issues.md, which holds how work is tracked: work is tracked in linear.app, and an issue links its plan. linear.app is a tool outside the project, and the convention needs it. Agent a7f2 is about to test the sign-in flow, so the moment of the first line has come, and it reads testing.md. issues.md stays closed. After it, agent after agent with the same work does the same.';

const SUMMARY = 'a convention holds the rules of one kind of work, and its line in PROJECT.md names when to read it';

const STEPS: FigureStep[] = [
  { text: 'under Conventions, PROJECT.md holds one line per convention, naming the moment to read it' },
  { text: 'the line leads to testing.md, which holds the rules of one kind of work' },
  { text: 'issues.md holds how work is tracked, and needs linear.app, a tool outside the project' },
  { agent: 'a7f2', text: 'is about to test the sign-in flow, so the moment of testing.md has come' },
  { agent: 'a7f2', text: 'reads testing.md, and issues.md stays closed' },
];

const LINES_STEP = 1;
const TESTING_STEP = 2;
const ISSUES_STEP = 3;
const MOMENT_STEP = 4;
const READ_STEP = 5;

const READER = 'reader';
const READER_NAMES = ['a7f2', 'e41b', '9b05'];
const AT_MOMENT = 0;
const AT_CONVENTION = 1;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, AT_MOMENT, AT_CONVENTION];

const MANUAL_LINES: SheetLine[] = [
  { kind: 'name', text: 'Conventions' },
  { kind: 'link', text: 'when testing a flow, read testing.md' },
  { kind: 'link', text: 'when tracking work, read issues.md' },
];

const TESTING_LINE = 1;
const ISSUES_LINE = 2;

const TESTING_RULES: SheetLine[] = [
  { text: 'a flow gets an end-to-end test' },
  { text: 'tests run on a fresh database' },
];

const ISSUES_RULES: SheetLine[] = [{ text: 'work is tracked in linear.app' }, { text: 'an issue links its plan' }];

const MOMENT_LINES: SheetLine[] = [{ text: 'test the sign-in flow' }];

const TOOL = 'linear.app';
const TOOL_HEIGHT = 44;

const CONVENTION_WIDTH = 300;
const SHEET_CORNER = 20;
const RING = 4;

type Bend = { from: Point; to: Point; via: Point };

type Scene = {
  width: number;
  height: number;
  moment: { x: number; y: number; width: number };
  manual: { x: number; y: number; width: number };
  outline: Box;
  testing: Point;
  issues: Point;
  outside: Box;
  tool: Point;
  links: Bend[];
  toTool: Bend;
  reader: { from: Point; moment: Leg; convention: Leg; exit: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const conventionSpot = (at: Point) => ({ ...at, width: CONVENTION_WIDTH });

const conventionBox = (at: Point, rules: SheetLine[]): Box => ({
  ...conventionSpot(at),
  height: sheetHeight(conventionSpot(at), rules),
});

const manualBoxes = (manual: Scene['manual']): LineBox[] => lineBoxes(manual, MANUAL_LINES);

const middleY = (box: Box): number => box.y + box.height / 2;

const wideScene = (): Scene => {
  const manual = { x: 40, y: 106, width: 330 };
  const boxes = manualBoxes(manual);
  const testing = { x: 436, y: 52 };
  const issues = { x: 436, y: 228 };
  const testingLine = boxes[TESTING_LINE]!;
  const issuesLine = boxes[ISSUES_LINE]!;
  const firstRule = lineBoxes(conventionSpot(issues), ISSUES_RULES)[0]!;
  const tool = { x: 790, y: middleY(firstRule) - 22 };
  return {
    width: 940,
    height: 424,
    moment: { x: 70, y: 16, width: 300 },
    manual,
    outline: { x: 420, y: 30, width: 332, height: 376 },
    testing,
    issues,
    outside: { x: 774, y: tool.y - 52, width: 152, height: 118 },
    tool,
    links: [
      {
        from: { x: testingLine.x + testingLine.width, y: middleY(testingLine) },
        to: { x: testing.x, y: testing.y + 25 },
        via: { x: 410, y: middleY(testingLine) },
      },
      {
        from: { x: issuesLine.x + issuesLine.width, y: middleY(issuesLine) },
        to: { x: issues.x, y: issues.y + 25 },
        via: { x: 410, y: middleY(issuesLine) },
      },
    ],
    toTool: {
      from: { x: firstRule.x + firstRule.width, y: middleY(firstRule) },
      to: { x: tool.x, y: middleY(firstRule) },
      via: { x: (firstRule.x + firstRule.width + tool.x) / 2, y: middleY(firstRule) + 1 },
    },
    reader: {
      from: { x: -40, y: 49 },
      moment: { to: { x: 42, y: 49 }, tag: 'below' },
      convention: { to: { x: 776, y: 112 }, via: { x: 560, y: 4 }, tag: 'right' },
      exit: { x: 990, y: 40 },
    },
    pools: [
      { at: { x: 200, y: 200 }, r: 240, colour: 'cyan' },
      { at: { x: 600, y: 220 }, r: 280, colour: 'mint' },
    ],
  };
};

const tallScene = (): Scene => {
  const manual = { x: 12, y: 96, width: 336 };
  const manualBottom = manual.y + sheetHeight(manual, MANUAL_LINES);
  const outlineTop = manualBottom + 26;
  const testing = { x: 30, y: outlineTop + 22 };
  const testingBox = conventionBox(testing, TESTING_RULES);
  const issues = { x: 30, y: testingBox.y + testingBox.height + 16 };
  const issuesBox = conventionBox(issues, ISSUES_RULES);
  const outlineBottom = issuesBox.y + issuesBox.height + 16;
  const outsideTop = outlineBottom + 20;
  const tool = { x: 200, y: outsideTop + 8 };
  return {
    width: 360,
    height: outsideTop + 76,
    moment: { x: 60, y: 12, width: 288 },
    manual,
    outline: { x: 12, y: outlineTop, width: 336, height: outlineBottom - outlineTop },
    testing,
    issues,
    outside: { x: 12, y: outsideTop, width: 336, height: 60 },
    tool,
    links: [{ from: { x: 180, y: manualBottom }, to: { x: 180, y: outlineTop + 12 }, via: { x: 180, y: outlineTop } }],
    toTool: {
      from: { x: 266, y: issuesBox.y + issuesBox.height },
      to: { x: 266, y: tool.y },
      via: { x: 266, y: outsideTop },
    },
    reader: {
      from: { x: -40, y: 45 },
      moment: { to: { x: 30, y: 45 }, tag: 'below' },
      convention: { to: { x: 336, y: outlineTop - 4 }, via: { x: 380, y: 200 }, tag: 'left' },
      exit: { x: 400, y: outlineTop + 120 },
    },
    pools: [
      { at: { x: 180, y: 200 }, r: 220, colour: 'cyan' },
      { at: { x: 180, y: 520 }, r: 280, colour: 'mint' },
    ],
  };
};

const readerRoute = (scene: Scene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.moment, scene.reader.convention],
  exit: scene.reader.exit,
});

const MomentRing = ({ box }: { box: LineBox }) => (
  <g className={APPEAR} style={at(200)}>
    <rect
      x={box.x - RING}
      y={box.y - RING}
      width={box.width + RING * 2}
      height={box.height + RING * 2}
      rx='13'
      strokeWidth='1.6'
      className='fill-coral/[0.06] stroke-coral'
    />
  </g>
);

const drawingOf = (scene: Scene) => {
  const boxes = manualBoxes(scene.manual);
  const testingLine = boxes[TESTING_LINE]!;
  const testingBox = conventionBox(scene.testing, TESTING_RULES);
  const momentHeight = sheetHeight({ ...scene.moment, isNote: true }, MOMENT_LINES);

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Sheet
        {...scene.manual}
        name='PROJECT.md'
        owner='project'
        lines={MANUAL_LINES}
        delay={100}
        steps={[LINES_STEP, MOMENT_STEP]}
      />
      <Part steps={[MOMENT_STEP, READ_STEP]}>
        <MomentRing box={testingLine} />
      </Part>
      <Added step={TESTING_STEP} box={scene.outline} corner={14}>
        <OwnerOutline {...scene.outline} owner='project' label='conventions' delay={100} steps={[TESTING_STEP]} />
      </Added>
      <Flow {...scene.links[0]!} owner='project' delay={300} steps={[TESTING_STEP]} />
      <Sheet
        {...conventionSpot(scene.testing)}
        name='testing.md'
        owner='project'
        lines={TESTING_RULES}
        delay={400}
        steps={[TESTING_STEP, READ_STEP]}
      />
      {scene.links[1] && <Flow {...scene.links[1]} owner='project' delay={300} steps={[ISSUES_STEP]} />}
      <Sheet
        {...conventionSpot(scene.issues)}
        name='issues.md'
        owner='project'
        lines={ISSUES_RULES}
        delay={400}
        steps={[ISSUES_STEP]}
      />
      <Place {...scene.outside} name='outside' isOutside delay={600} steps={[ISSUES_STEP]} />
      <Added step={ISSUES_STEP} box={{ ...scene.tool, width: fileWidth(TOOL), height: TOOL_HEIGHT }} corner={14}>
        <FileCard {...scene.tool} name={TOOL} owner='outside' delay={800} steps={[ISSUES_STEP]} />
      </Added>
      <Flow {...scene.toTool} owner='project' delay={1000} steps={[ISSUES_STEP]} />
      <Sheet
        {...scene.moment}
        height={momentHeight}
        caps='about to'
        owner='agent'
        lines={MOMENT_LINES}
        steps={[MOMENT_STEP, READ_STEP]}
      />
      <OnArrival actor={READER} stop={AT_MOMENT}>
        <Flash {...testingLine} corner={13} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_CONVENTION}>
        <ReadSweep {...testingBox} corner={SHEET_CORNER} />
      </OnArrival>
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

const WIDE = wideScene();

const TALL = tallScene();

export const OneKindOfWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

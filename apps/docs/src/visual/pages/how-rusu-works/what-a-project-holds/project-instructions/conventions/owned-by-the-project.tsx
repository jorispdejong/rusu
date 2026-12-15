import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Choice } from '@/figure/drawings/choice';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { type LineBox, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';
import { StepGate } from '@/figure/player/step-gate';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'Owned by the project. The project holds testing.md, taken from a template of the library of Rusu, and issues.md, which says work is tracked in linear.app. Each has its line in PROJECT.md. Agent e41b changes the rule of testing.md from tests run on a fresh database to tests run on a seeded database, and the template in the library keeps its text. Later the template changes its rule to tests run in a fresh container, and testing.md keeps its own. The project owns the text, and the library plays no further part. Then the project stops tracking work in linear.app, so the kind of work of issues.md has left. e41b asks the user whether to remove issues.md, and the user says no, so it stays and nothing is written. In a later session agent 9b05 asks again, the user says yes, and issues.md is removed with its line in PROJECT.md.';

const SUMMARY = 'the project owns the text of its conventions, and one whose work has left goes on a yes';

const STEPS: FigureStep[] = [
  { text: 'the project holds testing.md, taken from a template of the library, and issues.md' },
  { agent: 'e41b', text: 'changes a rule of testing.md, and the template keeps its text' },
  { text: 'the template changes in the library, and testing.md keeps its own' },
  { text: 'the project stops tracking work in linear.app' },
  { agent: 'e41b', text: 'asks whether to remove issues.md, and on a no nothing changes' },
  { agent: '9b05', text: 'asks again in a later session, and on a yes issues.md goes with its line' },
];

const HOLDS_STEP = 1;
const EDIT_STEP = 2;
const TEMPLATE_STEP = 3;
const LEFT_STEP = 4;
const NO_STEP = 5;
const YES_STEP = 6;
const LAST_STEP = STEPS.length;

const fromStep = (first: number): number[] =>
  Array.from({ length: LAST_STEP - first + 1 }, (_, index) => first + index);

const EDITOR = 'editor';
const REMOVER = 'remover';
const AT_TESTING = 0;
const AT_ASKING = 1;
const AT_ANSWER = 0;
const EDITOR_STOPS = [ABSENT, AT_TESTING, AT_TESTING, AT_TESTING, AT_ASKING, AT_ASKING];
const REMOVER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_ANSWER];

const FRESH = 'tests run on a fresh database';
const SEEDED = 'tests run on a seeded database';
const CONTAINER = 'tests run in a fresh container';
const TRACKED = 'work is tracked in linear.app';
const TOOL = 'linear.app';

const MANUAL_LINES: SheetLine[] = [
  { kind: 'name', text: 'Conventions' },
  { kind: 'link', text: 'when testing a flow, read testing.md' },
  {
    kind: 'link',
    text: 'when tracking work, read issues.md',
    state: 'struck',
    change: { step: YES_STEP, before: { text: 'when tracking work, read issues.md' } },
  },
];

const OPEN_RULE: SheetLine[] = [{ text: '' }];

const ISSUES_RULES: SheetLine[] = [
  { text: TRACKED, state: 'struck', change: { step: YES_STEP, before: { text: TRACKED } } },
];

const ISSUES_LINE = 2;
const SHEET_WIDTH = 300;
const SHEET_CORNER = 20;
const RULE_INSET = 26;
const RULE_BASELINE = 21;
const RULE_SIZE = 14;

type Bend = { from: Point; to: Point; via: Point };

type Scene = {
  width: number;
  height: number;
  manual: { x: number; y: number; width: number };
  library: Box;
  template: Point & { width: number };
  outline: Box;
  testing: Point & { width: number };
  issues: Point & { width: number };
  outside: Box;
  tool: Point;
  user: Point;
  choice: Point;
  links: Bend[];
  taken: Bend;
  toTool: Bend;
  editor: Route;
  remover: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const sheetBox = (spot: Point & { width: number }, lines: SheetLine[]): Box => ({
  ...spot,
  height: sheetHeight(spot, lines),
});

const ruleBox = (spot: Point & { width: number }): LineBox => lineBoxes(spot, OPEN_RULE)[0]!;

const middleY = (box: Box): number => box.y + box.height / 2;

const wideScene = (): Scene => {
  const manual = { x: 20, y: 24, width: 330 };
  const boxes = lineBoxes(manual, MANUAL_LINES);
  const template = { x: 35, y: 290, width: SHEET_WIDTH };
  const testing = { x: 395, y: 72, width: SHEET_WIDTH };
  const issues = { x: 395, y: 210, width: SHEET_WIDTH };
  const issuesRule = lineBoxes(issues, ISSUES_RULES)[0]!;
  const tool = { x: 764, y: middleY(issuesRule) - 22 };
  const testingLine = boxes[1]!;
  const issuesLine = boxes[ISSUES_LINE]!;
  const templateBox = sheetBox(template, OPEN_RULE);
  return {
    width: 940,
    height: 476,
    manual,
    library: { x: 20, y: 244, width: 330, height: templateBox.height + 70 },
    template,
    outline: { x: 380, y: 40, width: 330, height: 306 },
    testing,
    issues,
    outside: { x: 744, y: tool.y - 52, width: 176, height: 118 },
    tool,
    user: { x: 800, y: 400 },
    choice: { x: 754, y: 436 },
    links: [
      {
        from: { x: testingLine.x + testingLine.width, y: middleY(testingLine) },
        to: { x: testing.x, y: testing.y + 25 },
        via: { x: 372, y: middleY(testingLine) },
      },
      {
        from: { x: issuesLine.x + issuesLine.width, y: middleY(issuesLine) },
        to: { x: issues.x, y: issues.y + 25 },
        via: { x: 372, y: middleY(issuesLine) },
      },
    ],
    taken: {
      from: { x: template.x + SHEET_WIDTH, y: middleY(templateBox) },
      to: { x: testing.x, y: testing.y + 80 },
      via: { x: 374, y: 300 },
    },
    toTool: {
      from: { x: issuesRule.x + issuesRule.width, y: middleY(issuesRule) },
      to: { x: tool.x, y: middleY(issuesRule) },
      via: { x: (issuesRule.x + issuesRule.width + tool.x) / 2, y: middleY(issuesRule) + 1 },
    },
    editor: {
      from: { x: -40, y: 150 },
      legs: [
        { to: { x: 724, y: 98 }, via: { x: 380, y: -40 }, tag: 'right' },
        { to: { x: 744, y: 400 }, via: { x: 726, y: 250 }, tag: 'left' },
      ],
    },
    remover: {
      from: { x: 990, y: 470 },
      legs: [{ to: { x: 870, y: 400 }, tag: 'above' }],
    },
    pools: [
      { at: { x: 190, y: 180 }, r: 240, colour: 'cyan' },
      { at: { x: 560, y: 220 }, r: 260, colour: 'mint' },
      { at: { x: 190, y: 360 }, r: 200, colour: 'blue' },
    ],
  };
};

const tallScene = (): Scene => {
  const manual = { x: 12, y: 12, width: 336 };
  const manualBottom = manual.y + sheetHeight(manual, MANUAL_LINES);
  const libraryTop = manualBottom + 20;
  const template = { x: 24, y: libraryTop + 46, width: 312 };
  const templateBox = sheetBox(template, OPEN_RULE);
  const libraryBottom = templateBox.y + templateBox.height + 18;
  const outlineTop = libraryBottom + 22;
  const testing = { x: 24, y: outlineTop + 24, width: 312 };
  const testingBox = sheetBox(testing, OPEN_RULE);
  const issues = { x: 24, y: testingBox.y + testingBox.height + 16, width: 312 };
  const issuesBox = sheetBox(issues, ISSUES_RULES);
  const outlineBottom = issuesBox.y + issuesBox.height + 16;
  const outsideTop = outlineBottom + 22;
  const tool = { x: 200, y: outsideTop + 8 };
  const userRow = outsideTop + 100;
  return {
    width: 360,
    height: userRow + 84,
    manual,
    library: { x: 12, y: libraryTop, width: 336, height: libraryBottom - libraryTop },
    template,
    outline: { x: 12, y: outlineTop, width: 336, height: outlineBottom - outlineTop },
    testing,
    issues,
    outside: { x: 12, y: outsideTop, width: 336, height: 60 },
    tool,
    user: { x: 180, y: userRow },
    choice: { x: 134, y: userRow + 36 },
    links: [],
    taken: {
      from: { x: 180, y: templateBox.y + templateBox.height },
      to: { x: 180, y: testing.y },
      via: { x: 180, y: outlineTop },
    },
    toTool: {
      from: { x: 262, y: issuesBox.y + issuesBox.height },
      to: { x: 262, y: tool.y },
      via: { x: 262, y: outsideTop },
    },
    editor: {
      from: { x: -40, y: outlineTop + 60 },
      legs: [
        { to: { x: 326, y: outlineTop + 10 }, via: { x: 160, y: outlineTop - 30 }, tag: 'left' },
        { to: { x: 110, y: userRow }, via: { x: -20, y: outlineBottom }, tag: 'left' },
      ],
    },
    remover: {
      from: { x: 400, y: userRow + 20 },
      legs: [{ to: { x: 250, y: userRow }, tag: 'right' }],
    },
    pools: [
      { at: { x: 180, y: 160 }, r: 220, colour: 'cyan' },
      { at: { x: 180, y: outlineTop + 140 }, r: 240, colour: 'mint' },
      { at: { x: 180, y: libraryTop + 80 }, r: 180, colour: 'blue' },
    ],
  };
};

const RuleText = ({ at, text }: { at: Point; text: string }) => (
  <text x={at.x} y={at.y} className='fill-ink/85 font-text font-medium' style={{ fontSize: RULE_SIZE }}>
    {text}
  </text>
);

const ChangingRule = ({ spot, step, after }: { spot: Point & { width: number }; step: number; after: string }) => {
  const box = ruleBox(spot);
  const at = { x: box.x + RULE_INSET, y: box.y + RULE_BASELINE };
  return (
    <StepGate from={step} otherwise={<RuleText at={at} text={FRESH} />}>
      <Part steps={fromStep(step)}>
        <Rewrite {...at} before={FRESH} after={after} size={RULE_SIZE} look='text' delay={200} />
      </Part>
    </StepGate>
  );
};

const drawingOf = (scene: Scene) => {
  const testingBox = sheetBox(scene.testing, OPEN_RULE);
  const issuesBox = sheetBox(scene.issues, ISSUES_RULES);

  return (
    <>
      {scene.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <StepDim from={YES_STEP}>
        {scene.links[1] && <Flow {...scene.links[1]} owner='project' delay={300} steps={[HOLDS_STEP]} />}
      </StepDim>
      <Sheet
        {...scene.manual}
        name='PROJECT.md'
        owner='project'
        lines={MANUAL_LINES}
        delay={100}
        steps={[HOLDS_STEP, YES_STEP]}
      />
      {scene.links[0] && <Flow {...scene.links[0]} owner='project' delay={300} steps={[HOLDS_STEP]} />}
      <Place {...scene.library} name='the library' isOutside delay={100} steps={[HOLDS_STEP, TEMPLATE_STEP]} />
      <Sheet
        {...scene.template}
        name='testing.md'
        owner='engine'
        lines={OPEN_RULE}
        delay={200}
        steps={[HOLDS_STEP, EDIT_STEP, TEMPLATE_STEP]}
      >
        <ChangingRule spot={scene.template} step={TEMPLATE_STEP} after={CONTAINER} />
      </Sheet>
      <Flow {...scene.taken} owner='outside' delay={400} steps={[HOLDS_STEP]} />
      <OwnerOutline {...scene.outline} owner='project' label='conventions' delay={100} />
      <Sheet
        {...scene.testing}
        name='testing.md'
        owner='project'
        lines={OPEN_RULE}
        delay={300}
        steps={[HOLDS_STEP, EDIT_STEP, TEMPLATE_STEP]}
      >
        <ChangingRule spot={scene.testing} step={EDIT_STEP} after={SEEDED} />
      </Sheet>
      <StepDim from={YES_STEP}>
        <Sheet
          {...scene.issues}
          name='issues.md'
          owner='project'
          lines={ISSUES_RULES}
          delay={400}
          steps={[HOLDS_STEP, LEFT_STEP, NO_STEP, YES_STEP]}
        />
        <Flow {...scene.toTool} owner='project' delay={600} steps={[HOLDS_STEP, LEFT_STEP]} />
      </StepDim>
      <Place {...scene.outside} name='outside' isOutside delay={500} steps={[HOLDS_STEP, LEFT_STEP]} />
      <StepGate from={LEFT_STEP} otherwise={<FileCard {...scene.tool} name={TOOL} owner='outside' delay={700} />}>
        <FileCard {...scene.tool} name={TOOL} owner='outside' state='struck' />
      </StepGate>
      <User {...scene.user} delay={100} steps={[NO_STEP, YES_STEP]} />
      <Part until={YES_STEP}>
        <Choice {...scene.choice} answer='no' delay={500} steps={[NO_STEP]} />
      </Part>
      <Choice {...scene.choice} delay={500} steps={[YES_STEP]} />
      <OnArrival actor={EDITOR} stop={AT_TESTING}>
        <Flash {...testingBox} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={EDITOR} stop={AT_ASKING}>
        <ReadSweep {...issuesBox} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={REMOVER} stop={AT_ANSWER}>
        <Flash {...issuesBox} corner={SHEET_CORNER} />
      </OnArrival>
      <Actor
        id={EDITOR}
        route={scene.editor}
        stepStops={EDITOR_STOPS}
        rest='stay'
        restStop={AT_ASKING}
        names={['e41b']}
      />
      <Actor
        id={REMOVER}
        route={scene.remover}
        stepStops={REMOVER_STOPS}
        rest='stay'
        restStop={AT_ANSWER}
        names={['9b05']}
      />
    </>
  );
};

const WIDE = wideScene();

const TALL = tallScene();

export const OwnedByTheProject = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { type LineBox, lineBoxes, sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { exampleLabel } from '@/visual/pages/for-humans/example';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, blockBox, capsuleBox, openPlan } from '@/visual/pages/for-humans/parts';

const LABEL =
  'What PROJECT.md holds. Under it stands the Rusu engine, with recursive planning and self-maintenance, the same in every project. PROJECT.md is the project’s own. It is committed, so it holds for every user. PROJECT.md opens with one sentence that says what the project is, a shop with a website and payments, and a link to the root plan, plans/README.md, which stands in the plan folders. A link to the runbook, SET_UP_THIS_PROJECT.md, follows. The runbook is the project’s own, and it sets up the project on a fresh clone. Then come sections the project chooses for itself, such as Git, where work is committed on main. Two sections are named by the engine. Checks holds how the project checks its work. Conventions holds one line per convention, and each line names the moment to read one file in the folder of conventions: when testing a flow, read testing.md, and when tracking work, read issues.md. Agent a7f2 arrives and reads PROJECT.md from top to bottom, as every session does, and after it agent after agent does the same.';

const SUMMARY = 'PROJECT.md says what the project is, how it works, how it is checked and when to read each convention';

const STEPS: FigureStep[] = [
  { text: 'the engine is the same in every project, and PROJECT.md is the project’s own, committed for every user' },
  { text: 'PROJECT.md opens with what the project is, and a link to its root plan' },
  { text: 'then a link to the runbook, which takes a fresh clone to a project ready to work on' },
  { text: 'then come sections of the project’s own, such as how it uses git' },
  { text: 'Checks, a section the engine names: how the project checks its work' },
  { text: 'Conventions, a section the engine names: one line per convention, naming the moment to read it' },
  { agent: 'a7f2', text: 'arrives and reads PROJECT.md from top to bottom, as every session does' },
];

const ENGINE_STEP = 1;
const OPENING_STEP = 2;
const RUNBOOK_STEP = 3;
const OWN_STEP = 4;
const CHECKS_STEP = 5;
const CONVENTIONS_STEP = 6;

const READER = 'reader';
const READER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];
const AT_SHEET = 0;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, AT_SHEET];

const LINES: SheetLine[] = [
  { kind: 'quote', text: 'A shop, with a website and payments.', steps: [OPENING_STEP] },
  { kind: 'link', text: 'plans/README.md', steps: [OPENING_STEP] },
  { kind: 'link', text: 'docs/SET_UP_THIS_PROJECT.md', steps: [RUNBOOK_STEP] },
  { kind: 'name', text: 'Git', steps: [OWN_STEP] },
  { text: 'work is committed on main', steps: [OWN_STEP] },
  { kind: 'name', text: 'Checks', steps: [CHECKS_STEP] },
  { text: 'bun run test, then bun run build', steps: [CHECKS_STEP] },
  { kind: 'name', text: 'Conventions', steps: [CONVENTIONS_STEP] },
  { kind: 'link', text: 'when testing a flow, read testing.md', steps: [CONVENTIONS_STEP] },
  { kind: 'link', text: 'when tracking work, read issues.md', steps: [CONVENTIONS_STEP] },
];

const ROOT_LINK = 1;
const RUNBOOK_LINK = 2;
const OWN_HEADING = 3;
const CHECKS_HEADING = 5;
const CONVENTIONS_HEADING = 7;
const CONVENTION_LINES = [8, 9];
const RUNBOOK = 'SET_UP_THIS_PROJECT.md';
const CONVENTIONS = ['testing.md', 'issues.md'];
const ENGINE_PARTS = ['recursive planning', 'self-maintenance'];
const ENGINE_HEIGHT = 62;
const ENGINE_PART_DROP = 15;

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;
const SHEET_CORNER = 20;
const HEADING_NOTE_INSET = 30;
const HEADING_BASELINE = 16;

type Scene = {
  width: number;
  height: number;
  sheet: { x: number; y: number; width: number };
  committed: Point;
  engine: { outline: Box; rows: Row[]; note: Point };
  plans: { outline: Box; root: Point; link: Bend };
  runbook: { row: Row; link: Bend; note: Point };
  conventions: { outline: Box; rows: Row[]; links: Bend[] };
  reader: { from: Point; stand: Leg; exit: Point };
  pools: PoolSpot[];
};

const rootPlanAt = (at: Point) => openPlan('root', exampleLabel('root'), at);

const boxesOf = (scene: Scene): LineBox[] => lineBoxes(scene.sheet, LINES);

const sheetBoxOf = (scene: Scene): Box => ({ ...scene.sheet, height: sheetHeight(scene.sheet, LINES) });

const middleOf = (box: LineBox): number => box.y + box.height / 2;

const wideScene = (): Scene => {
  const sheet = { x: 70, y: 46, width: 480 };
  const boxes = lineBoxes(sheet, LINES);
  const engineTop = sheet.y + sheetHeight(sheet, LINES) + 40;
  const link = boxes[ROOT_LINK]!;
  const runbookLink = boxes[RUNBOOK_LINK]!;
  const conventionBoxes = CONVENTION_LINES.map(index => boxes[index]!);
  const root = { x: 770, y: 100 };
  const rootLeft = capsuleBox(rootPlanAt(root)).x;
  const rowX = 650;
  const rows = conventionBoxes.map(box => ({ x: rowX, y: middleOf(box) - 18, width: 240 }));
  return {
    width: 940,
    height: engineTop + ENGINE_HEIGHT + 24,
    sheet,
    committed: { x: 88, y: 32 },
    engine: {
      outline: { x: 70, y: engineTop, width: 480, height: ENGINE_HEIGHT },
      rows: [86, 316].map(x => ({ x, y: engineTop + ENGINE_PART_DROP, width: 218 })),
      note: { x: 566, y: engineTop + 38 },
    },
    plans: {
      outline: { x: 630, y: 70, width: 280, height: 80 },
      root,
      link: {
        from: { x: link.x + link.width, y: middleOf(link) },
        to: { x: rootLeft, y: root.y + 15 },
        via: { x: 640, y: middleOf(link) },
      },
    },
    runbook: {
      row: { x: rowX, y: middleOf(runbookLink) - 18, width: 240 },
      link: {
        from: { x: runbookLink.x + runbookLink.width, y: middleOf(runbookLink) },
        to: { x: rowX, y: middleOf(runbookLink) },
        via: { x: (runbookLink.x + runbookLink.width + rowX) / 2, y: middleOf(runbookLink) },
      },
      note: { x: rowX + 12, y: middleOf(runbookLink) + 42 },
    },
    conventions: {
      outline: { x: 630, y: (rows[0]?.y ?? 0) - 22, width: 280, height: 124 },
      rows,
      links: conventionBoxes.map((box, index) => ({
        from: { x: box.x + box.width, y: middleOf(box) },
        to: { x: rowX, y: middleOf(box) },
        via: { x: (box.x + box.width + rowX) / 2, y: middleOf(box) + (index === 0 ? -1 : 1) },
      })),
    },
    reader: { from: { x: -40, y: 260 }, stand: { to: { x: 40, y: 90 }, tag: 'below' }, exit: { x: -40, y: 420 } },
    pools: [
      { at: { x: 310, y: 210 }, r: 280, colour: 'cyan' },
      { at: { x: 770, y: 250 }, r: 220, colour: 'mint' },
    ],
  };
};

const tallScene = (): Scene => {
  const sheet = { x: 12, y: 216, width: 336 };
  const sheetBottom = sheet.y + sheetHeight(sheet, LINES);
  const outlineTop = sheetBottom + 34;
  const engineTop = outlineTop + 124 + 34;
  const root = { x: 290, y: 32 };
  const runbookX = 60;
  return {
    width: 360,
    height: engineTop + ENGINE_HEIGHT + 40,
    sheet,
    committed: { x: 96, y: 200 },
    engine: {
      outline: { x: 12, y: engineTop, width: 336, height: ENGINE_HEIGHT },
      rows: [24, 184].map(x => ({ x, y: engineTop + ENGINE_PART_DROP, width: 152 })),
      note: { x: 30, y: engineTop + ENGINE_HEIGHT + 22 },
    },
    plans: {
      outline: { x: 12, y: 14, width: 336, height: 66 },
      root,
      link: { from: { x: root.x, y: sheet.y }, to: { x: root.x, y: 62 }, via: { x: root.x, y: 139 } },
    },
    runbook: {
      row: { x: 12, y: 98, width: 214 },
      link: { from: { x: runbookX, y: sheet.y }, to: { x: runbookX, y: 134 }, via: { x: runbookX, y: 175 } },
      note: { x: 96, y: 158 },
    },
    conventions: {
      outline: { x: 12, y: outlineTop, width: 336, height: 124 },
      rows: [
        { x: 24, y: outlineTop + 22, width: 312 },
        { x: 24, y: outlineTop + 68, width: 312 },
      ],
      links: [{ from: { x: 180, y: sheetBottom }, to: { x: 180, y: outlineTop + 22 }, via: { x: 180, y: outlineTop } }],
    },
    reader: { from: { x: 400, y: 140 }, stand: { to: { x: 326, y: 184 }, tag: 'above' }, exit: { x: 400, y: 340 } },
    pools: [
      { at: { x: 180, y: 300 }, r: 280, colour: 'cyan' },
      { at: { x: 180, y: 600 }, r: 200, colour: 'mint' },
    ],
  };
};

const readerRoute = (scene: Scene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.stand],
  exit: scene.reader.exit,
});

interface HeadingNoteProps {
  scene: Scene;
  box: LineBox | undefined;
  isEngine?: boolean;
  children: string;
}

const HeadingNote = ({ scene, box, isEngine = false, children }: HeadingNoteProps) =>
  box ? (
    <FigureText
      x={scene.sheet.x + scene.sheet.width - HEADING_NOTE_INSET}
      y={box.y + HEADING_BASELINE}
      kind='note'
      anchor='end'
      className={isEngine ? 'fill-blue' : undefined}
      delay={300}
    >
      {children}
    </FigureText>
  ) : null;

const drawingOf = (scene: Scene) => {
  const { engine, plans, runbook, conventions } = scene;
  const boxes = boxesOf(scene);
  const rootPlan = rootPlanAt(plans.root);

  return (
    <>
      <Pools pools={scene.pools} />
      <OwnerOutline {...engine.outline} owner='engine' label='Rusu engine' steps={[ENGINE_STEP]} />
      {ENGINE_PARTS.map((name, index) => (
        <Block
          key={name}
          {...engine.rows[index]!}
          name={name}
          nameKind='thing'
          owner='engine'
          delay={150 + index * 150}
          steps={[ENGINE_STEP]}
        />
      ))}
      <Part steps={[ENGINE_STEP]}>
        <FigureText {...engine.note} kind='note' delay={450}>
          the same in every project
        </FigureText>
        <FigureText {...scene.committed} kind='note' delay={700}>
          committed, for every user
        </FigureText>
      </Part>
      <Sheet {...scene.sheet} name='PROJECT.md' owner='project' note='every session' lines={LINES} hasGlow />
      <Part steps={[OWN_STEP]}>
        <HeadingNote scene={scene} box={boxes[OWN_HEADING]}>
          the project’s own
        </HeadingNote>
      </Part>
      <Part steps={[CHECKS_STEP]}>
        <HeadingNote scene={scene} box={boxes[CHECKS_HEADING]} isEngine>
          named by the engine
        </HeadingNote>
      </Part>
      <Part steps={[CONVENTIONS_STEP]}>
        <HeadingNote scene={scene} box={boxes[CONVENTIONS_HEADING]} isEngine>
          named by the engine
        </HeadingNote>
      </Part>
      <Added step={OPENING_STEP} box={plans.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...plans.outline} owner='plans' label='plan folders' delay={200} steps={[OPENING_STEP]} />
        <PlanTree plans={[rootPlan]} delay={350} steps={[OPENING_STEP]} />
      </Added>
      <Flow {...plans.link} owner='project' delay={700} steps={[OPENING_STEP]} />
      <Added step={RUNBOOK_STEP} box={blockBox(runbook.row)} corner={BLOCK_CORNER}>
        <Block {...runbook.row} name={RUNBOOK} owner='project' delay={200} steps={[RUNBOOK_STEP]} />
      </Added>
      <Flow {...runbook.link} owner='project' delay={500} steps={[RUNBOOK_STEP]} />
      <Part steps={[RUNBOOK_STEP]}>
        <FigureText {...runbook.note} kind='note' delay={700}>
          sets up a fresh clone
        </FigureText>
      </Part>
      <Added step={CONVENTIONS_STEP} box={conventions.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline
          {...conventions.outline}
          owner='project'
          label='conventions'
          delay={300}
          steps={[CONVENTIONS_STEP]}
        />
        {CONVENTIONS.map((name, index) => (
          <Block
            key={name}
            {...conventions.rows[index]!}
            name={name}
            owner='project'
            delay={500 + index * 200}
            steps={[CONVENTIONS_STEP]}
          />
        ))}
      </Added>
      {conventions.links.map((link, index) => (
        <Flow key={index} {...link} owner='project' width={1.6} delay={900 + index * 200} steps={[CONVENTIONS_STEP]} />
      ))}
      <OnArrival actor={READER} stop={AT_SHEET}>
        <ReadSweep {...sheetBoxOf(scene)} corner={SHEET_CORNER} />
      </OnArrival>
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

const WIDE = wideScene();

const TALL = tallScene();

export const ProjectMdHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

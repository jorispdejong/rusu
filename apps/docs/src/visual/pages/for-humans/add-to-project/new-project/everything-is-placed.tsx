import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { commandChipBox } from '@/figure/drawings/command-chip';
import { Flash } from '@/figure/drawings/effects';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { RestCycle } from '@/figure/player/rest-loop';
import {
  BLOCK_CORNER,
  type Bead,
  COPY_LANDS_MS,
  Command,
  Copy,
  Engine,
  type EngineLayout,
  History,
  type HistoryLayout,
  Record,
  type RecordLayout,
  Source,
  type SourceLayout,
  StepNote,
  besideChip,
  recordBox,
  versionName,
} from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { EmptyWork } from '@/visual/pages/for-humans/empty-work';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, blockBox } from '@/visual/pages/for-humans/parts';

type Layout = {
  width: number;
  height: number;
  source: SourceLayout;
  chip: Point;
  project: Box;
  work: Box;
  engine: EngineLayout;
  record: RecordLayout;
  history: HistoryLayout;
  install: number;
  agent: { from: Point; atRecord: Point; atCommit: Point; exit: Point };
  blank: { band: Box; blocks: Row[] };
  prompts: Row;
  ignored: Point;
};

const LABEL =
  'Everything is placed. A new project holds no work yet, and its history is empty. Outside it stands the source of Rusu. Agent a7f2 runs rusu init at the top of the project. The engine of the newest version, version 1, is copied into the project with the prompts. Then the files that belong to this project are placed blank: the root plan plans/README.md, PROJECT.md and USER.md, which git ignores. The record, _rusu/rusu.toml, is written last and names version 1. a7f2 commits the install, the first commit on the history.';

const SUMMARY = 'rusu init places the engine, and the files of the project as blank files';

const STEPS: FigureStep[] = [
  { text: 'a new project, with no work and no history yet' },
  { text: 'the source of Rusu holds the engine, one version after another' },
  { agent: 'a7f2', text: 'runs rusu init at the top of the project' },
  { text: 'the newest version of the engine is copied into the project, with the prompts' },
  { text: 'the files of the project itself are placed blank, and git ignores USER.md' },
  { agent: 'a7f2', text: 'the record, _rusu/rusu.toml, is written last, and names version 1' },
  { agent: 'a7f2', text: 'commits the install' },
];

const PROJECT_STEP = 1;
const SOURCE_STEP = 2;
const INIT_STEP = 3;
const COPY_STEP = 4;
const BLANK_STEP = 5;
const RECORD_STEP = 6;
const COMMIT_STEP = 7;

const AGENT = 'agent';
const AT_CHIP = 0;
const AT_RECORD = 1;
const AT_COMMIT = 2;
const STEP_STOPS = [ABSENT, ABSENT, AT_CHIP, AT_CHIP, AT_CHIP, AT_RECORD, AT_COMMIT];

const IGNORED = 'git ignores USER.md';

const BLANK_FILES: { name: string; owner: 'project' | 'user' }[] = [
  { name: 'plans/README.md', owner: 'project' },
  { name: 'PROJECT.md', owner: 'project' },
  { name: 'USER.md', owner: 'user' },
];

const INIT = 'rusu init';
const REST_EVERY_MS = 6200;

const WIDE: Layout = {
  width: 940,
  height: 426,
  source: {
    place: { x: 20, y: 14, width: 260, height: 290 },
    outline: { x: 36, y: 62, width: 228, height: 226 },
    rows: {
      1: { x: 48, y: 238, width: 204 },
      2: { x: 48, y: 192, width: 204 },
      3: { x: 48, y: 146, width: 204 },
    },
  },
  chip: { x: 20, y: 322 },
  project: { x: 310, y: 14, width: 610, height: 290 },
  work: { x: 330, y: 62, width: 570, height: 44 },
  engine: {
    band: { x: 330, y: 142, width: 370, height: 58 },
    blocks: [
      { x: 340, y: 153, width: 110 },
      { x: 460, y: 153, width: 110 },
      { x: 580, y: 153, width: 110 },
    ],
    versionAt: { x: 614, y: 146 },
    editedAt: { x: 492, y: 204 },
  },
  record: { card: { x: 720, y: 149 }, versionAt: { x: 746, y: 216 } },
  history: { outline: { x: 310, y: 324, width: 610, height: 92 }, rail: { from: 330, to: 900, y: 358 } },
  install: 600,
  agent: {
    from: { x: -40, y: 342 },
    atRecord: { x: 910, y: 171 },
    atCommit: { x: 624, y: 336 },
    exit: { x: 990, y: 384 },
  },
  blank: {
    band: { x: 330, y: 230, width: 480, height: 58 },
    blocks: [
      { x: 340, y: 241, width: 150 },
      { x: 500, y: 241, width: 145 },
      { x: 655, y: 241, width: 145 },
    ],
  },
  prompts: { x: 822, y: 241, width: 78 },
  ignored: { x: 150, y: 390 },
};

const TALL: Layout = {
  width: 360,
  height: 752,
  source: {
    place: { x: 6, y: 6, width: 348, height: 126 },
    outline: { x: 20, y: 56, width: 320, height: 66 },
    rows: {
      1: { x: 30, y: 71, width: 96 },
      2: { x: 132, y: 71, width: 96 },
      3: { x: 234, y: 71, width: 96 },
    },
  },
  chip: { x: 6, y: 146 },
  project: { x: 6, y: 202, width: 348, height: 410 },
  work: { x: 20, y: 248, width: 320, height: 44 },
  engine: {
    band: { x: 20, y: 312, width: 320, height: 58 },
    blocks: [
      { x: 30, y: 323, width: 96 },
      { x: 132, y: 323, width: 96 },
      { x: 234, y: 323, width: 96 },
    ],
    versionAt: { x: 262, y: 316 },
    editedAt: { x: 164, y: 374 },
  },
  record: { card: { x: 20, y: 380 }, versionAt: { x: 212, y: 407 } },
  history: { outline: { x: 6, y: 650, width: 348, height: 92 }, rail: { from: 20, to: 340, y: 682 } },
  install: 230,
  agent: {
    from: { x: -40, y: 166 },
    atRecord: { x: 300, y: 404 },
    atCommit: { x: 252, y: 660 },
    exit: { x: 400, y: 730 },
  },
  blank: {
    band: { x: 20, y: 448, width: 320, height: 102 },
    blocks: [
      { x: 30, y: 460, width: 145 },
      { x: 185, y: 460, width: 145 },
      { x: 30, y: 504, width: 300 },
    ],
  },
  prompts: { x: 20, y: 562, width: 320 },
  ignored: { x: 180, y: 634 },
};

const agentRoute = (layout: Layout): Route => ({
  from: layout.agent.from,
  legs: [
    { to: besideChip(layout.chip, INIT), tag: 'right' },
    { to: layout.agent.atRecord, tag: 'above' },
    { to: layout.agent.atCommit, tag: 'right' },
  ],
  exit: layout.agent.exit,
});

const beadsOf = (layout: Layout): Bead[] => [{ x: layout.install, label: 'install', step: COMMIT_STEP, delay: 500 }];

const BlankFiles = ({ layout }: { layout: Layout['blank'] }) => (
  <Added step={BLANK_STEP} box={layout.band}>
    <OwnerOutline {...layout.band} owner='project' label='blank files' delay={150} steps={[BLANK_STEP]} />
    {BLANK_FILES.map(({ name, owner }, index) => (
      <Block
        key={name}
        {...layout.blocks[index]!}
        name={name}
        owner={owner}
        delay={300 + index * 120}
        steps={[BLANK_STEP]}
      />
    ))}
  </Added>
);

const RestCopy = ({ layout }: { layout: Layout }) => {
  const from = layout.source.rows[1];
  const { band } = layout.engine;
  const to = { x: band.x + band.width / 2 - from.width / 2, y: band.y + 11 };

  return (
    <Travel from={from} to={to} delay={300}>
      <g data-act='' style={{ animation: 'figure-gone 600ms ease-in 1500ms both' }}>
        <Block {...to} width={from.width} name={versionName(1)} nameKind='thing' owner='engine' />
      </g>
    </Travel>
  );
};

const drawingOf = (layout: Layout) => (
  <>
    <Pool cx={layout.source.place.x + 120} cy={layout.source.place.y + 140} r={180} colour='blue' />
    <Pool cx={layout.project.x + layout.project.width / 2} cy={layout.project.y + 100} r={260} colour='cyan' />
    <Source layout={layout.source} versions={[{ version: 1, step: SOURCE_STEP }]} />
    <Command at={layout.chip} command={INIT} step={INIT_STEP} />
    <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
    <EmptyWork box={layout.work} step={PROJECT_STEP} />
    <History layout={layout.history} step={PROJECT_STEP} beads={beadsOf(layout)} />
    <Copy from={layout.source.rows[1]} band={layout.engine.band} version={1} step={COPY_STEP} />
    <Engine layout={layout.engine} step={COPY_STEP} delay={COPY_LANDS_MS} version={{ before: 1 }} />
    <Added step={COPY_STEP} box={blockBox(layout.prompts)} corner={BLOCK_CORNER}>
      <Block
        {...layout.prompts}
        name='prompts'
        nameKind='thing'
        owner='engine'
        delay={COPY_LANDS_MS}
        steps={[COPY_STEP]}
      />
    </Added>
    <BlankFiles layout={layout.blank} />
    <Record layout={layout.record} step={RECORD_STEP} delay={200} version={{ before: 1 }} isAdded />
    <OnArrival actor={AGENT} stop={AT_CHIP}>
      <Flash {...commandChipBox(layout.chip, INIT)} corner={20} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_RECORD}>
      <Flash {...recordBox(layout.record)} corner={13} />
    </OnArrival>
    <StepNote at={layout.ignored} lines={[IGNORED]} step={BLANK_STEP} />
    <RestCycle everyMs={REST_EVERY_MS} items={[<RestCopy key='copy' layout={layout} />]} />
    <Actor
      id={AGENT}
      route={agentRoute(layout)}
      stepStops={STEP_STOPS}
      rest='stay'
      restStop={ABSENT}
      names={['a7f2']}
    />
  </>
);

export const EverythingIsPlaced = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

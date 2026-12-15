import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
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
  besideChip,
  recordBox,
} from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { blockBox } from '@/visual/pages/for-humans/parts';
import type { Box } from '@/visual/pages/for-humans/parts';

type Layout = {
  width: number;
  height: number;
  source: SourceLayout;
  chip: Point;
  project: Box;
  engine: EngineLayout;
  record: RecordLayout;
  history: HistoryLayout;
  beads: { earlier: number[]; install: number; work: number[]; upgrade: number };
  agent: { from: Point; atRecord: Point; exit: Point };
};

const LABEL =
  'A newer version. The project holds the Rusu engine at version 1, and its record, _rusu/rusu.toml, names version 1. Its history holds the install and the work after it. The source of Rusu gains version 2. Agent a7f2 runs rusu upgrade --check, which compares the version in the record with the newest version of the source. A newer version exists. a7f2 runs rusu upgrade. The project never edited its copy of the engine, so version 2 replaces it whole. The record takes version 2, and a7f2 commits the engine and the record together. That commit is the point of the last upgrade.';

const SUMMARY = 'the check compares the record with the newest version, and an untouched engine is replaced whole';

const STEPS: FigureStep[] = [
  { text: 'the project holds the engine at version 1, and its record says so' },
  { text: 'the source of Rusu gains version 2' },
  { agent: 'a7f2', text: 'runs rusu upgrade --check, which compares the record with the newest version' },
  { agent: 'a7f2', text: 'runs rusu upgrade, and the untouched engine is replaced by version 2 whole' },
  { agent: 'a7f2', text: 'the record takes version 2, and the two are committed together' },
];

const BASE_STEP = 1;
const RELEASE_STEP = 2;
const CHECK_STEP = 3;
const UPGRADE_STEP = 4;
const RECORD_STEP = 5;

const AGENT = 'agent';
const AT_CHECK = 0;
const AT_UPGRADE = 1;
const AT_RECORD = 2;
const STEP_STOPS = [ABSENT, ABSENT, AT_CHECK, AT_UPGRADE, AT_RECORD];

const CHECK = 'rusu upgrade --check';
const UPGRADE = 'rusu upgrade';
const REST_EVERY_MS = 6400;

const WIDE: Layout = {
  width: 940,
  height: 320,
  source: {
    place: { x: 20, y: 14, width: 260, height: 236 },
    outline: { x: 36, y: 62, width: 228, height: 172 },
    rows: {
      1: { x: 48, y: 184, width: 204 },
      2: { x: 48, y: 138, width: 204 },
      3: { x: 48, y: 92, width: 204 },
    },
  },
  chip: { x: 20, y: 268 },
  project: { x: 310, y: 14, width: 610, height: 156 },
  engine: {
    band: { x: 330, y: 64, width: 370, height: 58 },
    blocks: [
      { x: 340, y: 75, width: 110 },
      { x: 460, y: 75, width: 110 },
      { x: 580, y: 75, width: 110 },
    ],
    versionAt: { x: 614, y: 68 },
    editedAt: { x: 492, y: 126 },
  },
  record: { card: { x: 720, y: 71 }, versionAt: { x: 746, y: 138 } },
  history: { outline: { x: 310, y: 194, width: 610, height: 112 }, rail: { from: 330, to: 900, y: 232 } },
  beads: { earlier: [360], install: 420, work: [490, 550], upgrade: 660 },
  agent: { from: { x: -40, y: 288 }, atRecord: { x: 910, y: 93 }, exit: { x: 990, y: 300 } },
};

const TALL: Layout = {
  width: 360,
  height: 512,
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
  project: { x: 6, y: 202, width: 348, height: 190 },
  engine: {
    band: { x: 20, y: 252, width: 320, height: 58 },
    blocks: [
      { x: 30, y: 263, width: 96 },
      { x: 132, y: 263, width: 96 },
      { x: 234, y: 263, width: 96 },
    ],
    versionAt: { x: 262, y: 256 },
    editedAt: { x: 164, y: 314 },
  },
  record: { card: { x: 20, y: 326 }, versionAt: { x: 212, y: 353 } },
  history: { outline: { x: 6, y: 410, width: 348, height: 92 }, rail: { from: 20, to: 340, y: 442 } },
  beads: { earlier: [34], install: 80, work: [140, 190], upgrade: 270 },
  agent: { from: { x: -40, y: 166 }, atRecord: { x: 310, y: 350 }, exit: { x: 400, y: 480 } },
};

const agentRoute = (layout: Layout): Route => ({
  from: layout.agent.from,
  legs: [
    { to: besideChip(layout.chip, CHECK), tag: 'above' },
    { to: besideChip(layout.chip, UPGRADE), tag: 'right' },
    { to: layout.agent.atRecord, tag: 'above' },
  ],
  exit: layout.agent.exit,
});

const beadsOf = (layout: Layout): Bead[] => [
  ...layout.beads.earlier.map(x => ({ x, step: BASE_STEP })),
  { x: layout.beads.install, label: 'install', step: BASE_STEP },
  ...layout.beads.work.map(x => ({ x, step: BASE_STEP })),
  { x: layout.beads.upgrade, label: 'upgrade', step: RECORD_STEP, delay: 1900 },
];

const TheCheck = ({ layout }: { layout: Layout }) => (
  <>
    <ReadSweep {...recordBox(layout.record)} corner={13} delay={200} />
    <ReadSweep {...blockBox(layout.source.rows[2])} corner={BLOCK_CORNER} delay={900} />
  </>
);

const drawingOf = (layout: Layout) => (
  <>
    <Pool cx={layout.source.place.x + 120} cy={layout.source.place.y + 140} r={180} colour='blue' />
    <Pool cx={layout.project.x + layout.project.width / 2} cy={layout.project.y + 90} r={240} colour='cyan' />
    <Source
      layout={layout.source}
      versions={[
        { version: 1, step: BASE_STEP },
        { version: 2, step: RELEASE_STEP },
      ]}
    />
    <Command at={layout.chip} command={CHECK} step={CHECK_STEP} until={UPGRADE_STEP} />
    <Command at={layout.chip} command={UPGRADE} step={UPGRADE_STEP} />
    <Place {...layout.project} name='project' delay={100} steps={[BASE_STEP]} />
    <History layout={layout.history} step={BASE_STEP} beads={beadsOf(layout)} />
    <Engine
      layout={layout.engine}
      step={BASE_STEP}
      delay={200}
      version={{ before: 1, after: 2, changeAt: UPGRADE_STEP, delay: COPY_LANDS_MS }}
    />
    <Copy from={layout.source.rows[2]} band={layout.engine.band} version={2} step={UPGRADE_STEP} />
    <Record
      layout={layout.record}
      step={BASE_STEP}
      delay={300}
      version={{ before: 1, after: 2, changeAt: RECORD_STEP }}
    />
    <OnArrival actor={AGENT} stop={AT_CHECK}>
      <Flash {...commandChipBox(layout.chip, CHECK)} corner={20} />
      <TheCheck layout={layout} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_UPGRADE}>
      <Flash {...commandChipBox(layout.chip, UPGRADE)} corner={20} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_RECORD}>
      <Flash {...recordBox(layout.record)} corner={13} />
    </OnArrival>
    <RestCycle everyMs={REST_EVERY_MS} items={[<TheCheck key='check' layout={layout} />]} />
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

export const ANewerVersion = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

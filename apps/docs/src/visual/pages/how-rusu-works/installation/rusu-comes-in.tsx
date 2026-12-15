import { Travel } from '@/figure/acts/travel';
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
import { Block } from '@/visual/pages/how-rusu-works/block';
import { ExampleWork, type ExampleWorkLayout } from '@/visual/pages/how-rusu-works/example';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import {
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
} from './scene';

type Layout = {
  width: number;
  height: number;
  source: SourceLayout;
  chip: Point;
  project: Box;
  own: ExampleWorkLayout;
  engine: EngineLayout;
  record: RecordLayout;
  history: HistoryLayout;
  beads: { earlier: number[]; install: number };
  agent: { from: Point; atRecord: Point; atCommit: Point; exit: Point };
  refused: Point;
};

const LABEL =
  'Rusu comes in. A project holds its own work, the website with sign-in and account, and payments with refunds, and a history of commits. Outside it stands the source of Rusu, which holds each version of the engine. Agent a7f2 runs rusu init at the top of the project. The engine of the newest version, version 1, is copied into the project: the front door, the manuals and the hooks. The record, _rusu/rusu.toml, is written last, and names version 1. The work of the project stays as it is. a7f2 commits the install on the history. a7f2 runs rusu init again: the project has a record, so the command refuses.';

const SUMMARY = 'rusu init copies the newest engine into a project and records its version';

const STEPS: FigureStep[] = [
  { text: 'a project, with its own work and its history' },
  { text: 'the source of Rusu holds the engine, one version after another' },
  { agent: 'a7f2', text: 'runs rusu init at the top of the project' },
  { text: 'the newest version of the engine is copied in, and the work of the project stays as it is' },
  { agent: 'a7f2', text: 'the record, _rusu/rusu.toml, is written last, and names version 1' },
  { agent: 'a7f2', text: 'commits the install' },
  { agent: 'a7f2', text: 'runs rusu init again: the project has a record, so the command refuses' },
];

const PROJECT_STEP = 1;
const SOURCE_STEP = 2;
const INIT_STEP = 3;
const COPY_STEP = 4;
const RECORD_STEP = 5;
const COMMIT_STEP = 6;
const REFUSE_STEP = 7;

const AGENT = 'agent';
const AT_CHIP = 0;
const AT_RECORD = 1;
const AT_COMMIT = 2;
const AT_AGAIN = 3;
const STEP_STOPS = [ABSENT, ABSENT, AT_CHIP, AT_CHIP, AT_RECORD, AT_COMMIT, AT_AGAIN];

const REFUSED = 'the record is there, so it refuses';

const INIT = 'rusu init';
const REST_EVERY_MS = 6200;

const WIDE: Layout = {
  width: 940,
  height: 372,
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
  project: { x: 310, y: 14, width: 610, height: 236 },
  own: {
    groups: {
      website: { x: 330, y: 62, width: 300, height: 44 },
      payments: { x: 650, y: 62, width: 250, height: 44 },
    },
    chips: { signIn: { x: 432, y: 69 }, account: { x: 524, y: 69 }, refunds: { x: 782, y: 69 } },
  },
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
  history: { outline: { x: 310, y: 270, width: 610, height: 92 }, rail: { from: 330, to: 900, y: 304 } },
  beads: { earlier: [370, 430, 490], install: 600 },
  agent: {
    from: { x: -40, y: 288 },
    atRecord: { x: 910, y: 171 },
    atCommit: { x: 624, y: 282 },
    exit: { x: 990, y: 330 },
  },
  refused: { x: 150, y: 336 },
};

const TALL: Layout = {
  width: 360,
  height: 636,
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
  project: { x: 6, y: 202, width: 348, height: 290 },
  own: {
    groups: {
      website: { x: 20, y: 248, width: 320, height: 44 },
      payments: { x: 20, y: 300, width: 320, height: 44 },
    },
    chips: { signIn: { x: 150, y: 255 }, account: { x: 242, y: 255 }, refunds: { x: 150, y: 307 } },
  },
  engine: {
    band: { x: 20, y: 364, width: 320, height: 58 },
    blocks: [
      { x: 30, y: 375, width: 96 },
      { x: 132, y: 375, width: 96 },
      { x: 234, y: 375, width: 96 },
    ],
    versionAt: { x: 262, y: 368 },
    editedAt: { x: 164, y: 426 },
  },
  record: { card: { x: 20, y: 432 }, versionAt: { x: 212, y: 459 } },
  history: { outline: { x: 6, y: 534, width: 348, height: 92 }, rail: { from: 20, to: 340, y: 566 } },
  beads: { earlier: [40, 90, 140], install: 230 },
  agent: {
    from: { x: -40, y: 166 },
    atRecord: { x: 300, y: 456 },
    atCommit: { x: 252, y: 544 },
    exit: { x: 400, y: 614 },
  },
  refused: { x: 180, y: 515 },
};

const agentRoute = (layout: Layout): Route => ({
  from: layout.agent.from,
  legs: [
    { to: besideChip(layout.chip, INIT), tag: 'right' },
    { to: layout.agent.atRecord, tag: 'above' },
    { to: layout.agent.atCommit, tag: 'right' },
    { to: besideChip(layout.chip, INIT), tag: 'right' },
  ],
  exit: layout.agent.exit,
});

const beadsOf = (layout: Layout): Bead[] => [
  ...layout.beads.earlier.map(x => ({ x, step: PROJECT_STEP })),
  { x: layout.beads.install, label: 'install', step: COMMIT_STEP, delay: 500 },
];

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
    <ExampleWork layout={layout.own} groupSteps={[PROJECT_STEP]} leafSteps={[PROJECT_STEP]} delay={250} />
    <History layout={layout.history} step={PROJECT_STEP} beads={beadsOf(layout)} />
    <Copy from={layout.source.rows[1]} band={layout.engine.band} version={1} step={COPY_STEP} />
    <Engine layout={layout.engine} step={COPY_STEP} delay={COPY_LANDS_MS} version={{ before: 1 }} />
    <Record layout={layout.record} step={RECORD_STEP} delay={200} version={{ before: 1 }} isAdded />
    <OnArrival actor={AGENT} stop={AT_CHIP}>
      <Flash {...commandChipBox(layout.chip, INIT)} corner={20} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_RECORD}>
      <Flash {...recordBox(layout.record)} corner={13} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_AGAIN}>
      <Flash {...commandChipBox(layout.chip, INIT)} corner={20} />
      <ReadSweep {...recordBox(layout.record)} corner={13} delay={400} />
    </OnArrival>
    <StepNote at={layout.refused} lines={[REFUSED]} step={REFUSE_STEP} />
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

export const RusuComesIn = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

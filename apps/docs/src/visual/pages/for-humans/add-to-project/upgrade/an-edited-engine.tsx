import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { TagSide } from '@/figure/agent/name-tag';
import { ABSENT, type Route } from '@/figure/agent/route';
import { commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, Ping } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import {
  type Bead,
  Command,
  Engine,
  type EngineLayout,
  History,
  type HistoryLayout,
  Record,
  type RecordLayout,
  Source,
  type SourceLayout,
  StepNote,
  WORKSPACE_NAME,
  WORKSPACE_ROWS,
  type WorkspaceRow,
  besideChip,
} from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Added } from '@/visual/pages/for-humans/added';
import { type Box, type Row, blockBox } from '@/visual/pages/for-humans/parts';

type Layout = {
  width: number;
  height: number;
  source: SourceLayout;
  chip: Point;
  project: Box;
  engine: EngineLayout;
  record: RecordLayout;
  workspace: { folder: Box; rows: Record<WorkspaceRow, Row> };
  history: HistoryLayout;
  beads: { earlier: number[]; install: number; upgrade: number; work: number[]; edit: number; next: number };
  agent: { from: Point; atMerged: Point; mergedTag: TagSide; exit: Point };
  nextFrom: Point;
  note: Point;
};

const LABEL =
  'An edited engine. The project holds the Rusu engine at version 2, and its record names version 2. A commit of the project edits its copy of the manuals. The source of Rusu gains version 3. Agent a7f2 runs rusu upgrade. The copy is edited, and replacing it would lose the edit, so the command leaves it as it is and opens a workspace, _rusu/.upgrade/, with old/, new/, local/ and merged/. a7f2 builds the merged engine in merged/: version 3, with the edit kept. The session of a7f2 ends mid-merge, and the workspace stays. Agent e41b goes on from merged/ and runs rusu upgrade --finish. The merged engine replaces the copy, the edited manuals stay, the record takes version 3, the workspace is gone, and e41b commits the two together.';

const SUMMARY = 'an edited engine is merged with the new version in a workspace, and the edit survives the upgrade';

const STEPS: FigureStep[] = [
  { text: 'a commit of the project edits its copy of the manuals' },
  { text: 'the source of Rusu gains version 3' },
  { agent: 'a7f2', text: 'runs rusu upgrade, which leaves the edited copy as it is and opens a workspace' },
  { agent: 'a7f2', text: 'builds the merged engine in merged/: version 3, with the edit kept' },
  { agent: 'e41b', text: 'the session of a7f2 ends mid-merge, and e41b goes on from merged/' },
  { agent: 'e41b', text: 'runs rusu upgrade --finish, and commits the merged engine and the record together' },
];

const EDIT_STEP = 1;
const RELEASE_STEP = 2;
const OPEN_STEP = 3;
const HANDOVER_STEP = 5;
const FINISH_STEP = 6;

const AGENT = 'agent';
const AT_UPGRADE = 0;
const AT_MERGED = 1;
const STEP_STOPS = [ABSENT, ABSENT, AT_UPGRADE, AT_MERGED, ABSENT, ABSENT];

const NEXT_AGENT = 'next-agent';
const NEXT_AT_MERGED = 0;
const NEXT_AT_FINISH = 1;
const NEXT_STEP_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, NEXT_AT_MERGED, NEXT_AT_FINISH];
const NEXT_DELAY = 900;

const WHY_WORKSPACE = 'replacing it would lose the edit';
const MID_MERGE = 'the session ends mid-merge';

const UPGRADE = 'rusu upgrade';
const FINISH = 'rusu upgrade --finish';
const REST_EVERY_MS = 5600;
const GONE_MS = 700;
const FINISH_NOTE_MS = 900;

const FOLDER_NAME_INSET = 46;
const FOLDER_NAME_SIZE = 16;
const FOLDER_STRIKE_DROP = 19;
const REMOVED_OPACITY = 0.4;

const WIDE: Layout = {
  width: 940,
  height: 422,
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
  project: { x: 310, y: 14, width: 610, height: 258 },
  engine: {
    band: { x: 330, y: 64, width: 370, height: 58 },
    blocks: [
      { x: 340, y: 75, width: 110 },
      { x: 460, y: 75, width: 110 },
      { x: 580, y: 75, width: 110 },
    ],
    versionAt: { x: 614, y: 68 },
    editedAt: { x: 492, y: 127 },
  },
  record: { card: { x: 720, y: 71 }, versionAt: { x: 746, y: 138 } },
  workspace: {
    folder: { x: 330, y: 160, width: 570, height: 96 },
    rows: {
      old: { x: 346, y: 200, width: 124 },
      new: { x: 482, y: 200, width: 124 },
      local: { x: 618, y: 200, width: 124 },
      merged: { x: 754, y: 200, width: 130 },
    },
  },
  history: { outline: { x: 310, y: 296, width: 610, height: 112 }, rail: { from: 330, to: 900, y: 334 } },
  beads: { earlier: [350], install: 400, upgrade: 470, work: [530], edit: 590, next: 780 },
  agent: { from: { x: -40, y: 288 }, atMerged: { x: 900, y: 220 }, mergedTag: 'above', exit: { x: 990, y: 380 } },
  nextFrom: { x: 990, y: 220 },
  note: { x: 150, y: 336 },
};

const TALL: Layout = {
  width: 360,
  height: 686,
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
  project: { x: 6, y: 202, width: 348, height: 340 },
  engine: {
    band: { x: 20, y: 252, width: 320, height: 58 },
    blocks: [
      { x: 30, y: 263, width: 96 },
      { x: 132, y: 263, width: 96 },
      { x: 234, y: 263, width: 96 },
    ],
    versionAt: { x: 262, y: 256 },
    editedAt: { x: 164, y: 315 },
  },
  record: { card: { x: 20, y: 332 }, versionAt: { x: 212, y: 359 } },
  workspace: {
    folder: { x: 20, y: 392, width: 320, height: 138 },
    rows: {
      old: { x: 36, y: 430, width: 140 },
      new: { x: 184, y: 430, width: 140 },
      local: { x: 36, y: 476, width: 140 },
      merged: { x: 184, y: 476, width: 140 },
    },
  },
  history: { outline: { x: 6, y: 576, width: 348, height: 100 }, rail: { from: 20, to: 340, y: 610 } },
  beads: { earlier: [], install: 44, upgrade: 116, work: [164], edit: 212, next: 290 },
  agent: { from: { x: -40, y: 166 }, atMerged: { x: 300, y: 396 }, mergedTag: 'left', exit: { x: 400, y: 634 } },
  nextFrom: { x: 400, y: 396 },
  note: { x: 180, y: 563 },
};

const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });

const agentRoute = (layout: Layout): Route => ({
  from: layout.agent.from,
  legs: [
    { to: besideChip(layout.chip, UPGRADE), tag: 'right' },
    { to: layout.agent.atMerged, tag: layout.agent.mergedTag },
  ],
  exit: layout.agent.exit,
});

const nextAgentRoute = (layout: Layout): Route => ({
  from: layout.nextFrom,
  legs: [
    { to: layout.agent.atMerged, tag: layout.agent.mergedTag },
    { to: besideChip(layout.chip, FINISH), tag: 'above' },
  ],
  exit: layout.agent.exit,
});

const beadsOf = (layout: Layout): Bead[] => [
  ...layout.beads.earlier.map(x => ({ x, step: EDIT_STEP })),
  { x: layout.beads.install, label: 'install', step: EDIT_STEP },
  { x: layout.beads.upgrade, label: 'upgrade', step: EDIT_STEP },
  ...layout.beads.work.map(x => ({ x, step: EDIT_STEP })),
  { x: layout.beads.edit, label: 'edit', step: EDIT_STEP, delay: 1100 },
  { x: layout.beads.next, label: 'upgrade', step: FINISH_STEP, delay: 1600 },
];

const Workspace = ({ layout }: { layout: Layout }) => (
  <FolderCard {...layout.workspace.folder} name={WORKSPACE_NAME}>
    {WORKSPACE_ROWS.map(({ id, name, owner }, index) => (
      <FolderRow key={id} {...layout.workspace.rows[id]} name={name} owner={owner} delay={200 + index * 120} />
    ))}
  </FolderCard>
);

const KeptEdit = ({ layout }: { layout: Layout }) => {
  const manuals = blockBox(layout.engine.blocks[1]!);

  return (
    <Ping
      x={manuals.x + manuals.width / 2}
      y={manuals.y + manuals.height / 2}
      r={manuals.width / 2 + 8}
      colour='holds'
      delay={300}
    />
  );
};

const drawingOf = (layout: Layout) => {
  const folder = layout.workspace.folder;

  return (
    <>
      <Pool cx={layout.source.place.x + 120} cy={layout.source.place.y + 140} r={180} colour='blue' />
      <Pool cx={layout.project.x + layout.project.width / 2} cy={folder.y + folder.height / 2} r={260} colour='cyan' />
      <Source
        layout={layout.source}
        versions={[
          { version: 1, step: EDIT_STEP },
          { version: 2, step: EDIT_STEP },
          { version: 3, step: RELEASE_STEP },
        ]}
      />
      <Command at={layout.chip} command={UPGRADE} step={OPEN_STEP} until={FINISH_STEP} />
      <Command at={layout.chip} command={FINISH} step={FINISH_STEP} />
      <Place {...layout.project} name='project' delay={100} steps={[EDIT_STEP]} />
      <History layout={layout.history} step={EDIT_STEP} beads={beadsOf(layout)} />
      <Engine
        layout={layout.engine}
        step={EDIT_STEP}
        delay={200}
        version={{ before: 2, after: 3, changeAt: FINISH_STEP, delay: FINISH_NOTE_MS }}
        editedAt={EDIT_STEP}
      />
      <Record
        layout={layout.record}
        step={EDIT_STEP}
        delay={300}
        version={{ before: 2, after: 3, changeAt: FINISH_STEP, delay: FINISH_NOTE_MS }}
      />
      <Part steps={[OPEN_STEP]} until={FINISH_STEP}>
        <Added step={OPEN_STEP} box={folder} corner={24}>
          <Workspace layout={layout} />
        </Added>
      </Part>
      <Part steps={[FINISH_STEP]} until={FINISH_STEP + 1}>
        <g data-act='' style={{ animation: `figure-gone 700ms ease-in ${GONE_MS}ms both` }}>
          <Workspace layout={layout} />
        </g>
      </Part>
      <Part steps={[FINISH_STEP]}>
        <g opacity={REMOVED_OPACITY}>
          <g className={FADE} style={at(GONE_MS + 500)}>
            <Workspace layout={layout} />
            <line
              x1={folder.x + FOLDER_NAME_INSET - 3}
              x2={folder.x + FOLDER_NAME_INSET + monoWidth(WORKSPACE_NAME, FOLDER_NAME_SIZE) + 3}
              y1={folder.y + FOLDER_STRIKE_DROP}
              y2={folder.y + FOLDER_STRIKE_DROP}
              strokeWidth='1.8'
              className='stroke-ink'
            />
          </g>
        </g>
      </Part>
      <OnArrival actor={AGENT} stop={AT_UPGRADE}>
        <Flash {...commandChipBox(layout.chip, UPGRADE)} corner={20} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_MERGED}>
        <Flash {...rowBox(layout.workspace.rows.merged)} corner={12} />
      </OnArrival>
      <OnArrival actor={NEXT_AGENT} stop={NEXT_AT_MERGED}>
        <Flash {...rowBox(layout.workspace.rows.merged)} corner={12} />
      </OnArrival>
      <OnArrival actor={NEXT_AGENT} stop={NEXT_AT_FINISH}>
        <Flash {...commandChipBox(layout.chip, FINISH)} corner={20} />
      </OnArrival>
      <StepNote at={layout.note} lines={[WHY_WORKSPACE]} step={OPEN_STEP} />
      <StepNote at={layout.note} lines={[MID_MERGE]} step={HANDOVER_STEP} />
      <RestCycle everyMs={REST_EVERY_MS} items={[<KeptEdit key='kept' layout={layout} />]} />
      <Actor
        id={AGENT}
        route={agentRoute(layout)}
        stepStops={STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <Actor
        id={NEXT_AGENT}
        route={nextAgentRoute(layout)}
        stepStops={NEXT_STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['e41b']}
        delay={NEXT_DELAY}
      />
    </>
  );
};

export const AnEditedEngine = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { FADE, at } from '@/figure/motion';
import type { TagSide } from '@/figure/name-tag';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { RestCycle } from '@/figure/rest-loop';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { monoWidth } from '@/figure/text-width';
import { User } from '@/figure/user';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { type Box, type Row, blockBox } from '@/visual/pages/how-rusu-works/parts';

import {
  type Bead,
  ChangingNote,
  Command,
  Engine,
  type EngineLayout,
  History,
  type HistoryLayout,
  Record,
  type RecordLayout,
  Source,
  type SourceLayout,
  besideChip,
  chipBox,
} from './scene';

type Bend = { from: Point; to: Point; via?: Point };

type WorkspaceRow = 'old' | 'new' | 'local' | 'merged';

type Layout = {
  width: number;
  height: number;
  source: SourceLayout;
  chip: Point;
  project: Box;
  engine: EngineLayout;
  record: RecordLayout;
  workspace: {
    folder: Box;
    rows: Record<WorkspaceRow, Row>;
    noteInsets: Record<WorkspaceRow, number>;
    sourceDiff: Bend & { label: Point; anchor: 'start' | 'middle' | 'end' };
    projectDiff: Bend & { label: Point; anchor: 'start' | 'middle' | 'end' };
  };
  user: Point;
  question: { x: number; y: number; width: number };
  history: HistoryLayout;
  beads: { earlier: number[]; install: number; upgrade: number; work: number[]; edit: number; next: number };
  agent: { from: Point; atDiffs: Point; diffsTag: TagSide; atMerged: Point; atUser: Point; exit: Point };
};

const LABEL =
  'An edited engine. The project holds the Rusu engine at version 2, and its record names version 2. A commit of the project edits its copy of the manuals. The source of Rusu gains version 3. Agent a7f2 runs rusu upgrade. The copy is edited, so the command leaves it as it is and opens a workspace, _rusu/.upgrade/. The workspace holds old/, the engine at version 2, new/, the engine at version 3, local/, the edited copy, and merged/, which starts as a copy of new/. Both diffs start at version 2: the source diff runs to version 3 and the project diff runs to the edited copy. a7f2 reads both whole, and builds the merged engine in merged/: version 3, with the edit kept. An edit that cannot hold beside version 3 is a conflict, and a7f2 asks the user one question: resolve automatically, or review each conflict. The user answers, and a7f2 resolves every conflict that way. a7f2 runs rusu upgrade --finish. The merged engine replaces the copy, the record takes version 3, the workspace is gone, and a7f2 commits the two together.';

const SUMMARY =
  'an edited engine is merged with the new version in a workspace, and a conflict goes to the user as one question';

const STEPS: FigureStep[] = [
  { text: 'a commit of the project edits its copy of the manuals' },
  { text: 'the source of Rusu gains version 3' },
  { agent: 'a7f2', text: 'runs rusu upgrade, which leaves the edited copy as it is and opens a workspace' },
  { agent: 'a7f2', text: 'reads both diffs whole, each starting at version 2' },
  { agent: 'a7f2', text: 'builds the merged engine in merged/: version 3, with the edit kept' },
  { agent: 'a7f2', text: 'asks the user one question about every conflict' },
  { agent: 'a7f2', text: 'resolves the conflicts the way the user answered' },
  { agent: 'a7f2', text: 'runs rusu upgrade --finish, and commits the merged engine and the record together' },
];

const EDIT_STEP = 1;
const RELEASE_STEP = 2;
const OPEN_STEP = 3;
const DIFFS_STEP = 4;
const MERGE_STEP = 5;
const ASK_STEP = 6;
const ANSWER_STEP = 7;
const FINISH_STEP = 8;

const AGENT = 'agent';
const AT_UPGRADE = 0;
const AT_DIFFS = 1;
const AT_MERGED = 2;
const AT_USER = 3;
const AT_RESOLVED = 4;
const AT_FINISH = 5;
const STEP_STOPS = [ABSENT, ABSENT, AT_UPGRADE, AT_DIFFS, AT_MERGED, AT_USER, AT_RESOLVED, AT_FINISH];

const UPGRADE = 'rusu upgrade';
const FINISH = 'rusu upgrade --finish';
const REST_EVERY_MS = 5600;
const GONE_MS = 700;
const FINISH_NOTE_MS = 900;

const ROWS: { id: WorkspaceRow; name: string; owner: 'engine' | 'project' | 'agent'; note: string }[] = [
  { id: 'old', name: 'old/', owner: 'engine', note: 'version 2' },
  { id: 'new', name: 'new/', owner: 'engine', note: 'version 3' },
  { id: 'local', name: 'local/', owner: 'project', note: 'edited' },
  { id: 'merged', name: 'merged/', owner: 'agent', note: 'a copy of new/' },
];

const MERGED_AFTER = 'with the edit';

const WORKSPACE_NAME = '_rusu/.upgrade/';
const FOLDER_NAME_INSET = 46;
const FOLDER_NAME_SIZE = 16;
const FOLDER_STRIKE_DROP = 19;
const REMOVED_OPACITY = 0.4;

const QUESTION: SheetLine[] = [
  {
    text: 'resolve automatically',
    kind: 'rule',
    state: 'holds',
    change: { step: ANSWER_STEP, before: { text: 'resolve automatically', kind: 'rule' } },
  },
  { text: 'review each conflict', kind: 'rule' },
];

const WIDE: Layout = {
  width: 940,
  height: 536,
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
  project: { x: 310, y: 14, width: 610, height: 354 },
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
    folder: { x: 330, y: 160, width: 570, height: 192 },
    rows: {
      old: { x: 346, y: 200, width: 196 },
      new: { x: 640, y: 200, width: 244 },
      local: { x: 640, y: 246, width: 244 },
      merged: { x: 640, y: 296, width: 244 },
    },
    noteInsets: { old: 110, new: 110, local: 110, merged: 110 },
    sourceDiff: {
      from: { x: 542, y: 220 },
      to: { x: 640, y: 220 },
      label: { x: 591, y: 210 },
      anchor: 'middle',
    },
    projectDiff: {
      from: { x: 542, y: 220 },
      via: { x: 596, y: 266 },
      to: { x: 640, y: 266 },
      label: { x: 628, y: 292 },
      anchor: 'end',
    },
  },
  user: { x: 44, y: 348 },
  question: { x: 20, y: 382, width: 260 },
  history: { outline: { x: 310, y: 390, width: 610, height: 112 }, rail: { from: 330, to: 900, y: 428 } },
  beads: { earlier: [350], install: 400, upgrade: 470, work: [530], edit: 590, next: 780 },
  agent: {
    from: { x: -40, y: 288 },
    atDiffs: { x: 444, y: 262 },
    diffsTag: 'left',
    atMerged: { x: 900, y: 316 },
    atUser: { x: 210, y: 348 },
    exit: { x: 990, y: 500 },
  },
};

const TALL: Layout = {
  width: 360,
  height: 972,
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
  project: { x: 6, y: 202, width: 348, height: 440 },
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
    folder: { x: 20, y: 392, width: 320, height: 236 },
    rows: {
      old: { x: 36, y: 430, width: 288 },
      new: { x: 160, y: 480, width: 168 },
      local: { x: 160, y: 526, width: 168 },
      merged: { x: 36, y: 576, width: 250 },
    },
    noteInsets: { old: 190, new: 96, local: 96, merged: 106 },
    sourceDiff: {
      from: { x: 144, y: 470 },
      via: { x: 144, y: 500 },
      to: { x: 160, y: 500 },
      label: { x: 36, y: 505 },
      anchor: 'start',
    },
    projectDiff: {
      from: { x: 144, y: 470 },
      via: { x: 144, y: 546 },
      to: { x: 160, y: 546 },
      label: { x: 36, y: 551 },
      anchor: 'start',
    },
  },
  user: { x: 30, y: 790 },
  question: { x: 6, y: 822, width: 348 },
  history: { outline: { x: 6, y: 660, width: 348, height: 100 }, rail: { from: 20, to: 340, y: 694 } },
  beads: { earlier: [], install: 44, upgrade: 116, work: [164], edit: 212, next: 290 },
  agent: {
    from: { x: -40, y: 166 },
    atDiffs: { x: 140, y: 476 },
    diffsTag: 'right',
    atMerged: { x: 306, y: 596 },
    atUser: { x: 200, y: 790 },
    exit: { x: 400, y: 900 },
  },
};

const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });

const agentRoute = (layout: Layout): Route => ({
  from: layout.agent.from,
  legs: [
    { to: besideChip(layout.chip, UPGRADE), tag: 'right' },
    { to: layout.agent.atDiffs, tag: layout.agent.diffsTag },
    { to: layout.agent.atMerged, tag: 'above' },
    { to: layout.agent.atUser, tag: 'right' },
    { to: layout.agent.atMerged, tag: 'above' },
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

const noteAt = (layout: Layout, id: WorkspaceRow): Point => {
  const row = layout.workspace.rows[id];
  return { x: row.x + layout.workspace.noteInsets[id], y: row.y + 25 };
};

const Diff = ({
  bend,
  owner,
  label,
}: {
  bend: Layout['workspace']['sourceDiff'];
  owner: 'engine' | 'project';
  label: string;
}) => (
  <>
    <Flow from={bend.from} to={bend.to} via={bend.via} owner={owner} delay={200} />
    <FigureText x={bend.label.x} y={bend.label.y} kind='note' anchor={bend.anchor} delay={600}>
      {label}
    </FigureText>
  </>
);

const Workspace = ({ layout }: { layout: Layout }) => {
  const { workspace } = layout;

  return (
    <FolderCard {...workspace.folder} name={WORKSPACE_NAME}>
      {ROWS.map(({ id, name, owner }, index) => (
        <FolderRow key={id} {...workspace.rows[id]} name={name} owner={owner} delay={200 + index * 120} />
      ))}
      {ROWS.filter(({ id }) => id !== 'merged').map(({ id, note }) => (
        <ChangingNote key={id} at={noteAt(layout, id)} before={note} />
      ))}
      <ChangingNote
        at={noteAt(layout, 'merged')}
        before={ROWS[3]!.note}
        after={MERGED_AFTER}
        changeAt={MERGE_STEP}
        delay={500}
      />
      <Part steps={[DIFFS_STEP]}>
        <Diff bend={workspace.sourceDiff} owner='engine' label="source's diff" />
        <Diff bend={workspace.projectDiff} owner='project' label="project's diff" />
      </Part>
    </FolderCard>
  );
};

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
  const { workspace } = layout;
  const folder = workspace.folder;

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
      <User x={layout.user.x} y={layout.user.y} steps={[ASK_STEP]} />
      <Part steps={[ASK_STEP]}>
        <FigureText x={layout.user.x + 30} y={layout.user.y + 5} kind='name'>
          the user
        </FigureText>
      </Part>
      <Added step={ASK_STEP} box={{ ...layout.question, height: 140 }} corner={20}>
        <Sheet {...layout.question} owner='agent' caps='one question' lines={QUESTION} delay={300} steps={[ASK_STEP]} />
      </Added>
      <OnArrival actor={AGENT} stop={AT_UPGRADE}>
        <Flash {...chipBox(layout.chip, UPGRADE)} corner={20} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_DIFFS}>
        <ReadSweep {...rowBox(workspace.rows.new)} corner={12} delay={100} />
        <ReadSweep {...rowBox(workspace.rows.local)} corner={12} delay={700} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_MERGED}>
        <Flash {...rowBox(workspace.rows.merged)} corner={12} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_RESOLVED}>
        <Flash {...rowBox(workspace.rows.merged)} corner={12} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_FINISH}>
        <Flash {...chipBox(layout.chip, FINISH)} corner={20} />
      </OnArrival>
      <RestCycle everyMs={REST_EVERY_MS} items={[<KeptEdit key='kept' layout={layout} />]} />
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

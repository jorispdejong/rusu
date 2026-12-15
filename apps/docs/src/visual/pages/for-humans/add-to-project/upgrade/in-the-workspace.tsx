import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { TagSide } from '@/figure/agent/name-tag';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import {
  ChangingNote,
  StepNote,
  WORKSPACE_NAME,
  WORKSPACE_ROWS,
  type WorkspaceRow,
} from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Added } from '@/visual/pages/for-humans/added';
import type { Box, Row } from '@/visual/pages/for-humans/parts';

type Bend = { from: Point; to: Point; via?: Point; label: Point; anchor: 'start' | 'middle' | 'end' };

type Layout = {
  width: number;
  height: number;
  folder: Box;
  rows: Record<WorkspaceRow, Row>;
  noteInsets: Record<WorkspaceRow, number>;
  sourceDiff: Bend;
  projectDiff: Bend;
  user: Point;
  question: { x: number; y: number; width: number };
  note: Point;
  agent: { from: Point; atDiffs: Point; diffsTag: TagSide; atMerged: Point; atUser: Point; exit: Point };
};

const LABEL =
  'In the workspace. The workspace _rusu/.upgrade/ holds old/, the engine at version 2, new/, the engine at version 3, local/, the edited copy, and merged/, which starts as a copy of new/. Both diffs start at version 2: the source diff runs to version 3 and the project diff runs to the edited copy. Agent a7f2 reads both whole before the first edit, because one edit can bear on another file. It builds the merged engine in merged/: version 3, with the edit kept. An edit that holds beside version 3 is merged without asking. An edit that cannot hold beside version 3 is a conflict, and a7f2 asks the user one question: resolve automatically, or review each conflict. The user answers, and a7f2 resolves every conflict that way.';

const SUMMARY = 'both diffs start at the old version, and a conflict goes to the user as one question';

const STEPS: FigureStep[] = [
  { text: 'the workspace holds the old version, the new version, the edited copy and merged/' },
  { agent: 'a7f2', text: 'reads both diffs whole, each starting at version 2' },
  { agent: 'a7f2', text: 'builds the merged engine in merged/: version 3, with the edit kept' },
  { agent: 'a7f2', text: 'asks the user one question about every conflict' },
  { agent: 'a7f2', text: 'resolves the conflicts the way the user answered' },
];

const OPEN_STEP = 1;
const DIFFS_STEP = 2;
const MERGE_STEP = 3;
const ASK_STEP = 4;
const ANSWER_STEP = 5;

const AGENT = 'agent';
const AT_DIFFS = 0;
const AT_MERGED = 1;
const AT_USER = 2;
const AT_RESOLVED = 3;
const STEP_STOPS = [ABSENT, AT_DIFFS, AT_MERGED, AT_USER, AT_RESOLVED];

const REST_EVERY_MS = 5600;
const MERGED_AFTER = 'with the edit';
const READ_WHOLE = ['read whole, before the first edit', 'one edit can bear on another file'];
const MERGE_OR_ASK = ['an edit that holds is merged', 'a conflict goes to the user'];
const EDGE = 14;

const QUESTION: SheetLine[] = [
  {
    text: 'resolve automatically',
    kind: 'rule',
    state: 'holds',
    change: { step: ANSWER_STEP, before: { text: 'resolve automatically', kind: 'rule' } },
  },
  { text: 'review each conflict', kind: 'rule' },
];

const heightOf = (layout: Omit<Layout, 'height'>): number =>
  Math.max(layout.folder.y + layout.folder.height, layout.question.y + sheetHeight(layout.question, QUESTION)) + EDGE;

const wideLayout = (): Layout => {
  const layout: Omit<Layout, 'height'> = {
    width: 940,
    folder: { x: 330, y: 14, width: 570, height: 192 },
    rows: {
      old: { x: 346, y: 54, width: 196 },
      new: { x: 640, y: 54, width: 244 },
      local: { x: 640, y: 100, width: 244 },
      merged: { x: 640, y: 150, width: 244 },
    },
    noteInsets: { old: 110, new: 110, local: 110, merged: 110 },
    sourceDiff: { from: { x: 542, y: 74 }, to: { x: 640, y: 74 }, label: { x: 591, y: 64 }, anchor: 'middle' },
    projectDiff: {
      from: { x: 542, y: 74 },
      via: { x: 596, y: 120 },
      to: { x: 640, y: 120 },
      label: { x: 628, y: 146 },
      anchor: 'end',
    },
    user: { x: 44, y: 40 },
    question: { x: 20, y: 74, width: 260 },
    note: { x: 160, y: 100 },
    agent: {
      from: { x: -40, y: 120 },
      atDiffs: { x: 444, y: 116 },
      diffsTag: 'left',
      atMerged: { x: 900, y: 170 },
      atUser: { x: 210, y: 40 },
      exit: { x: 990, y: 200 },
    },
  };
  return { ...layout, height: heightOf(layout) };
};

const tallLayout = (): Layout => {
  const layout: Omit<Layout, 'height'> = {
    width: 360,
    folder: { x: 20, y: 6, width: 320, height: 236 },
    rows: {
      old: { x: 36, y: 44, width: 288 },
      new: { x: 160, y: 94, width: 168 },
      local: { x: 160, y: 140, width: 168 },
      merged: { x: 36, y: 190, width: 250 },
    },
    noteInsets: { old: 190, new: 96, local: 96, merged: 106 },
    sourceDiff: {
      from: { x: 144, y: 84 },
      via: { x: 144, y: 114 },
      to: { x: 160, y: 114 },
      label: { x: 36, y: 119 },
      anchor: 'start',
    },
    projectDiff: {
      from: { x: 144, y: 84 },
      via: { x: 144, y: 160 },
      to: { x: 160, y: 160 },
      label: { x: 36, y: 165 },
      anchor: 'start',
    },
    user: { x: 30, y: 276 },
    question: { x: 6, y: 308, width: 348 },
    note: { x: 180, y: 284 },
    agent: {
      from: { x: -40, y: 276 },
      atDiffs: { x: 140, y: 90 },
      diffsTag: 'right',
      atMerged: { x: 306, y: 210 },
      atUser: { x: 200, y: 276 },
      exit: { x: 400, y: 276 },
    },
  };
  return { ...layout, height: heightOf(layout) };
};

const WIDE = wideLayout();
const TALL = tallLayout();

const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });

const agentRoute = (layout: Layout): Route => ({
  from: layout.agent.from,
  legs: [
    { to: layout.agent.atDiffs, tag: layout.agent.diffsTag },
    { to: layout.agent.atMerged, tag: 'above' },
    { to: layout.agent.atUser, tag: 'right' },
    { to: layout.agent.atMerged, tag: 'above' },
  ],
  exit: layout.agent.exit,
});

const noteAt = (layout: Layout, id: WorkspaceRow): Point => {
  const row = layout.rows[id];
  return { x: row.x + layout.noteInsets[id], y: row.y + 25 };
};

const Diff = ({ bend, owner, label }: { bend: Bend; owner: 'engine' | 'project'; label: string }) => (
  <>
    <Flow from={bend.from} to={bend.to} via={bend.via} owner={owner} delay={200} />
    <FigureText x={bend.label.x} y={bend.label.y} kind='note' anchor={bend.anchor} delay={600}>
      {label}
    </FigureText>
  </>
);

const ReadBothDiffs = ({ layout }: { layout: Layout }) => (
  <>
    <ReadSweep {...rowBox(layout.rows.new)} corner={12} delay={100} />
    <ReadSweep {...rowBox(layout.rows.local)} corner={12} delay={700} />
  </>
);

const drawingOf = (layout: Layout) => (
  <>
    <Pool
      cx={layout.folder.x + layout.folder.width / 2}
      cy={layout.folder.y + layout.folder.height / 2}
      r={240}
      colour='cyan'
    />
    <FolderCard {...layout.folder} name={WORKSPACE_NAME} delay={100} steps={[OPEN_STEP]}>
      {WORKSPACE_ROWS.map(({ id, name, owner }, index) => (
        <FolderRow
          key={id}
          {...layout.rows[id]}
          name={name}
          owner={owner}
          delay={250 + index * 120}
          steps={[OPEN_STEP]}
        />
      ))}
      <Part steps={[OPEN_STEP]}>
        {WORKSPACE_ROWS.filter(({ id }) => id !== 'merged').map(({ id, note }) => (
          <ChangingNote key={id} at={noteAt(layout, id)} before={note} />
        ))}
        <ChangingNote
          at={noteAt(layout, 'merged')}
          before={WORKSPACE_ROWS[3]!.note}
          after={MERGED_AFTER}
          changeAt={MERGE_STEP}
          delay={500}
        />
      </Part>
      <Part steps={[DIFFS_STEP]}>
        <Diff bend={layout.sourceDiff} owner='engine' label="source's diff" />
        <Diff bend={layout.projectDiff} owner='project' label="project's diff" />
      </Part>
    </FolderCard>
    <StepNote at={layout.note} lines={READ_WHOLE} step={DIFFS_STEP} />
    <StepNote at={layout.note} lines={MERGE_OR_ASK} step={MERGE_STEP} />
    <User x={layout.user.x} y={layout.user.y} steps={[ASK_STEP]} />
    <Part steps={[ASK_STEP]}>
      <FigureText x={layout.user.x + 30} y={layout.user.y + 5} kind='name'>
        the user
      </FigureText>
    </Part>
    <Added step={ASK_STEP} box={{ ...layout.question, height: sheetHeight(layout.question, QUESTION) }} corner={20}>
      <Sheet {...layout.question} owner='agent' caps='one question' lines={QUESTION} delay={300} steps={[ASK_STEP]} />
    </Added>
    <OnArrival actor={AGENT} stop={AT_DIFFS}>
      <ReadBothDiffs layout={layout} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_MERGED}>
      <Flash {...rowBox(layout.rows.merged)} corner={12} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_RESOLVED}>
      <Flash {...rowBox(layout.rows.merged)} corner={12} />
    </OnArrival>
    <RestCycle everyMs={REST_EVERY_MS} items={[<ReadBothDiffs key='diffs' layout={layout} />]} />
    <Actor
      id={AGENT}
      route={agentRoute(layout)}
      stepStops={STEP_STOPS}
      rest='stay'
      restStop={AT_RESOLVED}
      names={['a7f2']}
    />
  </>
);

export const InTheWorkspace = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

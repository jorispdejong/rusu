import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_CORNER } from '@/figure/drawings/folder-row';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER, sheetHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { ChangingNote } from '@/visual/pages/for-humans/add-to-project/source-and-project/changing-note';
import { Note } from '@/visual/pages/for-humans/add-to-project/source-and-project/note';
import { versionName } from '@/visual/pages/for-humans/add-to-project/source-and-project/version';
import { WORKSPACE_NAME, WORKSPACE_ROWS } from '@/visual/pages/for-humans/add-to-project/source-and-project/workspace';
import { Added } from '@/visual/pages/for-humans/added';
import { rowBox } from '@/visual/pages/for-humans/parts';
import { PoppedNote } from '@/visual/pages/for-humans/popped-note';

import { type DiffBend, TALL, WIDE, type WorkspaceScene, agentRoute, noteAt } from './in-the-workspace-scene';
import { ASK_STEP, DIFFS_STEP, LABEL, MERGE_STEP, OPEN_STEP, QUESTION, STEPS, SUMMARY } from './in-the-workspace-story';

const AGENT = 'agent';
const AT_DIFFS = 0;
const AT_MERGED = 1;
const AT_USER = 2;
const AT_RESOLVED = 3;
const STEP_STOPS = [ABSENT, AT_DIFFS, AT_MERGED, AT_USER, AT_RESOLVED];

const REST_EVERY_MS = 5600;
const MERGED_BEFORE = 'a copy of new/';
const MERGED_AFTER = 'with the edit';
const READ_WHOLE = ['read whole, before the first edit', 'one edit can bear on another file'];
const MERGE_OR_ASK = ['an edit that holds is merged', 'a conflict goes to the user'];

interface DiffProps {
  bend: DiffBend;
  owner: 'engine' | 'project';
  label: string;
}

const Diff = ({ bend, owner, label }: DiffProps) => (
  <>
    <Flow from={bend.from} to={bend.to} via={bend.via} owner={owner} delay={200} />
    <FigureText x={bend.label.x} y={bend.label.y} kind='note' anchor={bend.anchor} delay={600}>
      {label}
    </FigureText>
  </>
);

interface ReadBothDiffsProps {
  layout: WorkspaceScene;
}

const ReadBothDiffs = ({ layout }: ReadBothDiffsProps) => (
  <>
    <ReadSweep {...rowBox(layout.rows.new)} corner={ROW_CORNER} delay={100} />
    <ReadSweep {...rowBox(layout.rows.local)} corner={ROW_CORNER} delay={700} />
  </>
);

const drawingOf = (layout: WorkspaceScene) => (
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
        <Note at={noteAt(layout, 'old')} text={versionName(2)} />
        <Note at={noteAt(layout, 'new')} text={versionName(3)} />
        <Note at={noteAt(layout, 'local')} text='edited' />
        <ChangingNote
          at={noteAt(layout, 'merged')}
          before={MERGED_BEFORE}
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
    <PoppedNote at={layout.note} lines={READ_WHOLE} step={DIFFS_STEP} until={DIFFS_STEP + 1} />
    <PoppedNote at={layout.note} lines={MERGE_OR_ASK} step={MERGE_STEP} until={MERGE_STEP + 1} />
    <User x={layout.user.x} y={layout.user.y} steps={[ASK_STEP]} />
    <Part steps={[ASK_STEP]}>
      <FigureText x={layout.user.x + 30} y={layout.user.y + 5} kind='name'>
        the user
      </FigureText>
    </Part>
    <Added
      step={ASK_STEP}
      box={{ ...layout.question, height: sheetHeight(layout.question, QUESTION) }}
      corner={SHEET_CORNER}
    >
      <Sheet {...layout.question} owner='agent' caps='one question' lines={QUESTION} delay={300} steps={[ASK_STEP]} />
    </Added>
    <OnArrival actor={AGENT} stop={AT_DIFFS}>
      <ReadBothDiffs layout={layout} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_MERGED}>
      <Flash {...rowBox(layout.rows.merged)} corner={ROW_CORNER} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_RESOLVED}>
      <Flash {...rowBox(layout.rows.merged)} corner={ROW_CORNER} />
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

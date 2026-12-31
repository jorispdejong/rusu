import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { COMMAND_CORNER, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, Ping } from '@/figure/drawings/effects';
import { FOLDER_CORNER, FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_CORNER } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import { FADE, at } from '@/figure/look/motion';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { Command } from '@/visual/pages/for-humans/add-to-project/source-and-project/command';
import { Engine, manualsBox } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine';
import { EngineRecord } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine-record';
import { History } from '@/visual/pages/for-humans/add-to-project/source-and-project/history';
import { Source } from '@/visual/pages/for-humans/add-to-project/source-and-project/source';
import { WORKSPACE_NAME, WORKSPACE_ROWS } from '@/visual/pages/for-humans/add-to-project/source-and-project/workspace';
import { Added } from '@/visual/pages/for-humans/added';
import { rowBox } from '@/visual/pages/for-humans/parts';
import { PoppedNote } from '@/visual/pages/for-humans/popped-note';

import { type EditedScene, TALL, WIDE, agentRoute, beadsOf, nextAgentRoute } from './an-edited-scene';
import {
  EDIT_STEP,
  FINISH,
  FINISH_STEP,
  HANDOVER_STEP,
  LABEL,
  OPEN_STEP,
  RELEASE_STEP,
  STEPS,
  SUMMARY,
  UPGRADE,
} from './an-edited-story';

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

const REST_EVERY_MS = 5600;
const GONE_MS = 700;
const FINISH_NOTE_MS = 900;

const FOLDER_NAME_INSET = 46;
const FOLDER_NAME_SIZE = 16;
const FOLDER_STRIKE_DROP = 19;
const REMOVED_OPACITY = 0.4;

interface SceneProps {
  layout: EditedScene;
}

const Workspace = ({ layout }: SceneProps) => (
  <FolderCard {...layout.workspace.folder} name={WORKSPACE_NAME}>
    {WORKSPACE_ROWS.map(({ id, name, owner }, index) => (
      <FolderRow key={id} {...layout.workspace.rows[id]} name={name} owner={owner} delay={200 + index * 120} />
    ))}
  </FolderCard>
);

const KeptEdit = ({ layout }: SceneProps) => {
  const manuals = manualsBox(layout.engine);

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

const drawingOf = (layout: EditedScene) => {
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
        version={{ before: 2, after: 3, changeAt: FINISH_STEP, delay: FINISH_NOTE_MS }}
        editedAt={EDIT_STEP}
      />
      <EngineRecord
        layout={layout.record}
        step={EDIT_STEP}
        version={{ before: 2, after: 3, changeAt: FINISH_STEP, delay: FINISH_NOTE_MS }}
      />
      <Part steps={[OPEN_STEP]} until={FINISH_STEP}>
        <Added step={OPEN_STEP} box={folder} corner={FOLDER_CORNER}>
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
        <Flash {...commandChipBox(layout.chip, UPGRADE)} corner={COMMAND_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_MERGED}>
        <Flash {...rowBox(layout.workspace.rows.merged)} corner={ROW_CORNER} />
      </OnArrival>
      <OnArrival actor={NEXT_AGENT} stop={NEXT_AT_MERGED}>
        <Flash {...rowBox(layout.workspace.rows.merged)} corner={ROW_CORNER} />
      </OnArrival>
      <OnArrival actor={NEXT_AGENT} stop={NEXT_AT_FINISH}>
        <Flash {...commandChipBox(layout.chip, FINISH)} corner={COMMAND_CORNER} />
      </OnArrival>
      <PoppedNote at={layout.note} lines={[WHY_WORKSPACE]} step={OPEN_STEP} until={OPEN_STEP + 1} />
      <PoppedNote at={layout.note} lines={[MID_MERGE]} step={HANDOVER_STEP} until={HANDOVER_STEP + 1} />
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

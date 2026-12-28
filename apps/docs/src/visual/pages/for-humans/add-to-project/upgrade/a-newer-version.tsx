import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { COMMAND_CORNER, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { CARD_CORNER } from '@/figure/drawings/file-card';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { RestCycle } from '@/figure/player/rest-loop';
import { Command, besideChip } from '@/visual/pages/for-humans/add-to-project/source-and-project/command';
import { Engine } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine';
import { COPY_LANDS_MS, EngineCopy } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine-copy';
import { EngineRecord, recordBox } from '@/visual/pages/for-humans/add-to-project/source-and-project/engine-record';
import { type Bead, History } from '@/visual/pages/for-humans/add-to-project/source-and-project/history';
import { Source } from '@/visual/pages/for-humans/add-to-project/source-and-project/source';
import { BLOCK_CORNER } from '@/visual/pages/for-humans/block';
import { blockBox } from '@/visual/pages/for-humans/parts';

import { type NewerScene, TALL, WIDE } from './a-newer-scene';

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

const agentRoute = (layout: NewerScene): Route => ({
  from: layout.agent.from,
  legs: [
    { to: besideChip(layout.chip, CHECK), tag: 'above' },
    { to: besideChip(layout.chip, UPGRADE), tag: 'right' },
    { to: layout.agent.atRecord, tag: 'above' },
  ],
  exit: layout.agent.exit,
});

const beadsOf = (layout: NewerScene): Bead[] => [
  ...layout.beads.earlier.map(x => ({ x, step: BASE_STEP })),
  { x: layout.beads.install, label: 'install', step: BASE_STEP },
  ...layout.beads.work.map(x => ({ x, step: BASE_STEP })),
  { x: layout.beads.upgrade, label: 'upgrade', step: RECORD_STEP, delay: 1900 },
];

interface TheCheckProps {
  layout: NewerScene;
}

const TheCheck = ({ layout }: TheCheckProps) => (
  <>
    <ReadSweep {...recordBox(layout.record)} corner={CARD_CORNER} delay={200} />
    <ReadSweep {...blockBox(layout.source.rows[2])} corner={BLOCK_CORNER} delay={900} />
  </>
);

const drawingOf = (layout: NewerScene) => (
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
      version={{ before: 1, after: 2, changeAt: UPGRADE_STEP, delay: COPY_LANDS_MS }}
    />
    <EngineCopy from={layout.source.rows[2]} band={layout.engine.band} version={2} step={UPGRADE_STEP} />
    <EngineRecord layout={layout.record} step={BASE_STEP} version={{ before: 1, after: 2, changeAt: RECORD_STEP }} />
    <OnArrival actor={AGENT} stop={AT_CHECK}>
      <Flash {...commandChipBox(layout.chip, CHECK)} corner={COMMAND_CORNER} />
      <TheCheck layout={layout} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_UPGRADE}>
      <Flash {...commandChipBox(layout.chip, UPGRADE)} corner={COMMAND_CORNER} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_RECORD}>
      <Flash {...recordBox(layout.record)} corner={CARD_CORNER} />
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

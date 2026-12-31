import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { COMMAND_CORNER, CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { CARD_CORNER, FileCard, cardBox, fileWidth } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { OnStep } from '@/figure/player/step-gate';
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { AGENT_NAMES } from '@/visual/pages/for-humans/example';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox } from '@/visual/pages/for-humans/parts';

import { type Scene, TALL, WIDE } from './the-command-does-the-work-scene';

const LABEL =
  'A manual says when, a command does the work. A project holds the code file refunds.ts and _rusu/, with the manual closing out and the plan folders, which hold the plan refunds.md. The rusu program stands outside the project. Agent a7f2 has changed refunds.ts and its plan. Before its first commit it opens closing out. The manual names the command rusu coverage add, and says when to run it. Agent a7f2 runs the command. The command writes coverage.json beside the plan, and a note under the file reads: never edited by hand. Again and again the command writes the file the same way. After the commit, a git hook runs rusu drift check, and no agent decides to.';

const SUMMARY = 'a manual says when a command runs, and the command does the mechanical work';

const STEPS: FigureStep[] = [
  { text: 'a project, with refunds.ts, the manual closing out and the plan refunds.md' },
  { agent: 'a7f2', text: 'changed refunds.ts, and opens closing out before its first commit' },
  { text: 'the manual names rusu coverage add, and says when to run it' },
  { agent: 'a7f2', text: 'runs rusu coverage add' },
  { text: 'the command writes coverage.json, the same way every time, and nobody edits it by hand' },
  { text: 'after the commit, a hook runs rusu drift check, and no agent decides to' },
];

const PROJECT_STEP = 1;
const NAMED_STEP = 3;
const WRITE_STEP = 5;
const HOOK_STEP = 6;

const WORKER = 'worker';
const AT_MANUAL = 0;
const AT_CHIP = 1;
const WORKER_STOPS = [ABSENT, AT_MANUAL, AT_MANUAL, AT_CHIP, AT_CHIP, AT_CHIP];

const CODE = 'refunds.ts';
const PLAN = 'refunds.md';
const WRITTEN = 'coverage.json';
const COVER = 'rusu coverage add';
const DRIFT = 'rusu drift check';

const WRITE_DELAY = 300;
const BY_HAND_DELAY = WRITE_DELAY + TRAVEL_MS + 500;
const REWRITE_EVERY_MS = 5200;
const REWRITE_DELAY = 400;

const BY_HAND = 'never edited by hand';

const workerRoute = (scene: Scene): Route => ({
  from: scene.worker.from,
  legs: [scene.worker.manual, scene.worker.chip],
  exit: scene.worker.exit,
});

const writtenBox = (scene: Scene): Box => ({
  ...cardBox(scene.plans.written, WRITTEN),
  width: fileWidth(WRITTEN, 'holds'),
});

const drawingOf = (scene: Scene) => {
  const { plans, hooks, program } = scene;

  return (
    <>
      <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.6} colour='blue' />
      <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <FileCard {...scene.code} name={CODE} owner='project' delay={300} steps={[PROJECT_STEP]} />
      <FolderCard {...scene.folder} name='_rusu/' delay={200} steps={[PROJECT_STEP]}>
        <Block
          {...scene.manual}
          name='closing out'
          nameKind='thing'
          owner='engine'
          delay={400}
          steps={[PROJECT_STEP]}
        />
        <OwnerOutline {...plans.outline} owner='project' label='plan folders' delay={500} steps={[PROJECT_STEP]} />
        <FolderRow {...plans.plan} name={PLAN} owner='project' delay={600} steps={[PROJECT_STEP]} />
      </FolderCard>
      <OwnerOutline {...hooks.outline} owner='engine' label='git hook' delay={500} steps={[PROJECT_STEP]} />
      <Block
        {...hooks.after}
        name='after a commit'
        nameKind='thing'
        owner='engine'
        delay={650}
        steps={[PROJECT_STEP]}
      />
      <Place {...program.place} name='the rusu program' isOutside steps={[PROJECT_STEP]} />
      <Flow {...scene.namesCommand} owner='engine' delay={200} steps={[NAMED_STEP]} />
      <CommandChip {...program.cover} command={COVER} delay={700} steps={[NAMED_STEP]} />
      <Part steps={[WRITE_STEP]}>
        <Travel from={program.cover} to={plans.written} delay={WRITE_DELAY}>
          <FileCard {...plans.written} name={WRITTEN} owner='project' state='holds' />
        </Travel>
        <FigureText {...plans.byHand} kind='note' anchor='middle' delay={BY_HAND_DELAY}>
          {BY_HAND}
        </FigureText>
        <RestCycle
          everyMs={REWRITE_EVERY_MS}
          items={[
            <Travel key={WRITTEN} from={program.cover} to={plans.written} delay={REWRITE_DELAY}>
              <FileCard {...plans.written} name={WRITTEN} owner='project' state='holds' />
            </Travel>,
          ]}
        />
      </Part>
      <Flow {...scene.runsCommand} owner='engine' delay={200} steps={[HOOK_STEP]} />
      <CommandChip {...program.drift} command={DRIFT} delay={700} steps={[HOOK_STEP]} />
      <OnStep at={[HOOK_STEP]}>
        <Flash {...blockBox(hooks.after)} corner={BLOCK_CORNER} />
      </OnStep>
      <OnArrival actor={WORKER} stop={AT_MANUAL}>
        <ReadSweep {...blockBox(scene.manual)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={WORKER} stop={AT_CHIP}>
        <Flash {...commandChipBox(program.cover, COVER)} corner={COMMAND_CORNER} />
      </OnArrival>
      <OnStep at={[WRITE_STEP]}>
        <Flash {...writtenBox(scene)} corner={CARD_CORNER} />
      </OnStep>
      <Actor id={WORKER} route={workerRoute(scene)} stepStops={WORKER_STOPS} names={AGENT_NAMES} />
    </>
  );
};

export const TheCommandDoesTheWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

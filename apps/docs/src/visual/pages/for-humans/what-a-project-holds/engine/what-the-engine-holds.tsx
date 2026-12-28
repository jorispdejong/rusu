import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { COMMAND_CORNER, CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { cardBox } from '@/figure/drawings/file-card';
import { CARD_CORNER, FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Added } from '@/visual/pages/for-humans/added';
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { AGENT_NAMES } from '@/visual/pages/for-humans/example';
import { OUTLINE_CORNER, OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox } from '@/visual/pages/for-humans/parts';

import { type Scene, TALL, WIDE } from './what-the-engine-holds-scene';

const LABEL =
  'What the engine holds. A project holds the folder _rusu/. The Rusu engine has four parts. The front door, AGENTS.md, stands at the root of the project. The manuals stand inside _rusu/, and say how to work: recursive planning, self-maintenance, communication with the user, writing an instruction, writing PROJECT.md, a new convention, upgrading and setting up a user. The rusu commands stand outside the project, and do the mechanical work a manual names. The git hook runs after every commit, without an agent deciding to. Agent a7f2 arrives and enters by the front door. It opens the manual its work needs, and runs the command that manual names.';

const SUMMARY = 'the engine is the front door, the manuals, the rusu commands and the git hook';

const STEPS: FigureStep[] = [
  { text: 'a project, with _rusu/ inside it and the front door, AGENTS.md, beside it' },
  { text: 'the manuals stand inside _rusu/, and say how to work' },
  { text: 'the rusu commands stand outside the project, and do the mechanical work a manual names' },
  { text: 'the git hook runs after every commit, without an agent deciding to' },
  { agent: 'a7f2', text: 'arrives, and enters by the front door' },
  { agent: 'a7f2', text: 'opens the manual its work needs' },
  { agent: 'a7f2', text: 'runs the command that the manual names' },
];

const PROJECT_STEP = 1;
const MANUALS_STEP = 2;
const COMMANDS_STEP = 3;
const HOOK_STEP = 4;

const READER = 'reader';
const AT_DOOR = 0;
const AT_MANUAL = 1;
const AT_COMMAND = 2;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, AT_DOOR, AT_MANUAL, AT_COMMAND];

const DOOR_NAME = 'AGENTS.md';
const MANUALS = [
  'recursive planning',
  'self-maintenance',
  'communication',
  'writing an instruction',
  'writing PROJECT.md',
  'a new convention',
  'upgrading',
  'setting up a user',
];
const HOOK = 'after a commit';
const COMMANDS = ['rusu coverage', 'rusu drift', 'rusu upgrade'];

const readerRoute = (scene: Scene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.door, scene.reader.manual, scene.reader.command],
  exit: scene.reader.exit,
});

const drawingOf = (scene: Scene) => {
  const { door, hook, manuals, commands } = scene;

  return (
    <>
      <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.6} colour='blue' />
      <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <Added step={PROJECT_STEP} box={door.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...door.outline} owner='engine' label='front door' delay={300} steps={[PROJECT_STEP]} />
        <FileCard {...door.card} name={DOOR_NAME} owner='engine' delay={450} steps={[PROJECT_STEP]} />
      </Added>
      <FolderCard {...scene.folder} name='_rusu/' delay={200} steps={[PROJECT_STEP]}>
        <Added step={MANUALS_STEP} box={manuals.outline} corner={OUTLINE_CORNER}>
          <OwnerOutline {...manuals.outline} owner='engine' label='manuals' steps={[MANUALS_STEP]} />
          {MANUALS.map((name, index) => (
            <Block
              key={name}
              {...manuals.rows[index]!}
              name={name}
              nameKind='thing'
              owner='engine'
              delay={150 + index * 100}
              steps={[MANUALS_STEP]}
            />
          ))}
        </Added>
      </FolderCard>
      <Place {...commands.place} name='the rusu commands' isOutside steps={[COMMANDS_STEP]} />
      {COMMANDS.map((command, index) => (
        <CommandChip
          key={command}
          {...commands.chips[index]!}
          command={command}
          delay={200 + index * 150}
          steps={[COMMANDS_STEP]}
        />
      ))}
      <Flow {...manuals.toCommands} owner='engine' delay={500} steps={[COMMANDS_STEP]} />
      <Added step={HOOK_STEP} box={hook.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...hook.outline} owner='engine' label='git hook' steps={[HOOK_STEP]} />
        <Block {...hook.row} name={HOOK} nameKind='thing' owner='engine' delay={150} steps={[HOOK_STEP]} />
      </Added>
      <OnArrival actor={READER} stop={AT_DOOR}>
        <ReadSweep {...cardBox(door.card, DOOR_NAME)} corner={CARD_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_MANUAL}>
        <ReadSweep {...blockBox(manuals.rows[0]!)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_COMMAND}>
        <Flash {...commandChipBox(commands.chips[0]!, COMMANDS[0]!)} corner={COMMAND_CORNER} />
      </OnArrival>
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={AGENT_NAMES} />
    </>
  );
};

export const WhatTheEngineHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

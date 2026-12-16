import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, blockBox, cardBox } from '@/visual/pages/for-humans/parts';

type Scene = {
  width: number;
  height: number;
  project: Box;
  door: { outline: Box; card: Point };
  hook: { outline: Box; row: Row };
  folder: Box;
  manuals: { outline: Box; rows: Row[]; toCommands: Bend };
  commands: { place: Box; chips: Point[] };
  reader: { from: Point; door: Leg; manual: Leg; command: Leg; exit: Point };
};

const LABEL =
  'What the engine holds. A project holds the folder _rusu/. The Rusu engine has four parts. The front door, AGENTS.md, stands at the root of the project. The manuals stand inside _rusu/, and say how to work: recursive planning, self-maintenance, writing an instruction, writing PROJECT.md, a new convention, upgrading and setting up a user. The rusu commands stand outside the project, and do the mechanical work a manual names. The git hook runs after every commit, without an agent deciding to. Agent a7f2 arrives and enters by the front door. It opens the manual its work needs, and runs the command that manual names.';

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
const READER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];
const AT_DOOR = 0;
const AT_MANUAL = 1;
const AT_COMMAND = 2;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, AT_DOOR, AT_MANUAL, AT_COMMAND];

const DOOR_NAME = 'AGENTS.md';
const MANUALS = [
  'recursive planning',
  'self-maintenance',
  'writing an instruction',
  'writing PROJECT.md',
  'a new convention',
  'upgrading',
  'setting up a user',
];
const HOOK = 'after a commit';
const COMMANDS = ['rusu coverage', 'rusu drift', 'rusu upgrade'];

const OUTLINE_CORNER = 14;
const CARD_CORNER = 13;
const BLOCK_CORNER = 10;
const CHIP_CORNER = 20;

const WIDE: Scene = {
  width: 940,
  height: 444,
  project: { x: 20, y: 14, width: 640, height: 416 },
  door: { outline: { x: 40, y: 70, width: 148, height: 68 }, card: { x: 52, y: 82 } },
  hook: { outline: { x: 40, y: 324, width: 170, height: 60 }, row: { x: 48, y: 336, width: 154 } },
  folder: { x: 230, y: 70, width: 410, height: 314 },
  manuals: {
    outline: { x: 250, y: 170, width: 370, height: 194 },
    rows: [
      { x: 262, y: 184, width: 168 },
      { x: 440, y: 184, width: 168 },
      { x: 262, y: 228, width: 168 },
      { x: 440, y: 228, width: 168 },
      { x: 262, y: 272, width: 168 },
      { x: 440, y: 272, width: 168 },
      { x: 262, y: 316, width: 168 },
    ],
    toCommands: { from: { x: 620, y: 268 }, to: { x: 690, y: 222 }, via: { x: 656, y: 262 } },
  },
  commands: {
    place: { x: 690, y: 70, width: 230, height: 314 },
    chips: [
      { x: 706, y: 128 },
      { x: 706, y: 178 },
      { x: 706, y: 228 },
    ],
  },
  reader: {
    from: { x: -40, y: 159 },
    door: { to: { x: 100, y: 159 }, tag: 'right' },
    manual: { to: { x: 330, y: 132 }, tag: 'right' },
    command: { to: { x: 805, y: 300 }, tag: 'right' },
    exit: { x: 990, y: 404 },
  },
};

const TALL: Scene = {
  width: 360,
  height: 812,
  project: { x: 6, y: 6, width: 348, height: 592 },
  door: { outline: { x: 20, y: 60, width: 148, height: 68 }, card: { x: 32, y: 72 } },
  hook: { outline: { x: 196, y: 60, width: 150, height: 68 }, row: { x: 204, y: 76, width: 134 } },
  folder: { x: 14, y: 192, width: 332, height: 392 },
  manuals: {
    outline: { x: 26, y: 254, width: 308, height: 316 },
    rows: [
      { x: 34, y: 268, width: 292 },
      { x: 34, y: 310, width: 292 },
      { x: 34, y: 352, width: 292 },
      { x: 34, y: 394, width: 292 },
      { x: 34, y: 436, width: 292 },
      { x: 34, y: 478, width: 292 },
      { x: 34, y: 520, width: 292 },
    ],
    toCommands: { from: { x: 180, y: 570 }, to: { x: 180, y: 610 }, via: { x: 180, y: 590 } },
  },
  commands: {
    place: { x: 6, y: 610, width: 348, height: 192 },
    chips: [
      { x: 24, y: 656 },
      { x: 24, y: 702 },
      { x: 24, y: 748 },
    ],
  },
  reader: {
    from: { x: -40, y: 146 },
    door: { to: { x: 60, y: 146 }, tag: 'right' },
    manual: { to: { x: 180, y: 236 }, tag: 'right' },
    command: { to: { x: 270, y: 676 }, tag: 'right' },
    exit: { x: 400, y: 794 },
  },
};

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
        <Flash {...commandChipBox(commands.chips[0]!, COMMANDS[0]!)} corner={CHIP_CORNER} />
      </OnArrival>
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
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

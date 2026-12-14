import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip, chipWidth } from '@/figure/command-chip';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox, cardBox } from '@/visual/pages/how-rusu-works/parts';

type Bend = { from: Point; to: Point; via: Point };

type Scene = {
  width: number;
  height: number;
  project: Box;
  door: { outline: Box; card: Point };
  hooks: { outline: Box; rows: Row[]; toDoor: Bend };
  folder: Box;
  manuals: { outline: Box; rows: Row[]; toCommands: Bend };
  commands: { place: Box; chips: Point[] };
  reader: { from: Point; door: Leg; manual: Leg; command: Leg; exit: Point };
};

const LABEL =
  'What the engine holds. A project holds the folder _rusu/. The Rusu engine has four parts. The front door, AGENTS.md, stands at the root of the project. The manuals stand inside _rusu/, and say how to work: recursive planning, self-maintenance, writing an instruction, writing PROJECT.md, a new convention and upgrading. The rusu commands stand outside the project, and do the mechanical work a manual names. The hooks stand at the root of the project and run at a set moment, at the start of a session and at every request. Agent a7f2 arrives. The hook at the start of the session makes sure it enters by the front door. It opens the manual its work needs, and runs the command that manual names.';

const SUMMARY = 'the engine is the front door, the manuals, the rusu commands and the hooks';

const STEPS: FigureStep[] = [
  { text: 'a project, with _rusu/ inside it and the front door, AGENTS.md, beside it' },
  { text: 'the manuals stand inside _rusu/, and say how to work' },
  { text: 'the rusu commands stand outside the project, and do the mechanical work a manual names' },
  { text: 'the hooks run at a set moment, so that every agent enters by the front door' },
  { agent: 'a7f2', text: 'arrives, and the hook at the start of its session leads it to the front door' },
  { agent: 'a7f2', text: 'opens the manual its work needs' },
  { agent: 'a7f2', text: 'runs the command that the manual names' },
];

const PROJECT_STEP = 1;
const MANUALS_STEP = 2;
const COMMANDS_STEP = 3;
const HOOKS_STEP = 4;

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
];
const HOOKS = ['session start', 'every request'];
const COMMANDS = ['rusu coverage', 'rusu drift', 'rusu upgrade'];
const CHIP_HEIGHT = 40;

const OUTLINE_CORNER = 14;
const CARD_CORNER = 13;
const BLOCK_CORNER = 10;

const WIDE: Scene = {
  width: 940,
  height: 400,
  project: { x: 20, y: 14, width: 640, height: 372 },
  door: { outline: { x: 40, y: 120, width: 148, height: 68 }, card: { x: 52, y: 132 } },
  hooks: {
    outline: { x: 40, y: 262, width: 170, height: 100 },
    rows: [
      { x: 48, y: 274, width: 154 },
      { x: 48, y: 318, width: 154 },
    ],
    toDoor: { from: { x: 150, y: 262 }, to: { x: 150, y: 188 }, via: { x: 150, y: 225 } },
  },
  folder: { x: 230, y: 70, width: 410, height: 270 },
  manuals: {
    outline: { x: 250, y: 170, width: 370, height: 150 },
    rows: [
      { x: 262, y: 184, width: 168 },
      { x: 440, y: 184, width: 168 },
      { x: 262, y: 228, width: 168 },
      { x: 440, y: 228, width: 168 },
      { x: 262, y: 272, width: 168 },
      { x: 440, y: 272, width: 168 },
    ],
    toCommands: { from: { x: 620, y: 246 }, to: { x: 690, y: 200 }, via: { x: 656, y: 240 } },
  },
  commands: {
    place: { x: 690, y: 70, width: 230, height: 270 },
    chips: [
      { x: 706, y: 128 },
      { x: 706, y: 178 },
      { x: 706, y: 228 },
    ],
  },
  reader: {
    from: { x: -40, y: 224 },
    door: { to: { x: 100, y: 224 }, tag: 'right' },
    manual: { to: { x: 330, y: 132 }, tag: 'right' },
    command: { to: { x: 805, y: 300 }, tag: 'right' },
    exit: { x: 990, y: 360 },
  },
};

const TALL: Scene = {
  width: 360,
  height: 824,
  project: { x: 6, y: 6, width: 348, height: 576 },
  door: { outline: { x: 20, y: 72, width: 148, height: 68 }, card: { x: 32, y: 84 } },
  hooks: {
    outline: { x: 182, y: 72, width: 164, height: 100 },
    rows: [
      { x: 190, y: 84, width: 148 },
      { x: 190, y: 128, width: 148 },
    ],
    toDoor: { from: { x: 182, y: 116 }, to: { x: 168, y: 116 }, via: { x: 175, y: 116 } },
  },
  folder: { x: 14, y: 190, width: 332, height: 378 },
  manuals: {
    outline: { x: 26, y: 270, width: 308, height: 284 },
    rows: [
      { x: 34, y: 284, width: 292 },
      { x: 34, y: 328, width: 292 },
      { x: 34, y: 372, width: 292 },
      { x: 34, y: 416, width: 292 },
      { x: 34, y: 460, width: 292 },
      { x: 34, y: 504, width: 292 },
    ],
    toCommands: { from: { x: 180, y: 554 }, to: { x: 180, y: 604 }, via: { x: 180, y: 580 } },
  },
  commands: {
    place: { x: 6, y: 604, width: 348, height: 210 },
    chips: [
      { x: 24, y: 656 },
      { x: 24, y: 706 },
      { x: 24, y: 756 },
    ],
  },
  reader: {
    from: { x: -40, y: 166 },
    door: { to: { x: 60, y: 166 }, tag: 'right' },
    manual: { to: { x: 180, y: 240 }, tag: 'right' },
    command: { to: { x: 270, y: 676 }, tag: 'right' },
    exit: { x: 400, y: 790 },
  },
};

const chipBox = (at: Point, command: string): Box => ({ ...at, width: chipWidth(command), height: CHIP_HEIGHT });

const readerRoute = (scene: Scene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.door, scene.reader.manual, scene.reader.command],
  exit: scene.reader.exit,
});

const drawingOf = (scene: Scene) => {
  const { door, hooks, manuals, commands } = scene;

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
      <Added step={HOOKS_STEP} box={hooks.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...hooks.outline} owner='engine' label='hooks' steps={[HOOKS_STEP]} />
        {HOOKS.map((name, index) => (
          <Block
            key={name}
            {...hooks.rows[index]!}
            name={name}
            nameKind='thing'
            owner='engine'
            delay={150 + index * 150}
            steps={[HOOKS_STEP]}
          />
        ))}
      </Added>
      <Flow {...hooks.toDoor} owner='engine' delay={500} steps={[HOOKS_STEP]} />
      <OnArrival actor={READER} stop={AT_DOOR}>
        <Flash {...blockBox(hooks.rows[0]!)} corner={BLOCK_CORNER} />
        <ReadSweep {...cardBox(door.card, DOOR_NAME)} corner={CARD_CORNER} delay={400} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_MANUAL}>
        <ReadSweep {...blockBox(manuals.rows[0]!)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_COMMAND}>
        <Flash {...chipBox(commands.chips[0]!, COMMANDS[0]!)} corner={CHIP_HEIGHT / 2} />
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

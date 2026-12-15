import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep } from '@/figure/player/step-gate';
import { Block } from '@/visual/pages/how-rusu-works/block';
import type { Box, Row } from '@/visual/pages/how-rusu-works/parts';

type Bend = { from: Point; to: Point; via: Point };

type ProjectScene = { place: Box; manuals: Row; calls: Bend };

type Visitor = { from: Point; chip: Leg; exit: Point };

type Scene = {
  width: number;
  height: number;
  first: ProjectScene;
  second: ProjectScene;
  program: Box;
  version: Point;
  groups: { caption: Point; chip: Point }[];
  firstAgent: Visitor;
  secondAgent: Visitor;
};

type Group = { name: string; command: string };

const LABEL =
  'One program outside every project. The rusu program is installed once on a machine, outside every project. Its commands work on the project, on the plans, on the git hooks, on the library, and on the program itself: rusu upgrade, rusu coverage add, rusu hooks install, rusu library list and rusu self update. A project holds the manuals of the engine, and the manuals name the commands. Another project calls the same program, and holds no copy of it. Agent a7f2 runs rusu coverage add in the first project. Agent 3c9e runs rusu hooks install in the other project, at the same time. Then rusu self update replaces the program with its newest release, and every project uses the new version at once.';

const SUMMARY = 'every project on a machine calls the one rusu program';

const STEPS: FigureStep[] = [
  { text: 'the rusu program is installed once, outside every project' },
  { text: 'its commands work on the project, the plans, the git hooks, the library and itself' },
  { text: 'a project holds the manuals, and they name the commands' },
  { text: 'another project calls the same program, and holds no copy of it' },
  { agent: 'a7f2', text: 'runs rusu coverage add in the first project' },
  { agent: '3c9e', text: 'runs rusu hooks install in the other, at the same time' },
  { text: 'rusu self update brings the newest release, for every project at once' },
];

const PROGRAM_STEP = 1;
const GROUPS_STEP = 2;
const FIRST_STEP = 3;
const SECOND_STEP = 4;
const FIRST_RUN_STEP = 5;
const SECOND_RUN_STEP = 6;
const UPDATE_STEP = 7;

const GROUPS: Group[] = [
  { name: 'the project', command: 'rusu upgrade' },
  { name: 'the plans', command: 'rusu coverage add' },
  { name: 'the git hooks', command: 'rusu hooks install' },
  { name: 'the library', command: 'rusu library list' },
  { name: 'itself', command: 'rusu self update' },
];

const PLANS_GROUP = 1;
const HOOKS_GROUP = 2;
const SELF_GROUP = 4;

const FIRST_AGENT = 'first';
const SECOND_AGENT = 'second';
const FIRST_NAMES = ['a7f2', 'e41b'];
const SECOND_NAMES = ['3c9e', '9b05'];
const AT_CHIP = 0;
const stopsFrom = (arrives: number): number[] => STEPS.map((_, index) => (index + 1 >= arrives ? AT_CHIP : ABSENT));
const FIRST_STOPS = stopsFrom(FIRST_RUN_STEP);
const SECOND_STOPS = stopsFrom(SECOND_RUN_STEP);

const OLD_VERSION = 'version 1';
const NEW_VERSION = 'version 2';
const CHIP_CORNER = 20;

const WIDE: Scene = {
  width: 940,
  height: 400,
  first: {
    place: { x: 20, y: 14, width: 300, height: 166 },
    manuals: { x: 44, y: 76, width: 252 },
    calls: { from: { x: 296, y: 94 }, to: { x: 380, y: 120 }, via: { x: 344, y: 100 } },
  },
  second: {
    place: { x: 20, y: 214, width: 300, height: 166 },
    manuals: { x: 44, y: 276, width: 252 },
    calls: { from: { x: 296, y: 294 }, to: { x: 380, y: 270 }, via: { x: 344, y: 290 } },
  },
  program: { x: 380, y: 14, width: 540, height: 366 },
  version: { x: 816, y: 48 },
  groups: [
    { caption: { x: 404, y: 96 }, chip: { x: 604, y: 72 } },
    { caption: { x: 404, y: 156 }, chip: { x: 604, y: 132 } },
    { caption: { x: 404, y: 216 }, chip: { x: 604, y: 192 } },
    { caption: { x: 404, y: 276 }, chip: { x: 604, y: 252 } },
    { caption: { x: 404, y: 336 }, chip: { x: 604, y: 312 } },
  ],
  firstAgent: { from: { x: -40, y: 140 }, chip: { to: { x: 842, y: 152 }, tag: 'right' }, exit: { x: 990, y: 110 } },
  secondAgent: { from: { x: -40, y: 340 }, chip: { to: { x: 852, y: 212 }, tag: 'right' }, exit: { x: 990, y: 260 } },
};

const TALL: Scene = {
  width: 360,
  height: 668,
  first: {
    place: { x: 6, y: 6, width: 170, height: 128 },
    manuals: { x: 20, y: 74, width: 142 },
    calls: { from: { x: 91, y: 110 }, to: { x: 120, y: 180 }, via: { x: 96, y: 150 } },
  },
  second: {
    place: { x: 184, y: 6, width: 170, height: 128 },
    manuals: { x: 198, y: 74, width: 142 },
    calls: { from: { x: 269, y: 110 }, to: { x: 240, y: 180 }, via: { x: 264, y: 150 } },
  },
  program: { x: 6, y: 180, width: 348, height: 478 },
  version: { x: 262, y: 214 },
  groups: [
    { caption: { x: 26, y: 256 }, chip: { x: 24, y: 266 } },
    { caption: { x: 26, y: 334 }, chip: { x: 24, y: 344 } },
    { caption: { x: 26, y: 412 }, chip: { x: 24, y: 422 } },
    { caption: { x: 26, y: 490 }, chip: { x: 24, y: 500 } },
    { caption: { x: 26, y: 568 }, chip: { x: 24, y: 578 } },
  ],
  firstAgent: { from: { x: 91, y: -30 }, chip: { to: { x: 264, y: 364 }, tag: 'right' }, exit: { x: 400, y: 330 } },
  secondAgent: { from: { x: 269, y: -30 }, chip: { to: { x: 272, y: 442 }, tag: 'right' }, exit: { x: 400, y: 470 } },
};

const routeOf = (visitor: Visitor): Route => ({ from: visitor.from, legs: [visitor.chip], exit: visitor.exit });

const chipOf = (scene: Scene, group: number): Box => commandChipBox(scene.groups[group]!.chip, GROUPS[group]!.command);

interface ProjectProps {
  project: ProjectScene;
  name: string;
  step: number;
}

const Project = ({ project, name, step }: ProjectProps) => (
  <>
    <Place {...project.place} name={name} steps={[step]} />
    <Block {...project.manuals} name='manuals' nameKind='thing' owner='engine' delay={300} steps={[step]} />
    <Flow {...project.calls} owner='engine' delay={600} steps={[step]} />
  </>
);

const drawingOf = (scene: Scene) => (
  <>
    <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.6} colour='blue' />
    <Place {...scene.program} name='the rusu program' isOutside steps={[PROGRAM_STEP]} />
    <Part steps={[PROGRAM_STEP]} until={UPDATE_STEP}>
      <FigureText {...scene.version} kind='note' delay={300}>
        {OLD_VERSION}
      </FigureText>
    </Part>
    <Part steps={[UPDATE_STEP]}>
      <Rewrite {...scene.version} before={OLD_VERSION} after={NEW_VERSION} look='text' delay={600} />
    </Part>
    {GROUPS.map((group, index) => (
      <g key={group.name}>
        <Part steps={[GROUPS_STEP]}>
          <FigureText {...scene.groups[index]!.caption} kind='caps' delay={index * 200}>
            {group.name}
          </FigureText>
        </Part>
        <CommandChip
          {...scene.groups[index]!.chip}
          command={group.command}
          delay={index * 200 + 100}
          steps={[GROUPS_STEP]}
        />
      </g>
    ))}
    <Project project={scene.first} name='a project' step={FIRST_STEP} />
    <Project project={scene.second} name='another project' step={SECOND_STEP} />
    <OnStep at={[UPDATE_STEP]}>
      <Flash {...chipOf(scene, SELF_GROUP)} corner={CHIP_CORNER} />
    </OnStep>
    <OnArrival actor={FIRST_AGENT} stop={AT_CHIP}>
      <Flash {...chipOf(scene, PLANS_GROUP)} corner={CHIP_CORNER} />
    </OnArrival>
    <OnArrival actor={SECOND_AGENT} stop={AT_CHIP}>
      <Flash {...chipOf(scene, HOOKS_GROUP)} corner={CHIP_CORNER} />
    </OnArrival>
    <Actor id={FIRST_AGENT} route={routeOf(scene.firstAgent)} stepStops={FIRST_STOPS} names={FIRST_NAMES} />
    <Actor id={SECOND_AGENT} route={routeOf(scene.secondAgent)} stepStops={SECOND_STOPS} names={SECOND_NAMES} />
  </>
);

export const OneProgram = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { COMMAND_CORNER, CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep } from '@/figure/player/step-gate';
import { Block } from '@/visual/pages/for-humans/block';

import { type ProjectScene, type Scene, TALL, type Visitor, WIDE } from './one-program-scene';

type Group = { name: string; command: string };

const LABEL =
  'One program outside every project. The rusu program is installed once on a machine, outside every project. Its commands work on the project, on the plans, on the questions, on the git hook, on the library, and on the program itself: rusu upgrade, rusu coverage add, rusu questions raise, rusu hooks install, rusu library list and rusu self update. A project holds the manuals of the engine, and the manuals name the commands. Another project calls the same program, and holds no copy of it. Agent a7f2 runs rusu coverage add in the first project. Agent 3c9e runs rusu hooks install in the other project, at the same time. Then rusu self update replaces the program with its newest release, and every project uses the new version at once.';

const SUMMARY = 'every project on a machine calls the one rusu program';

const STEPS: FigureStep[] = [
  { text: 'the rusu program is installed once, outside every project' },
  { text: 'its commands work on the project, the plans, the questions, the git hook, the library and itself' },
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
  { name: 'the questions', command: 'rusu questions raise' },
  { name: 'the git hook', command: 'rusu hooks install' },
  { name: 'the library', command: 'rusu library list' },
  { name: 'itself', command: 'rusu self update' },
];

const PLANS_GROUP = 1;
const HOOKS_GROUP = 3;
const SELF_GROUP = 5;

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
      <Flash {...chipOf(scene, SELF_GROUP)} corner={COMMAND_CORNER} />
    </OnStep>
    <OnArrival actor={FIRST_AGENT} stop={AT_CHIP}>
      <Flash {...chipOf(scene, PLANS_GROUP)} corner={COMMAND_CORNER} />
    </OnArrival>
    <OnArrival actor={SECOND_AGENT} stop={AT_CHIP}>
      <Flash {...chipOf(scene, HOOKS_GROUP)} corner={COMMAND_CORNER} />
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

import { Mark } from '@/figure/acts/flip';
import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, Ping, ReadSweep, WriteMark } from '@/figure/drawings/effects';
import { FileCard } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { type Moment, Timeline } from '@/figure/drawings/timeline';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox, cardBox, markOf } from '@/visual/pages/how-rusu-works/parts';

import { type Line, type Scene, TALL, WIDE } from './commit-scene';

const LABEL =
  'The hooks of a commit. A project holds the code files refunds.ts and rules.ts, and _rusu/ with project.toml, which holds the project’s own rules, and the plan folders. The rusu program stands outside the project and carries two git hooks. The command rusu hooks install writes them into the clone, one before a commit and one after it. A git hook is not committed, so each clone installs it. Agent a7f2 commits refunds.ts. Before the commit lands, the first hook runs rusu hooks format, which runs the rules of project.toml over the file, such as a formatter. It stops the commit if another agent changes the staging while it runs. The commit lands, and a7f2 goes on to rules.ts. After the commit, the second hook runs rusu drift check in the background, and the plans are checked against the code that changed. It never holds the commit up. No agent decides to run either hook.';

const SUMMARY = 'a git hook runs before and after every commit, whoever makes it';

const STEPS: FigureStep[] = [
  { text: 'a project, and the rusu program outside it, which carries two git hooks' },
  { text: 'rusu hooks install writes them into the clone, where git runs them' },
  { agent: 'a7f2', text: 'commits refunds.ts, and the first hook runs the project’s rules over it' },
  { agent: 'a7f2', text: 'goes on, while the second hook runs rusu drift check after the commit' },
];

const PROJECT_STEP = 1;
const INSTALL_STEP = 2;
const COMMIT_STEP = 3;
const AFTER_STEP = 4;

const COMMITTER = 'committer';
const COMMITTER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];
const AT_COMMIT = 0;
const ONWARD = 1;
const COMMITTER_STOPS = [ABSENT, ABSENT, AT_COMMIT, ONWARD];

const HOOK_NAMES = ['before a commit', 'after a commit'];
const MOMENT_LABELS = ['pre-commit', 'commit', 'post-commit'];
const PRE_MOMENT = 0;
const LAND_MOMENT = 1;
const POST_MOMENT = 2;
const REFUNDS = 'refunds.ts';
const RULES = 'rules.ts';
const INSTALL = 'rusu hooks install';
const FORMAT = 'rusu hooks format';
const DRIFT = 'rusu drift check';

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;
const ROW_CORNER = 12;
const CHIP_CORNER = 20;
const MOMENT_RING = 12;

const momentsOf = (offsets: number[]): Moment[] =>
  offsets.map((offset, index) => ({ offset, label: MOMENT_LABELS[index]! }));

const momentPoint = (scene: Scene, moment: number): Point => ({
  x: scene.commit.x + scene.commit.moments[moment]!,
  y: scene.commit.y,
});

const committerRoute = (scene: Scene): Route => ({
  from: scene.committer.from,
  legs: [scene.committer.commit, scene.committer.onward],
  exit: scene.committer.exit,
});

const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });

interface BeforeCommitProps {
  scene: Scene;
}

const BeforeCommit = ({ scene }: BeforeCommitProps) => {
  const refunds = cardBox(scene.code.refunds, REFUNDS);

  return (
    <>
      <Ping {...momentPoint(scene, PRE_MOMENT)} r={MOMENT_RING} />
      <Flash {...blockBox(scene.hooks.before)} corner={BLOCK_CORNER} />
      <Flash {...commandChipBox(scene.program.format, FORMAT)} corner={CHIP_CORNER} />
      <ReadSweep {...rowBox(scene.projectRules)} corner={ROW_CORNER} delay={300} />
      <WriteMark {...refunds} check={markOf(refunds)} />
    </>
  );
};

interface AfterCommitProps {
  scene: Scene;
}

const AfterCommit = ({ scene }: AfterCommitProps) => (
  <>
    <Ping {...momentPoint(scene, LAND_MOMENT)} r={MOMENT_RING} />
    <Ping {...momentPoint(scene, POST_MOMENT)} r={MOMENT_RING} delay={400} />
    <Flash {...blockBox(scene.hooks.after)} corner={BLOCK_CORNER} />
    <Flash {...commandChipBox(scene.program.drift, DRIFT)} corner={CHIP_CORNER} />
    <ReadSweep {...rowBox(scene.plans)} corner={ROW_CORNER} delay={300} />
  </>
);

interface NotesProps {
  lines: Line[];
  anchor: 'start' | 'middle';
  delay: number;
  step: number;
}

const Notes = ({ lines, anchor, delay, step }: NotesProps) => (
  <Part steps={[step]}>
    {lines.map(line => (
      <FigureText key={line.text} {...line.at} kind='note' anchor={anchor} delay={delay}>
        {line.text}
      </FigureText>
    ))}
  </Part>
);

const drawingOf = (scene: Scene) => {
  const { hooks, program, commit } = scene;
  const installed = [hooks.before, hooks.after];

  return (
    <>
      <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.6} colour='blue' />
      <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <FileCard {...scene.code.refunds} name={REFUNDS} owner='project' delay={300} steps={[PROJECT_STEP]} />
      <FileCard {...scene.code.rules} name={RULES} owner='project' delay={400} steps={[PROJECT_STEP]} />
      <FolderCard {...scene.folder} name='_rusu/' delay={200} steps={[PROJECT_STEP]}>
        <FolderRow
          {...scene.projectRules}
          name='project.toml'
          note='the project’s rules'
          owner='project'
          delay={450}
          steps={[PROJECT_STEP]}
        />
        <FolderRow
          {...scene.plans}
          name='plan folders'
          nameKind='thing'
          owner='project'
          delay={550}
          steps={[PROJECT_STEP]}
        />
      </FolderCard>
      <Place {...program.place} name='the rusu program' isOutside steps={[PROJECT_STEP]} />
      {program.carried.map((row, index) => (
        <Part key={HOOK_NAMES[index]} steps={[PROJECT_STEP]} until={INSTALL_STEP}>
          <Block {...row} name={HOOK_NAMES[index]!} nameKind='thing' owner='engine' delay={500 + index * 150} />
        </Part>
      ))}
      <CommandChip {...program.install} command={INSTALL} steps={[INSTALL_STEP]} />
      <Added step={INSTALL_STEP} box={hooks.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...hooks.outline} owner='engine' label='git hooks' delay={900} steps={[INSTALL_STEP]} />
      </Added>
      {installed.map((row, index) => (
        <Part key={HOOK_NAMES[index]} steps={[INSTALL_STEP]}>
          <Travel from={program.carried[index]!} to={row} delay={500 + index * 200}>
            <Block {...row} name={HOOK_NAMES[index]!} nameKind='thing' owner='engine' />
          </Travel>
        </Part>
      ))}
      <Part steps={[INSTALL_STEP]}>
        <FigureText {...commit.caption} kind='caps' anchor='middle' delay={1200}>
          a commit
        </FigureText>
      </Part>
      <Timeline {...commit} moments={momentsOf(commit.moments)} delay={1200} steps={[INSTALL_STEP]} />
      {commit.toHooks.map((bend, index) => (
        <Flow key={index} {...bend} owner='outside' delay={1500 + index * 150} steps={[INSTALL_STEP]} />
      ))}
      <Notes lines={program.installNote} anchor='start' delay={600} step={INSTALL_STEP} />
      <CommandChip {...program.format} command={FORMAT} delay={200} steps={[COMMIT_STEP]} />
      <Notes lines={hooks.beforeNote} anchor='middle' delay={700} step={COMMIT_STEP} />
      <CommandChip {...program.drift} command={DRIFT} delay={200} steps={[AFTER_STEP]} />
      <Notes lines={hooks.afterNote} anchor='middle' delay={700} step={AFTER_STEP} />
      <StepGate from={COMMIT_STEP}>
        <OnArrival
          actor={COMMITTER}
          stop={AT_COMMIT}
          still={<Mark {...markOf(cardBox(scene.code.refunds, REFUNDS))} kind='holds' />}
        >
          <BeforeCommit scene={scene} />
        </OnArrival>
      </StepGate>
      <OnArrival actor={COMMITTER} stop={ONWARD}>
        <AfterCommit scene={scene} />
      </OnArrival>
      <Actor id={COMMITTER} route={committerRoute(scene)} stepStops={COMMITTER_STOPS} names={COMMITTER_NAMES} />
    </>
  );
};

export const CommitHooks = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

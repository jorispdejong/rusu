import { Mark } from '@/figure/acts/flip';
import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, Ping, ReadSweep } from '@/figure/drawings/effects';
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
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, blockBox, cardBox, markOf } from '@/visual/pages/for-humans/parts';

import { type Line, type Scene, TALL, WIDE } from './commit-scene';

const LABEL =
  'After every commit. A project holds the code files refunds.ts and rules.ts, and _rusu/ with the plan folders. The rusu program stands outside the project and carries one git hook, which runs after a commit. The command rusu init writes it into the clone, when it places Rusu there or sets up a user. A git hook is not committed, so each clone installs it. Agent a7f2 commits refunds.ts. The commit lands, and a7f2 goes on to rules.ts. Meanwhile the hook runs rusu drift check in the background, and the plans are checked against the code that changed. It never holds the commit up. No agent decides to run it.';

const SUMMARY = 'the git hook runs after every commit, whoever makes it';

const STEPS: FigureStep[] = [
  { text: 'a project, and the rusu program outside it, which carries the git hook' },
  { text: 'rusu init writes it into the clone, where git runs it' },
  { agent: 'a7f2', text: 'commits refunds.ts' },
  { agent: 'a7f2', text: 'goes on, while the hook runs rusu drift check after the commit' },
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

const HOOK_NAME = 'after a commit';
const MOMENT_LABELS = ['commit', 'post-commit'];
const LAND_MOMENT = 0;
const POST_MOMENT = 1;
const REFUNDS = 'refunds.ts';
const RULES = 'rules.ts';
const INSTALL = 'rusu init';
const DRIFT = 'rusu drift check';

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;
const ROW_CORNER = 12;
const CARD_CORNER = 13;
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

interface AfterCommitProps {
  scene: Scene;
}

const AfterCommit = ({ scene }: AfterCommitProps) => (
  <>
    <Ping {...momentPoint(scene, POST_MOMENT)} r={MOMENT_RING} />
    <Flash {...blockBox(scene.hook.row)} corner={BLOCK_CORNER} />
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
  const { hook, program, commit } = scene;

  return (
    <>
      <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.6} colour='blue' />
      <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <FileCard {...scene.code.refunds} name={REFUNDS} owner='project' delay={300} steps={[PROJECT_STEP]} />
      <FileCard {...scene.code.rules} name={RULES} owner='project' delay={400} steps={[PROJECT_STEP]} />
      <FolderCard {...scene.folder} name='_rusu/' delay={200} steps={[PROJECT_STEP]}>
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
      <Part steps={[PROJECT_STEP]} until={INSTALL_STEP}>
        <Block {...program.carried} name={HOOK_NAME} nameKind='thing' owner='engine' delay={500} />
      </Part>
      <CommandChip {...program.install} command={INSTALL} steps={[INSTALL_STEP]} />
      <Added step={INSTALL_STEP} box={hook.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...hook.outline} owner='engine' label='git hook' delay={900} steps={[INSTALL_STEP]} />
      </Added>
      <Part steps={[INSTALL_STEP]}>
        <Travel from={program.carried} to={hook.row} delay={500}>
          <Block {...hook.row} name={HOOK_NAME} nameKind='thing' owner='engine' />
        </Travel>
      </Part>
      <Part steps={[INSTALL_STEP]}>
        <FigureText {...commit.caption} kind='caps' anchor='middle' delay={1200}>
          a commit
        </FigureText>
      </Part>
      <Timeline {...commit} moments={momentsOf(commit.moments)} delay={1200} steps={[INSTALL_STEP]} />
      <Flow {...commit.toHook} owner='outside' delay={1500} steps={[INSTALL_STEP]} />
      <Notes lines={program.installNote} anchor='start' delay={600} step={INSTALL_STEP} />
      <CommandChip {...program.drift} command={DRIFT} delay={200} steps={[AFTER_STEP]} />
      <Notes lines={hook.note} anchor='middle' delay={700} step={AFTER_STEP} />
      <StepGate from={COMMIT_STEP}>
        <OnArrival
          actor={COMMITTER}
          stop={AT_COMMIT}
          still={<Mark {...markOf(cardBox(scene.code.refunds, REFUNDS))} kind='holds' />}
        >
          <Ping {...momentPoint(scene, LAND_MOMENT)} r={MOMENT_RING} />
          <Flash {...cardBox(scene.code.refunds, REFUNDS)} corner={CARD_CORNER} />
        </OnArrival>
      </StepGate>
      <OnArrival actor={COMMITTER} stop={ONWARD}>
        <AfterCommit scene={scene} />
      </OnArrival>
      <Actor id={COMMITTER} route={committerRoute(scene)} stepStops={COMMITTER_STOPS} names={COMMITTER_NAMES} />
    </>
  );
};

export const CommitHook = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

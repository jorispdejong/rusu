import { Travel } from '@/figure/acts/travel';
import { TypedLine } from '@/figure/acts/typed-line';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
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
import { OnStep } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox, cardBox } from '@/visual/pages/how-rusu-works/parts';

import { type Scene, TALL, WIDE } from './session-scene';

const LABEL =
  'The hooks of a session. A project holds the front door, AGENTS.md, and _rusu/ with PROJECT.md inside it. The engine places two hooks at the root of the project, each tied to a moment of a session: one at the start of a session, and one at every request. Each agent tool looks for its hooks in a file of its own, so the two hooks are stated once per tool, in .claude/settings.json and in .codex/hooks.json. Codex loads AGENTS.md, and Claude Code loads CLAUDE.md. A session starts, and the first hook runs cp AGENTS.md CLAUDE.md, so the front door is loaded whichever tool the agent runs in. Agent a7f2 arrives and reads the front door. A request comes in, and the second hook tells the agent to read PROJECT.md before it writes code. Agent a7f2 reads PROJECT.md. No agent decides to run either hook.';

const SUMMARY = 'a hook runs at a set moment of a session, without an agent deciding to';

const STEPS: FigureStep[] = [
  { text: 'a project, with the front door AGENTS.md and _rusu/ holding PROJECT.md' },
  { text: 'two hooks stand at the root, each tied to a moment of a session' },
  { text: 'a session starts, and its hook copies AGENTS.md to CLAUDE.md, the file the tool loads' },
  { agent: 'a7f2', text: 'arrives, and the front door is already loaded' },
  { text: 'a request comes in, and its hook says to read PROJECT.md first' },
  { agent: 'a7f2', text: 'reads PROJECT.md before it writes code' },
];

const PROJECT_STEP = 1;
const HOOKS_STEP = 2;
const START_STEP = 3;
const REQUEST_STEP = 5;

const READER = 'reader';
const READER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];
const AT_DOOR = 0;
const AT_RULES = 1;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, AT_DOOR, AT_DOOR, AT_RULES];

const DOOR_NAME = 'AGENTS.md';
const COPY_NAME = 'CLAUDE.md';
const DOOR_READER = 'Codex loads it';
const COPY_READER = 'Claude Code loads it';
const CLAUDE_HOOKS = '.claude/settings.json';
const CODEX_HOOKS = '.codex/hooks.json';
const RULES_NAME = 'PROJECT.md';
const COPY_COMMAND = 'cp AGENTS.md CLAUDE.md';
const REMINDER = 'echo "read PROJECT.md"';
const START_MOMENT = 0;
const REQUEST_MOMENT = 1;
const MOMENT_LABELS = ['start', 'request 1', 'request 2'];

const OUTLINE_CORNER = 14;
const CARD_CORNER = 13;
const BLOCK_CORNER = 10;
const ROW_CORNER = 12;
const MOMENT_RING = 12;

const momentsOf = (offsets: number[]): Moment[] =>
  offsets.map((offset, index) => ({ offset, label: MOMENT_LABELS[index]! }));

const momentPoint = (scene: Scene, moment: number): Point => ({
  x: scene.session.x + scene.session.moments[moment]!,
  y: scene.session.y,
});

const readerRoute = (scene: Scene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.door, scene.reader.rules],
  exit: scene.reader.exit,
});

const rowBox = (row: Row): Box => ({ ...row, height: ROW_HEIGHT });

interface HookFiresProps {
  block: Box;
  moment: Point;
}

const HookFires = ({ block, moment }: HookFiresProps) => (
  <>
    <Ping {...moment} r={MOMENT_RING} />
    <Flash {...block} corner={BLOCK_CORNER} />
  </>
);

const drawingOf = (scene: Scene) => {
  const { door, hooks, tools, session } = scene;
  const startBlock = blockBox(hooks.start);
  const requestBlock = blockBox(hooks.request);

  return (
    <>
      <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.6} colour='blue' />
      <Place {...scene.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <OwnerOutline {...door.outline} owner='engine' label='front door' delay={300} steps={[PROJECT_STEP]} />
      <FileCard
        {...door.source}
        name={DOOR_NAME}
        note={DOOR_READER}
        owner='engine'
        delay={450}
        steps={[PROJECT_STEP]}
      />
      <FolderCard {...scene.folder} name='_rusu/' delay={200} steps={[PROJECT_STEP]}>
        <FolderRow {...scene.rules} name={RULES_NAME} owner='project' delay={500} steps={[PROJECT_STEP]} />
      </FolderCard>
      <Added step={HOOKS_STEP} box={hooks.outline} corner={OUTLINE_CORNER}>
        <OwnerOutline {...hooks.outline} owner='engine' label='hooks' steps={[HOOKS_STEP]} />
        <Block {...hooks.start} name='session start' nameKind='thing' owner='engine' delay={150} steps={[HOOKS_STEP]} />
        <Block
          {...hooks.request}
          name='every request'
          nameKind='thing'
          owner='engine'
          delay={300}
          steps={[HOOKS_STEP]}
        />
        <Part steps={[HOOKS_STEP]}>
          {tools.note.map(line => (
            <FigureText key={line.text} {...line.at} kind='note' delay={450}>
              {line.text}
            </FigureText>
          ))}
        </Part>
        <FileCard {...tools.settings} name={CLAUDE_HOOKS} owner='engine' delay={450} steps={[HOOKS_STEP]} />
        <FileCard {...tools.codex} name={CODEX_HOOKS} owner='engine' delay={550} steps={[HOOKS_STEP]} />
      </Added>
      <Part steps={[HOOKS_STEP]}>
        <FigureText {...session.caption} kind='caps' anchor='middle' delay={300}>
          a session
        </FigureText>
      </Part>
      <Timeline {...session} moments={momentsOf(session.moments)} delay={300} steps={[HOOKS_STEP]} />
      {session.toHooks.map((bend, index) => (
        <Flow key={index} {...bend} owner='outside' delay={600 + index * 150} steps={[HOOKS_STEP]} />
      ))}
      <Flow {...hooks.toCopy} owner='engine' delay={200} steps={[START_STEP]} />
      <Part steps={[START_STEP]}>
        <TypedLine {...door.command} text={COPY_COMMAND} delay={300} />
        <Travel from={door.source} to={door.copy} delay={900}>
          <FileCard {...door.copy} name={COPY_NAME} note={COPY_READER} owner='engine' />
        </Travel>
      </Part>
      <OnStep at={[START_STEP]}>
        <HookFires block={startBlock} moment={momentPoint(scene, START_MOMENT)} />
      </OnStep>
      <Flow {...hooks.toRules} owner='engine' delay={200} steps={[REQUEST_STEP]} />
      <Part steps={[REQUEST_STEP]}>
        <TypedLine {...scene.reminder} text={REMINDER} delay={400} />
      </Part>
      <OnStep at={[REQUEST_STEP]}>
        <HookFires block={requestBlock} moment={momentPoint(scene, REQUEST_MOMENT)} />
      </OnStep>
      <OnArrival actor={READER} stop={AT_DOOR}>
        <Flash {...startBlock} corner={BLOCK_CORNER} />
        <ReadSweep {...cardBox(door.copy, COPY_NAME)} corner={CARD_CORNER} delay={300} />
      </OnArrival>
      <OnArrival actor={READER} stop={AT_RULES}>
        <Flash {...requestBlock} corner={BLOCK_CORNER} />
        <ReadSweep {...rowBox(scene.rules)} corner={ROW_CORNER} delay={300} />
      </OnArrival>
      <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const SessionHooks = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

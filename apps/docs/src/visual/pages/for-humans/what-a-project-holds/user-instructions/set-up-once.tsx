import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { Choice } from '@/figure/drawings/choice';
import { CommandChip } from '@/figure/drawings/command-chip';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, blockBox } from '@/visual/pages/for-humans/parts';

import type { Note } from './kinds-scene';

const LABEL =
  'Set up once. User B clones the project. The Rusu engine and the project instructions come along, and USER.md does not, because git ignores it. Agent e41b works for user B and runs a rusu command. Its output ends with a notice: this user is not set up yet, run rusu init before any other work. The agent runs rusu init, which installs the git hook and says to read SET_UP_USER.md. The agent reads that guide, and first tells user B what the project is, from PROJECT.md. It finds what the project needs from each user, a test user. It offers the parts of the setup in one question: how user B wants to work with the agent, their machine, and what the project needs from them. Every part can be skipped, and user B skips their machine. The agent says what it will write, and writes it once user B agrees: the test user of user B, and USER.md last. From then on every session reads USER.md, and the command reports nothing more.';

const SUMMARY =
  'a user without USER.md is reported by the command, and set up once through rusu init and SET_UP_USER.md';

const STEPS: FigureStep[] = [
  { text: 'user B clones the project, and USER.md does not come along, because git ignores it' },
  { agent: 'e41b', text: 'runs a command, and its output ends with: this user is not set up yet' },
  { agent: 'e41b', text: 'runs rusu init, which installs the git hook and says to read SET_UP_USER.md' },
  { agent: 'e41b', text: 'reads SET_UP_USER.md, and first tells user B what the project is' },
  { agent: 'e41b', text: 'finds what the project needs from each user, a test user' },
  { agent: 'e41b', text: 'offers the parts in one question, and every part can be skipped' },
  { text: 'user B skips their machine' },
  { agent: 'e41b', text: 'says what it will write, and writes it once user B agrees, USER.md last' },
  { text: 'every session reads USER.md from now on, and the command reports nothing more' },
];

const CLONE_STEP = 1;
const NOTICE_STEP = 2;
const INIT_STEP = 3;
const ASK_STEP = 6;
const PICK_STEP = 7;
const WRITE_STEP = 8;
const DONE_STEP = 9;

const AGENT = 'agent-of-user-b';
const AT_CHIP = 0;
const AT_GUIDE = 1;
const AT_PROJECT = 2;
const AT_QUESTION = 3;
const AT_USER = 4;
const AT_RERUN = 5;
const STOPS = [ABSENT, AT_CHIP, AT_CHIP, AT_GUIDE, AT_PROJECT, AT_QUESTION, AT_QUESTION, AT_USER, AT_RERUN];

const FIND = 'rusu plans find refunds';
const INIT = 'rusu init';
const FOUND = 'payments/refunds.md';

const NOTICE_LINES: SheetLine[] = [
  { kind: 'mono', text: FOUND },
  { kind: 'rule', text: 'this user is not set up yet: run rusu init before any other work' },
];

const INIT_LINES: SheetLine[] = [
  { kind: 'mono', text: 'installed the git hook' },
  { kind: 'rule', text: 'this user is not set up yet: read SET_UP_USER.md and follow it' },
];

const DONE_LINES: SheetLine[] = [{ kind: 'mono', text: FOUND }];

const picked = (text: string, state: 'holds' | 'struck'): SheetLine => ({
  text,
  state,
  change: { step: PICK_STEP, before: { text } },
});

const QUESTION_LINES: SheetLine[] = [
  picked('how you work with me', 'holds'),
  picked('your machine', 'struck'),
  picked('what the project needs from you', 'holds'),
];

const OUTLINE_CORNER = 14;
const BLOCK_CORNER = 10;
const SHEET_CORNER = 20;
const WRITE_DELAY = 700;
const LAST_WRITE_DELAY = 1500;

type Scene = {
  width: number;
  height: number;
  chip: Point;
  output: { x: number; y: number; width: number };
  user: { outline: Box; face: Point; choice: Point; file: Row; answer: Row; empty: Point; note: Note };
  question: { x: number; y: number; width: number };
  project: { outline: Box; manual: Row; need: Row; note: Note };
  engine: { outline: Box; guide: Row };
  agent: { from: Point; chip: Leg; guide: Leg; project: Leg; question: Leg; user: Leg };
  pools: PoolSpot[];
};

const WIDE: Scene = {
  width: 940,
  height: 424,
  chip: { x: 500, y: 20 },
  output: { x: 500, y: 76, width: 420 },
  user: {
    outline: { x: 110, y: 20, width: 330, height: 96 },
    face: { x: 50, y: 60 },
    choice: { x: 4, y: 128 },
    file: { x: 126, y: 50, width: 120 },
    answer: { x: 258, y: 50, width: 166 },
    empty: { x: 275, y: 73 },
    note: { at: { x: 440, y: 132 }, anchor: 'end' },
  },
  question: { x: 500, y: 228, width: 320 },
  project: {
    outline: { x: 30, y: 176, width: 410, height: 72 },
    manual: { x: 46, y: 194, width: 150 },
    need: { x: 212, y: 194, width: 212 },
    note: { at: { x: 440, y: 266 }, anchor: 'end' },
  },
  engine: { outline: { x: 30, y: 300, width: 410, height: 72 }, guide: { x: 46, y: 318, width: 230 } },
  agent: {
    from: { x: 980, y: 40 },
    chip: { to: { x: 472, y: 40 }, tag: 'below' },
    guide: { to: { x: 300, y: 336 }, tag: 'right' },
    project: { to: { x: 472, y: 212 }, tag: 'below' },
    question: { to: { x: 852, y: 260 }, tag: 'below' },
    user: { to: { x: 472, y: 68 }, tag: 'below' },
  },
  pools: [
    { at: { x: 240, y: 260 }, r: 260, colour: 'cyan' },
    { at: { x: 700, y: 200 }, r: 260, colour: 'mint' },
  ],
};

const TALL_OUTPUT = { x: 12, y: 80, width: 336 };
const TALL_USER_TOP =
  TALL_OUTPUT.y +
  Math.max(
    sheetHeight({ ...TALL_OUTPUT, isNote: true }, NOTICE_LINES),
    sheetHeight({ ...TALL_OUTPUT, isNote: true }, INIT_LINES),
  ) +
  100;

const TALL: Scene = {
  width: 360,
  height: TALL_USER_TOP + 548,
  chip: { x: 12, y: 28 },
  output: TALL_OUTPUT,
  user: {
    outline: { x: 12, y: TALL_USER_TOP, width: 336, height: 82 },
    face: { x: 36, y: TALL_USER_TOP - 64 },
    choice: { x: 76, y: TALL_USER_TOP - 80 },
    file: { x: 28, y: TALL_USER_TOP + 28, width: 120 },
    answer: { x: 160, y: TALL_USER_TOP + 28, width: 172 },
    empty: { x: 180, y: TALL_USER_TOP + 51 },
    note: { at: { x: 348, y: TALL_USER_TOP + 104 }, anchor: 'end' },
  },
  question: { x: 12, y: TALL_USER_TOP + 132, width: 300 },
  project: {
    outline: { x: 12, y: TALL_USER_TOP + 280, width: 336, height: 72 },
    manual: { x: 28, y: TALL_USER_TOP + 298, width: 130 },
    need: { x: 170, y: TALL_USER_TOP + 298, width: 162 },
    note: { at: { x: 348, y: TALL_USER_TOP + 270 }, anchor: 'end' },
  },
  engine: {
    outline: { x: 12, y: TALL_USER_TOP + 432, width: 336, height: 72 },
    guide: { x: 28, y: TALL_USER_TOP + 450, width: 230 },
  },
  agent: {
    from: { x: 400, y: 48 },
    chip: { to: { x: 326, y: 48 }, tag: 'above' },
    guide: { to: { x: 290, y: TALL_USER_TOP + 468 }, tag: 'below' },
    project: { to: { x: 180, y: TALL_USER_TOP + 386 }, tag: 'right' },
    question: { to: { x: 334, y: TALL_USER_TOP + 164 }, tag: 'below' },
    user: { to: { x: 326, y: TALL_USER_TOP - 30 }, tag: 'left' },
  },
  pools: [
    { at: { x: 180, y: 300 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: TALL_USER_TOP + 360 }, r: 220, colour: 'cyan' },
  ],
};

const routeOf = ({ agent }: Scene): Route => ({
  from: agent.from,
  legs: [agent.chip, agent.guide, agent.project, agent.question, agent.user, agent.chip],
});

const outputBox = (scene: Scene, lines: SheetLine[]): Box => ({
  ...scene.output,
  height: sheetHeight({ ...scene.output, isNote: true }, lines),
});

const questionBox = (scene: Scene): Box => ({
  ...scene.question,
  height: sheetHeight({ ...scene.question, isNote: true }, QUESTION_LINES),
});

interface OutputProps {
  scene: Scene;
  command: string;
  lines: SheetLine[];
  step: number;
  until?: number;
}

const Output = ({ scene, command, lines, step, until }: OutputProps) => (
  <Part steps={[step]} until={until}>
    <CommandChip {...scene.chip} command={command} />
    <Sheet {...outputBox(scene, lines)} caps='output' owner='engine' lines={lines} delay={900} />
  </Part>
);

const NoteText = ({ note, children }: { note: Note; children: string }) => (
  <FigureText {...note.at} kind='note' anchor={note.anchor} delay={300}>
    {children}
  </FigureText>
);

const drawingOf = (scene: Scene) => {
  const { user, project, engine } = scene;

  return (
    <>
      <Pools pools={scene.pools} />
      <OwnerOutline {...engine.outline} owner='engine' label='Rusu engine' steps={[CLONE_STEP]} />
      <Block {...engine.guide} name='SET_UP_USER.md' owner='engine' delay={150} steps={[CLONE_STEP]} />
      <OwnerOutline {...project.outline} owner='project' label='project' steps={[CLONE_STEP]} />
      <Block {...project.manual} name='PROJECT.md' owner='project' delay={300} steps={[CLONE_STEP]} />
      <Block
        {...project.need}
        name='needs a test user'
        nameKind='thing'
        owner='project'
        delay={400}
        steps={[CLONE_STEP]}
      />
      <Part steps={[CLONE_STEP]}>
        <NoteText note={project.note}>committed, cloned</NoteText>
      </Part>
      <OwnerOutline {...user.outline} owner='user' label='user B' delay={500} steps={[CLONE_STEP]} />
      <User {...user.face} label='user B' delay={500} steps={[CLONE_STEP]} />
      <Part steps={[CLONE_STEP]}>
        <NoteText note={user.note}>ignored by git</NoteText>
      </Part>
      <Part steps={[CLONE_STEP]} until={WRITE_STEP}>
        <FigureText {...user.empty} kind='note' anchor='middle' delay={700}>
          no USER.md yet
        </FigureText>
      </Part>
      <Output scene={scene} command={FIND} lines={NOTICE_LINES} step={NOTICE_STEP} until={INIT_STEP} />
      <Output scene={scene} command={INIT} lines={INIT_LINES} step={INIT_STEP} until={DONE_STEP} />
      <Output scene={scene} command={FIND} lines={DONE_LINES} step={DONE_STEP} />
      <Sheet {...scene.question} caps='one question' owner='agent' lines={QUESTION_LINES} steps={[ASK_STEP]} />
      <Choice {...user.choice} delay={300} steps={[WRITE_STEP]} />
      <Added step={WRITE_STEP} box={blockBox(user.answer)} corner={BLOCK_CORNER}>
        <Block
          {...user.answer}
          name='test user: b'
          nameKind='thing'
          owner='user'
          delay={WRITE_DELAY}
          steps={[WRITE_STEP]}
        />
      </Added>
      <Added step={WRITE_STEP} box={blockBox(user.file)} corner={BLOCK_CORNER}>
        <Block {...user.file} name='USER.md' owner='user' delay={LAST_WRITE_DELAY} steps={[WRITE_STEP]} />
      </Added>
      <OnArrival actor={AGENT} stop={AT_GUIDE}>
        <ReadSweep {...blockBox(engine.guide)} corner={BLOCK_CORNER} />
        <ReadSweep {...blockBox(project.manual)} corner={BLOCK_CORNER} delay={900} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_PROJECT}>
        <Flash {...blockBox(project.need)} corner={BLOCK_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_QUESTION}>
        <ReadSweep {...questionBox(scene)} corner={SHEET_CORNER} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_RERUN}>
        <ReadSweep {...user.outline} corner={OUTLINE_CORNER} />
      </OnArrival>
      <Actor id={AGENT} route={routeOf(scene)} stepStops={STOPS} rest='stay' restStop={AT_RERUN} names={['e41b']} />
    </>
  );
};

export const SetUpOnce = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

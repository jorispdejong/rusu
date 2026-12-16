import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { Place, PlaceName } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { BLOCK_CORNER } from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';

import { AgentChat, type ChatEntry, type ChatLayout, besideEntry, chatEntryBox } from './agent-chat';
import { Carried } from './carried';
import { FIRST_MESSAGE } from './first-message';
import { PLACING_CHAT } from './placing-chat';
import {
  COPIED,
  EXISTING,
  type FilesLayout,
  INIT,
  PROJECT,
  RECORD,
  RUSU,
  TALL_FILES,
  TEMPLATES,
  WIDE_FILES,
} from './project-files';
import { PLACED_STEP, READ_STEP, SETUP_CHAT, SETUP_STEP } from './setup-chat';
import { SetupSteps, type SetupStepsLayout, TALL_SETUP_STEPS, WIDE_SETUP_STEPS } from './setup-steps';

type Layout = {
  width: number;
  height: number;
  chat: ChatLayout;
  files: FilesLayout;
  prompt: Row;
  atPrompt: Point;
  label: Point;
  steps: SetupStepsLayout;
};

const LABEL =
  'The setup. The chat with agent a7f2 goes on from the moment every file is in place, scrolled down. On the right is the project with all its files: the files of Rusu, and the templates PROJECT.md, USER.md, plans/README.md and plans/MEMORY.md, which are still blank. a7f2 reads the prompt set-up-project.md from _rusu/.init/, and carries it to the top. There it becomes the label Set up project, and the files of the project fade out, so only the setup is left. The steps of the setup appear under the label one by one. a7f2 first reads the manuals and the blank files it needs. It asks what the project is, and the user says: a shop for handmade ceramics. a7f2 shows how it would write that down, the user agrees, and it goes into plans/README.md and PROJECT.md. Then it offers the rest in one question: the stack, the way of working, the user and the first plan. The user picks the stack and the first plan, which they know already, and the others are skipped. a7f2 writes down what was picked and runs rusu init --finish, and the project is set up.';

const SUMMARY = 'the agent gets to know the project, and writes down what the user knows already';

const STEPS: FigureStep[] = [
  { text: 'every file is in the project, and the templates are blank' },
  { agent: 'a7f2', text: 'reads the prompt set-up-project.md' },
  { agent: 'a7f2', text: 'starts the setup of the project' },
  { agent: 'a7f2', text: 'reads the manuals and the blank files it needs' },
  { agent: 'a7f2', text: 'asks what the project is' },
  { text: 'the user says it in one sentence' },
  { agent: 'a7f2', text: 'shows the user how it would write that down' },
  { agent: 'a7f2', text: 'writes it in plans/README.md and PROJECT.md, once the user agrees' },
  { agent: 'a7f2', text: 'offers the rest, which is optional, in one question' },
  { text: 'the user picks what they know already, and skips the rest' },
  { agent: 'a7f2', text: 'writes down what was picked and runs rusu init --finish, and the project is set up' },
];

const PROMPT = 'set-up-project.md';
const SETUP = 'Set up project';

const EARLIER: ChatEntry[] = [...FIRST_MESSAGE, ...PLACING_CHAT];
const READ_ENTRY = 0;

const AGENT = 'agent';
const AT_PROMPT = 0;
const AT_LABEL = 1;
const AT_MANUALS = 2;
const AT_PROJECT = 3;
const AT_OPTIONS = 4;
const STEP_STOPS = [
  ABSENT,
  AT_PROMPT,
  AT_LABEL,
  AT_MANUALS,
  AT_MANUALS,
  AT_MANUALS,
  AT_PROJECT,
  AT_PROJECT,
  AT_OPTIONS,
  AT_OPTIONS,
  AT_OPTIONS,
];

const WIDE: Layout = {
  width: 940,
  height: 456,
  chat: { box: { x: 20, y: 14, width: 310, height: 428 }, gap: 16, earlierRoom: 118 },
  files: {
    ...WIDE_FILES,
    templates: {
      outline: { x: 556, y: 226, width: 326, height: 118 },
      rows: [
        { x: 568, y: 246, width: 146 },
        { x: 724, y: 246, width: 146 },
        { x: 568, y: 294, width: 146 },
        { x: 724, y: 294, width: 146 },
      ],
    },
  },
  prompt: { x: 568, y: 366, width: 220 },
  atPrompt: { x: 812, y: 384 },
  label: { x: 386, y: 24 },
  steps: WIDE_SETUP_STEPS,
};

const TALL: Layout = {
  width: 360,
  height: 1136,
  chat: { box: { x: 6, y: 6, width: 348, height: 404 }, gap: 12, earlierRoom: 100 },
  files: {
    ...TALL_FILES,
    project: { ...TALL_FILES.project, height: 706 },
    rusu: { ...TALL_FILES.rusu, height: 450 },
  },
  prompt: { x: 48, y: 1058, width: 214 },
  atPrompt: { x: 286, y: 1076 },
  label: { x: 22, y: 432 },
  steps: TALL_SETUP_STEPS,
};

const carryOf = ({ prompt, label }: Layout): Point => ({ x: label.x - prompt.x, y: label.y - prompt.y });

const agentRoute = (layout: Layout): Route => {
  const { atPrompt } = layout;
  const carry = carryOf(layout);
  const halfway = { x: atPrompt.x + carry.x / 2, y: atPrompt.y + carry.y / 2 };
  const atLabel = { x: atPrompt.x + carry.x, y: atPrompt.y + carry.y };

  return {
    from: besideEntry(chatEntryBox(layout.chat, SETUP_CHAT, READ_ENTRY)),
    legs: [
      { to: atPrompt, tag: 'right' },
      { to: atLabel, via: halfway, tag: 'right' },
      { to: layout.steps.manuals.agent, tag: 'right' },
      { to: layout.steps.project.agent, tag: 'right' },
      { to: layout.steps.options.agent, tag: 'right' },
    ],
  };
};

const PlacedFiles = ({ layout }: { layout: FilesLayout }) => (
  <Part steps={[PLACED_STEP]} until={SETUP_STEP}>
    <PlaceName {...layout.project} name={PROJECT} delay={100} />
    <FolderCard {...layout.rusu} name={RUSU} delay={200} />
    <Block {...layout.existing} name={EXISTING} owner='project' delay={300} />
    {COPIED.map(({ name, owner }, index) => (
      <Block key={name} {...layout.copied[index]!} name={name} owner={owner} delay={300} />
    ))}
    <Block {...layout.record} name={RECORD} owner='engine' delay={300} />
    <Block {...layout.init} name={INIT} owner='engine' delay={300} />
    <OwnerOutline {...layout.templates.outline} owner='project' label='templates' delay={300} />
    {TEMPLATES.map(({ name, owner }, index) => (
      <Block key={name} {...layout.templates.rows[index]!} name={name} owner={owner} delay={300} />
    ))}
  </Part>
);

const Prompt = ({ layout }: { layout: Layout }) => (
  <Part steps={[READ_STEP]} until={SETUP_STEP}>
    <Carried from={SETUP_STEP} by={carryOf(layout)}>
      <Travel from={layout.files.init} to={layout.prompt}>
        <Block {...layout.prompt} name={PROMPT} owner='engine' />
      </Travel>
      <OnArrival actor={AGENT} stop={AT_PROMPT}>
        <ReadSweep {...blockBox(layout.prompt)} corner={BLOCK_CORNER} delay={1300} />
      </OnArrival>
    </Carried>
  </Part>
);

const drawingOf = (layout: Layout) => (
  <>
    <Pool cx={layout.chat.box.x + 150} cy={layout.chat.box.y + 160} r={210} colour='mint' />
    <Pool cx={layout.files.project.x + 280} cy={layout.files.project.y + 200} r={270} colour='cyan' />
    <AgentChat layout={layout.chat} entries={SETUP_CHAT} earlier={EARLIER} />
    <Place {...layout.files.project} delay={100} steps={[PLACED_STEP]} />
    <PlacedFiles layout={layout.files} />
    <Prompt layout={layout} />
    <Part steps={[SETUP_STEP]}>
      <PlaceName {...layout.files.project} name={SETUP} />
    </Part>
    <SetupSteps layout={layout.steps} />
    <OnArrival actor={AGENT} stop={AT_MANUALS}>
      {layout.steps.manuals.rows.map((row, index) => (
        <ReadSweep key={index} {...blockBox(row)} corner={BLOCK_CORNER} delay={300 + index * 200} />
      ))}
    </OnArrival>
    <Actor id={AGENT} route={agentRoute(layout)} stepStops={STEP_STOPS} rest='stay' names={['a7f2']} />
  </>
);

export const TheSetup = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

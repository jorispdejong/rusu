import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { ReadSweep } from '@/figure/drawings/effects';
import { Place, PlaceName } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { BLOCK_CORNER } from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Block } from '@/visual/pages/for-humans/block';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';

import { AgentChat, type ChatEntry, type ChatLayout, besideEntry, chatEntryBox } from './agent-chat';
import { Carried } from './carried';
import { FIRST_MESSAGE } from './first-message';
import { PlacedFiles } from './placed-files';
import { PLACING_CHAT } from './placing-chat';
import { type FilesLayout, INIT, SETUP, TALL_FILES, WIDE_FILES } from './project-files';
import { PLACED_STEP, READ_STEP, SETUP_CHAT, SETUP_STEP } from './setup-chat';
import { type NotesLayout, TALL_NOTES, WIDE_NOTES, WrittenNotes } from './setup-notes';

type Layout = {
  width: number;
  height: number;
  chat: ChatLayout;
  files: FilesLayout;
  prompt: Row;
  atPrompt: Point;
  label: Point;
  notes: NotesLayout;
};

const LABEL =
  'The setup. The chat with agent a7f2 goes on from the moment every file is in place, scrolled down. On the right is the project with all its files: the files of Rusu, and the templates PROJECT.md, USER.md, plans/README.md and plans/MEMORY.md, which are still blank. a7f2 reads the prompt set-up-project.md from _rusu/.init/, and carries it to the top. There it becomes the label Set up project, and the files of the project fade out, so only the setup is left. The panel is empty, and fills up as the user answers. a7f2 asks what the project is, and the user says: a shop for handmade ceramics. The first point under Set up project says PROJECT.md is updated with that text. Then a7f2 shows in the chat what is optional: the stack, the way of working of the project, the way of working of the user, and the first plan. The user picks the stack and the first plan. a7f2 asks what the stack is, and the user says Next.js and Supabase, which goes into PROJECT.md. It asks what gets built first, and the user says the page of one product, which becomes the plan plans/product-page.md.';

const SUMMARY = 'the agent gets to know the project, and writes down what the user knows already';

const STEPS: FigureStep[] = [
  { text: 'every file is in the project, and the templates are blank' },
  { agent: 'a7f2', text: 'reads the prompt set-up-project.md' },
  { agent: 'a7f2', text: 'starts the setup of the project' },
  { agent: 'a7f2', text: 'asks what the project is' },
  { text: 'the user says it in one sentence' },
  { agent: 'a7f2', text: 'updates PROJECT.md with it, and shows what is optional' },
  { text: 'the user picks the stack and the first plan' },
  { agent: 'a7f2', text: 'asks what the stack is' },
  { text: 'the user names the stack' },
  { agent: 'a7f2', text: 'updates PROJECT.md with the stack, and asks what gets built first' },
  { text: 'the user names the first thing to build' },
  { agent: 'a7f2', text: 'adds a plan for it' },
];

const PROMPT = 'set-up-project.md';

const EARLIER: ChatEntry[] = [...FIRST_MESSAGE, ...PLACING_CHAT];
const READ_ENTRY = 0;

const AGENT = 'agent';
const AT_PROMPT = 0;
const AT_LABEL = 1;
const AT_PROJECT = 2;
const AT_STACK = 3;
const AT_PLAN = 4;
const STEP_STOPS = [
  ABSENT,
  AT_PROMPT,
  AT_LABEL,
  AT_LABEL,
  AT_LABEL,
  AT_PROJECT,
  AT_PROJECT,
  AT_PROJECT,
  AT_PROJECT,
  AT_STACK,
  AT_STACK,
  AT_PLAN,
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
  notes: WIDE_NOTES,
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
  notes: TALL_NOTES,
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
      ...layout.notes.agents.map(to => ({ to, tag: 'right' as const })),
    ],
  };
};

const FilesBefore = ({ layout }: { layout: FilesLayout }) => (
  <Part steps={[PLACED_STEP]} until={SETUP_STEP}>
    <PlacedFiles layout={layout} label='templates' />
    <Block {...layout.init} name={INIT} owner='engine' delay={300} />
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
    <FilesBefore layout={layout.files} />
    <Prompt layout={layout} />
    <Part steps={[SETUP_STEP]}>
      <PlaceName {...layout.files.project} name={SETUP} />
    </Part>
    <WrittenNotes layout={layout.notes} />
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

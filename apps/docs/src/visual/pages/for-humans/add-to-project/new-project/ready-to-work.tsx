import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Place, PlaceName } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Part } from '@/figure/player/part';
import { BLOCK_CORNER } from '@/visual/pages/for-humans/add-to-project/source-and-project/block-corner';
import { BLOCK_HEIGHT, Block } from '@/visual/pages/for-humans/block';
import { type Row, blockBox } from '@/visual/pages/for-humans/parts';

import { AgentChat } from './agent-chat';
import type { ChatEntry } from './chat-entry';
import { besideEntry, chatEntryBox } from './chat-layout';
import { FIRST_MESSAGE } from './first-message';
import { PlacedFiles } from './placed-files';
import { PLACING_CHAT } from './placing-chat';
import { INIT, SETUP, USER_FILE } from './project-files';
import { type ReadyScene, TALL, WIDE } from './ready-to-work-scene';
import { SETUP_CHAT } from './setup-chat';
import { type NotesLayout, PLAN_FILE, StandingNotes, noteBoxes } from './setup-notes';

const LABEL =
  'Ready to work. The chat with agent a7f2 goes on from the end of the setup, scrolled down. On the right, Set up project lists what was written: PROJECT.md says what the project is and what its stack is, and plans/product-page.md holds the first plan. a7f2 checks the whole setup, and every point gets a check. It runs rusu init --finish. The project my-project is back with all its files, and the new plan and the USER.md of the user stand among them. The folder _rusu/.init/ is deleted. a7f2 commits the project, and it is ready to work in.';

const SUMMARY = 'the agent checks the setup and ends it, and the folder of the setup is gone';

const STEPS: FigureStep[] = [
  { text: 'everything the user told is written down' },
  { agent: 'a7f2', text: 'checks the whole setup' },
  { agent: 'a7f2', text: 'runs rusu init --finish' },
  { text: 'the folder _rusu/.init/ is deleted' },
  { agent: 'a7f2', text: 'commits the project' },
  { text: 'the project is ready to work in' },
];

const START_STEP = 1;
const CHECK_STEP = 2;
const FINISH_STEP = 3;
const DELETE_STEP = 4;
const COMMIT_STEP = 5;
const READY_STEP = 6;

const EARLIER: ChatEntry[] = [...FIRST_MESSAGE, ...PLACING_CHAT, ...SETUP_CHAT];
const CHAT: ChatEntry[] = [
  { kind: 'work', text: 'Checking the whole setup', step: CHECK_STEP },
  { kind: 'command', verb: 'Running', name: 'rusu init --finish', step: FINISH_STEP },
  { kind: 'work', text: 'Committing the project', step: COMMIT_STEP },
  { kind: 'work', text: 'Your project is ready', step: READY_STEP },
];
const FINISH_ENTRY = 1;

const AGENT = 'agent';
const AT_NOTES = 0;
const AT_FINISH = 1;
const AT_INIT = 2;
const AT_NAME = 3;
const STEP_STOPS = [ABSENT, AT_NOTES, AT_FINISH, AT_INIT, AT_NAME, AT_NAME];

const YOURS = 'yours';
const CHECK_STAGGER_MS = 600;
const CHECK_INSET = 26;
const PLACE_CORNER = 25;

const agentRoute = ({ chat, agent }: ReadyScene): Route => ({
  from: besideEntry({ ...chatEntryBox(chat, CHAT, 0), width: 200 }),
  legs: [
    { to: agent.atNotes, tag: 'above' },
    { to: besideEntry(chatEntryBox(chat, CHAT, FINISH_ENTRY)), tag: 'above' },
    { to: agent.atInit, tag: 'above' },
    { to: agent.atName, tag: 'right' },
  ],
});

interface CheckedNotesProps {
  layout: NotesLayout;
}

const CheckedNotes = ({ layout }: CheckedNotesProps) => (
  <Part steps={[START_STEP]} until={FINISH_STEP}>
    <StandingNotes layout={layout} />
    <OnArrival actor={AGENT} stop={AT_NOTES}>
      {noteBoxes(layout).map((box, index) => (
        <ReadSweep key={box.y} {...box} delay={index * CHECK_STAGGER_MS} />
      ))}
    </OnArrival>
    <Part steps={[CHECK_STEP]}>
      {noteBoxes(layout).map(({ x, y, width }, index) => (
        <PopCheck key={y} x={x + width - CHECK_INSET} y={y + BLOCK_HEIGHT / 2} delay={index * CHECK_STAGGER_MS} />
      ))}
    </Part>
  </Part>
);

const DeletedFolder = ({ x, y, width }: Row) => (
  <g opacity='0.6'>
    <rect
      x={x}
      y={y}
      width={width}
      height={BLOCK_HEIGHT}
      rx={BLOCK_CORNER}
      fill='none'
      strokeWidth='1.6'
      strokeLinecap='round'
      strokeDasharray='2 5'
      className='stroke-coral'
    />
    <text
      x={x + width / 2}
      y={y + 23}
      textAnchor='middle'
      className='fill-ink font-code text-[14.5px] font-medium line-through'
    >
      {INIT}
    </text>
  </g>
);

const drawingOf = (layout: ReadyScene) => (
  <>
    <Pool cx={layout.chat.box.x + 150} cy={layout.chat.box.y + 160} r={210} colour='mint' />
    <Pool cx={layout.files.project.x + 280} cy={layout.files.project.y + 200} r={270} colour='cyan' />
    <AgentChat layout={layout.chat} entries={CHAT} earlier={EARLIER} />
    <Place {...layout.files.project} delay={100} steps={[START_STEP]} />
    <Part steps={[START_STEP]} until={FINISH_STEP}>
      <PlaceName {...layout.files.project} name={SETUP} delay={100} />
    </Part>
    <CheckedNotes layout={layout.notes} />
    <Part steps={[FINISH_STEP]}>
      <PlacedFiles layout={layout.files} label={YOURS} />
      <Block {...layout.user} name={USER_FILE} owner='user' delay={300} />
      <Block {...layout.plan} name={PLAN_FILE} owner='project' delay={300} />
    </Part>
    <Part steps={[FINISH_STEP]} until={DELETE_STEP}>
      <Block {...layout.files.init} name={INIT} owner='engine' delay={300} />
    </Part>
    <Part steps={[DELETE_STEP]} until={COMMIT_STEP}>
      <DeletedFolder {...layout.files.init} />
    </Part>
    <OnArrival actor={AGENT} stop={AT_FINISH}>
      <Flash {...chatEntryBox(layout.chat, CHAT, FINISH_ENTRY)} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_INIT}>
      <Flash {...blockBox(layout.files.init)} corner={BLOCK_CORNER + 3} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_NAME}>
      <Flash {...layout.files.project} corner={PLACE_CORNER} />
    </OnArrival>
    <Actor id={AGENT} route={agentRoute(layout)} stepStops={STEP_STOPS} rest='stay' names={['a7f2']} />
  </>
);

export const ReadyToWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

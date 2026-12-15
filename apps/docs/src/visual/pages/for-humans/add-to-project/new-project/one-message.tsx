import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { BLOCK_CORNER, besideChip } from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, blockBox, markOf } from '@/visual/pages/for-humans/parts';

import { AgentChat, type ChatEntry, type ChatLayout, besideEntry, chatEntryBox } from './agent-chat';

type Layout = {
  width: number;
  height: number;
  chat: ChatLayout;
  docs: { place: Box; pages: Row[]; agent: Point };
  machine: { place: Box; rusu: Row; rusuAgent: Point; tools: Box; toolRows: Row[]; toolsAgent: Point };
  project: { place: Box; chip: Point };
};

const LABEL =
  'One message. In the chat with their agent the user types: read docs.rusu.app/for-agents and add it to my project. Agent a7f2 does the rest, and the chat says what it is doing. It reads the docs, which hold how to install Rusu, what the machine needs and how a new project starts. It installs rusu on the machine of the user. It checks that the machine has git, curl and tar. It makes a new folder, my-project, and runs rusu init in it.';

const SUMMARY = 'one message from the user, and the agent does everything up to rusu init';

const STEPS: FigureStep[] = [
  { text: 'the user asks their agent to add Rusu' },
  { agent: 'a7f2', text: 'reads the docs' },
  { agent: 'a7f2', text: 'installs rusu on the machine' },
  { agent: 'a7f2', text: 'checks that the machine has what Rusu needs' },
  { agent: 'a7f2', text: 'runs rusu init in a new folder' },
];

const ASK_STEP = 1;
const READ_STEP = 2;
const INSTALL_STEP = 3;
const CHECK_STEP = 4;
const INIT_STEP = 5;

const AGENT = 'agent';
const AT_DOCS = 0;
const AT_RUSU = 1;
const AT_TOOLS = 2;
const AT_CHIP = 3;
const STEP_STOPS = [ABSENT, AT_DOCS, AT_RUSU, AT_TOOLS, AT_CHIP];

const CHAT: ChatEntry[] = [
  { kind: 'user', lines: ['Read docs.rusu.app/for-agents', 'and add it to my project'], step: ASK_STEP },
  { kind: 'work', text: 'Reading the docs', step: READ_STEP },
  { kind: 'work', text: 'Installing Rusu', step: INSTALL_STEP },
  { kind: 'work', text: 'Checking your machine', step: CHECK_STEP },
  { kind: 'work', text: 'Starting in a new folder', step: INIT_STEP },
];
const FIRST_WORK = 1;

const DOCS = 'docs.rusu.app/for-agents';
const PAGES = ['install Rusu', 'check the machine', 'a new project'];
const TOOLS = ['git', 'curl', 'tar'];
const INIT = 'rusu init';

const WIDE: Layout = {
  width: 940,
  height: 408,
  chat: { box: { x: 20, y: 14, width: 310, height: 380 }, gap: 24 },
  docs: {
    place: { x: 370, y: 14, width: 550, height: 110 },
    pages: [
      { x: 390, y: 68, width: 160 },
      { x: 560, y: 68, width: 170 },
      { x: 740, y: 68, width: 160 },
    ],
    agent: { x: 884, y: 40 },
  },
  machine: {
    place: { x: 370, y: 148, width: 550, height: 246 },
    rusu: { x: 394, y: 204, width: 190 },
    rusuAgent: { x: 606, y: 222 },
    tools: { x: 384, y: 284, width: 210, height: 86 },
    toolRows: [
      { x: 394, y: 310, width: 58 },
      { x: 460, y: 310, width: 58 },
      { x: 526, y: 310, width: 58 },
    ],
    toolsAgent: { x: 616, y: 328 },
  },
  project: { place: { x: 652, y: 190, width: 248, height: 180 }, chip: { x: 672, y: 262 } },
};

const TALL: Layout = {
  width: 360,
  height: 914,
  chat: { box: { x: 6, y: 6, width: 348, height: 294 }, gap: 14 },
  docs: {
    place: { x: 6, y: 312, width: 348, height: 154 },
    pages: [
      { x: 22, y: 364, width: 152 },
      { x: 182, y: 364, width: 156 },
      { x: 22, y: 410, width: 316 },
    ],
    agent: { x: 326, y: 338 },
  },
  machine: {
    place: { x: 6, y: 488, width: 348, height: 418 },
    rusu: { x: 22, y: 542, width: 256 },
    rusuAgent: { x: 306, y: 560 },
    tools: { x: 22, y: 606, width: 256, height: 78 },
    toolRows: [
      { x: 34, y: 628, width: 70 },
      { x: 115, y: 628, width: 70 },
      { x: 196, y: 628, width: 70 },
    ],
    toolsAgent: { x: 306, y: 646 },
  },
  project: { place: { x: 22, y: 710, width: 316, height: 176 }, chip: { x: 46, y: 780 } },
};

const agentRoute = (layout: Layout): Route => {
  const desk = besideEntry({ ...chatEntryBox(layout.chat, CHAT, FIRST_WORK), width: 190 });

  return {
    from: desk,
    legs: [
      { to: layout.docs.agent, tag: 'left' },
      { to: layout.machine.rusuAgent, tag: 'above' },
      { to: layout.machine.toolsAgent, tag: 'above' },
      { to: besideChip(layout.project.chip, INIT), tag: 'above' },
    ],
    exit: desk,
  };
};

const Docs = ({ layout }: { layout: Layout['docs'] }) => (
  <>
    <Place {...layout.place} name={DOCS} isOutside delay={100} steps={[READ_STEP]} />
    {PAGES.map((page, index) => (
      <Block
        key={page}
        {...layout.pages[index]!}
        name={page}
        nameKind='thing'
        owner='engine'
        delay={250 + index * 120}
        steps={[READ_STEP]}
      />
    ))}
    <OnArrival actor={AGENT} stop={AT_DOCS}>
      {layout.pages.map((page, index) => (
        <ReadSweep key={PAGES[index]} {...blockBox(page)} corner={BLOCK_CORNER} delay={index * 350} />
      ))}
    </OnArrival>
  </>
);

const Machine = ({ layout }: { layout: Layout['machine'] }) => (
  <>
    <Place {...layout.place} name='your machine' delay={100} steps={[INSTALL_STEP]} />
    <Part steps={[INSTALL_STEP]}>
      <Added step={INSTALL_STEP} box={blockBox(layout.rusu)} corner={BLOCK_CORNER}>
        <Block {...layout.rusu} name='rusu' owner='engine' delay={300} />
      </Added>
    </Part>
    <OwnerOutline {...layout.tools} owner='user' label='tools' delay={100} steps={[CHECK_STEP]} />
    {TOOLS.map((tool, index) => (
      <Block
        key={tool}
        {...layout.toolRows[index]!}
        name={tool}
        owner='user'
        delay={200 + index * 120}
        steps={[CHECK_STEP]}
      />
    ))}
    <OnArrival actor={AGENT} stop={AT_RUSU}>
      <Flash {...blockBox(layout.rusu)} corner={BLOCK_CORNER + 3} />
    </OnArrival>
    <OnArrival actor={AGENT} stop={AT_TOOLS}>
      {layout.toolRows.map((tool, index) => (
        <PopCheck key={TOOLS[index]} {...markOf(blockBox(tool))} delay={index * 260} />
      ))}
    </OnArrival>
  </>
);

const Project = ({ layout }: { layout: Layout['project'] }) => (
  <>
    <Part steps={[INIT_STEP]}>
      <Added step={INIT_STEP} box={layout.place} corner={26}>
        <Place {...layout.place} name='my-project' />
        <CommandChip {...layout.chip} command={INIT} delay={500} />
      </Added>
    </Part>
    <OnArrival actor={AGENT} stop={AT_CHIP}>
      <Flash {...commandChipBox(layout.chip, INIT)} corner={23} />
    </OnArrival>
  </>
);

const drawingOf = (layout: Layout) => (
  <>
    <Pool cx={layout.chat.box.x + 150} cy={layout.chat.box.y + 160} r={210} colour='mint' />
    <Pool cx={layout.machine.place.x + 300} cy={layout.machine.place.y + 110} r={260} colour='cyan' />
    <AgentChat layout={layout.chat} entries={CHAT} />
    <Docs layout={layout.docs} />
    <Machine layout={layout.machine} />
    <Project layout={layout.project} />
    <Actor id={AGENT} route={agentRoute(layout)} stepStops={STEP_STOPS} names={['a7f2']} />
  </>
);

export const OneMessage = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { CommandChip, commandChipBox } from '@/figure/drawings/command-chip';
import { Flash, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Part } from '@/figure/player/part';
import { BLOCK_CORNER } from '@/visual/pages/for-humans/add-to-project/source-and-project/block-corner';
import { besideChip } from '@/visual/pages/for-humans/add-to-project/source-and-project/command';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox, markOf } from '@/visual/pages/for-humans/parts';

import { AgentChat } from './agent-chat';
import { besideEntry, chatEntryBox } from './chat-layout';
import { CHECK_STEP, FIRST_MESSAGE, INIT_STEP, INSTALL_STEP, READ_STEP } from './first-message';
import { type MessageScene, TALL, WIDE } from './one-message-scene';
import { PROJECT } from './project-files';

const LABEL =
  'One message. In the chat with their agent the user types: read docs.rusu.app/for-agents and add Rusu to my project. Agent a7f2 does the rest, and the chat says what it is doing. It reads the docs, which hold how to install the command, how a new project starts and what an existing project asks. It installs rusu on the machine of the user. It checks that the machine has git, curl and tar. It makes a new folder, my-project, and runs rusu init in it.';

const SUMMARY = 'one message from the user, and the agent does everything up to rusu init';

const STEPS: FigureStep[] = [
  { text: 'the user asks their agent to add Rusu' },
  { agent: 'a7f2', text: 'reads the docs' },
  { agent: 'a7f2', text: 'installs rusu on the machine' },
  { agent: 'a7f2', text: 'checks that the machine has what Rusu needs' },
  { agent: 'a7f2', text: 'runs rusu init in a new folder' },
];

const AGENT = 'agent';
const AT_DOCS = 0;
const AT_RUSU = 1;
const AT_TOOLS = 2;
const AT_CHIP = 3;
const STEP_STOPS = [ABSENT, AT_DOCS, AT_RUSU, AT_TOOLS, AT_CHIP];

const FIRST_WORK = 1;

const DOCS = 'docs.rusu.app/for-agents';
const PAGES = ['install the command', 'new project', 'existing project'];
const TOOLS = ['git', 'curl', 'tar'];
const INIT_COMMAND = 'rusu init';

const agentRoute = (layout: MessageScene): Route => {
  const desk = besideEntry({ ...chatEntryBox(layout.chat, FIRST_MESSAGE, FIRST_WORK), width: 190 });

  return {
    from: desk,
    legs: [
      { to: layout.docs.agent, tag: 'left' },
      { to: layout.machine.rusuAgent, tag: 'above' },
      { to: layout.machine.toolsAgent, tag: 'above' },
      { to: besideChip(layout.project.chip, INIT_COMMAND), tag: 'above' },
    ],
    exit: desk,
  };
};

interface DocsProps {
  layout: MessageScene['docs'];
}

const Docs = ({ layout }: DocsProps) => (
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

interface MachineProps {
  layout: MessageScene['machine'];
}

const Machine = ({ layout }: MachineProps) => (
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

interface ProjectProps {
  layout: MessageScene['project'];
}

const Project = ({ layout }: ProjectProps) => (
  <>
    <Part steps={[INIT_STEP]}>
      <Added step={INIT_STEP} box={layout.place} corner={26}>
        <Place {...layout.place} name={PROJECT} />
        <CommandChip {...layout.chip} command={INIT_COMMAND} delay={500} />
      </Added>
    </Part>
    <OnArrival actor={AGENT} stop={AT_CHIP}>
      <Flash {...commandChipBox(layout.chip, INIT_COMMAND)} corner={23} />
    </OnArrival>
  </>
);

const drawingOf = (layout: MessageScene) => (
  <>
    <Pool cx={layout.chat.box.x + 150} cy={layout.chat.box.y + 160} r={210} colour='mint' />
    <Pool cx={layout.machine.place.x + 300} cy={layout.machine.place.y + 110} r={260} colour='cyan' />
    <AgentChat layout={layout.chat} entries={FIRST_MESSAGE} />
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

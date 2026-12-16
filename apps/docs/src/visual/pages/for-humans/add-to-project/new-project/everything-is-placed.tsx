import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { BLOCK_CORNER } from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Added } from '@/visual/pages/for-humans/added';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, type Row, blockBox, markOf } from '@/visual/pages/for-humans/parts';

import { AgentChat, type ChatLayout, besideEntry, chatEntryBox } from './agent-chat';
import { FIRST_MESSAGE } from './first-message';
import { CONFLICT_STEP, COPY_STEP, FINISH_STEP, PLACING_CHAT, PROJECT_STEP, SETTLE_STEP } from './placing-chat';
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

type PlacedFile = { name: string; owner: 'engine' | 'project'; row: Row };

type Layout = {
  width: number;
  height: number;
  chat: ChatLayout;
  files: FilesLayout;
  install: { outline: Box; rows: Row[] };
  agent: { atInstall: Point; atExisting: Point; atTemplates: Point };
};

const LABEL =
  'Everything is placed. On the left the chat with agent a7f2 goes on from the one message of the user, scrolled down, and on the right is the project, which already holds a CLAUDE.md of the user. a7f2 runs rusu init. The files of Rusu are copied into the project: AGENTS.md, .claude/settings.json and the git hook, and in _rusu/ the folders docs/ and prompts/ and a .gitignore. CLAUDE.md is already there, so it is left alone. The CLAUDE.md of Rusu and a copy of the one of the user wait in _rusu/.init/. a7f2 asks in the chat whether it can add the line of Rusu to the file. The user says yes, and a7f2 adds it and clears the conflict. It runs rusu init again, and the command goes on from there. The templates PROJECT.md, plans/README.md, plans/MEMORY.md and the runbook docs/SET_UP_THIS_PROJECT.md stand in _rusu/ with the record rusu.toml. The folder .init/ stays, and holds the prompt of the setup. Every file is there.';

const SUMMARY = 'the agent copies the files, settles what was already there with the user, and places the templates';

const STEPS: FigureStep[] = [
  { text: 'the project already holds a CLAUDE.md' },
  { agent: 'a7f2', text: 'runs rusu init, and the files of Rusu are copied into the project' },
  { agent: 'a7f2', text: 'finds that CLAUDE.md was already there, and its conflict waits in _rusu/.init/' },
  { agent: 'a7f2', text: 'asks the user what to do with it' },
  { agent: 'a7f2', text: 'adds the line Rusu needs, and the conflict is settled' },
  { agent: 'a7f2', text: 'runs rusu init again, and the templates are placed' },
  { agent: 'a7f2', text: 'tells the user that every file is there' },
];

const INIT_ENTRY = 0;
const QUESTION_ENTRY = 1;
const FINISH_ENTRY = 3;
const DONE_ENTRY = 4;

const AGENT = 'agent';
const AT_INIT = 0;
const AT_INSTALL = 1;
const AT_QUESTION = 2;
const AT_EXISTING = 3;
const AT_FINISH = 4;
const AT_TEMPLATES = 5;
const STEP_STOPS = [ABSENT, AT_INIT, AT_INSTALL, AT_QUESTION, AT_EXISTING, AT_FINISH, AT_TEMPLATES];

const CONFLICT: { name: string; owner: 'engine' | 'project' }[] = [
  { name: 'rusu/CLAUDE.md', owner: 'engine' },
  { name: 'project/CLAUDE.md', owner: 'project' },
];

const NEEDED = 0;
const BACKUP = 1;

const COPY_STAGGER_MS = 160;
const TEMPLATES_AFTER_MS = 700;

const WIDE: Layout = {
  width: 940,
  height: 456,
  chat: { box: { x: 20, y: 14, width: 310, height: 428 }, gap: 16, earlierRoom: 108 },
  install: {
    outline: { x: 556, y: 226, width: 326, height: 164 },
    rows: [
      { x: 576, y: 270, width: 230 },
      { x: 576, y: 324, width: 230 },
    ],
  },
  files: WIDE_FILES,
  agent: {
    atInstall: { x: 844, y: 288 },
    atExisting: { x: 858, y: 126 },
    atTemplates: { x: 866, y: 196 },
  },
};

const TALL: Layout = {
  width: 360,
  height: 1086,
  chat: { box: { x: 6, y: 6, width: 348, height: 404 }, gap: 12, earlierRoom: 100 },
  install: {
    outline: { x: 34, y: 822, width: 292, height: 220 },
    rows: [
      { x: 48, y: 862, width: 206 },
      { x: 48, y: 922, width: 206 },
    ],
  },
  files: TALL_FILES,
  agent: {
    atInstall: { x: 290, y: 880 },
    atExisting: { x: 180, y: 536 },
    atTemplates: { x: 306, y: 680 },
  },
};

const entryBox = (layout: Layout, entry: number): Box => chatEntryBox(layout.chat, PLACING_CHAT, entry);

const agentRoute = (layout: Layout): Route => {
  const beside = (entry: number): Point => besideEntry(entryBox(layout, entry));
  const atInit = beside(INIT_ENTRY);

  return {
    from: { x: atInit.x + 40, y: atInit.y - 34 },
    legs: [
      { to: atInit, tag: 'right' },
      { to: layout.agent.atInstall, tag: 'above' },
      { to: beside(QUESTION_ENTRY), tag: 'above' },
      { to: layout.agent.atExisting, tag: 'above' },
      { to: beside(FINISH_ENTRY), tag: 'above' },
      { to: layout.agent.atTemplates, tag: 'left' },
    ],
    exit: besideEntry({ ...entryBox(layout, DONE_ENTRY), width: 200 }),
  };
};

const copiedFiles = (layout: Layout): PlacedFile[] =>
  COPIED.map((file, index) => ({ ...file, row: layout.files.copied[index]! }));

const CopiedFiles = ({ layout }: { layout: Layout }) => {
  const chip = entryBox(layout, INIT_ENTRY);

  return copiedFiles(layout).map(({ name, owner, row }, index) => {
    const block = <Block {...row} name={name} owner={owner} />;

    return (
      <Part key={name} steps={[COPY_STEP]}>
        <StepGate at={[COPY_STEP]} otherwise={block}>
          <Travel from={{ x: chip.x, y: chip.y }} to={row} delay={900 + index * COPY_STAGGER_MS}>
            {block}
          </Travel>
        </StepGate>
      </Part>
    );
  });
};

const Conflict = ({ layout }: { layout: Layout['install'] }) => (
  <Part steps={[CONFLICT_STEP]} until={FINISH_STEP}>
    <Added step={CONFLICT_STEP} box={layout.outline}>
      <rect
        {...layout.outline}
        rx='16'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeDasharray='2 5'
        className='fill-coral/6 stroke-coral'
      />
      <FigureText x={layout.outline.x + 20} y={layout.outline.y + 28} kind='path'>
        {INIT}
      </FigureText>
      <StepGate
        from={SETTLE_STEP}
        otherwise={<FolderRow {...layout.rows[NEEDED]!} {...CONFLICT[NEEDED]!} delay={200} />}
      >
        <FolderRow {...layout.rows[NEEDED]!} {...CONFLICT[NEEDED]!} state='struck' />
      </StepGate>
      <FolderRow {...layout.rows[BACKUP]!} {...CONFLICT[BACKUP]!} delay={350} />
    </Added>
  </Part>
);

const Templates = ({ layout }: { layout: Layout }) => (
  <>
    <OwnerOutline
      {...layout.files.templates.outline}
      owner='project'
      label='templates'
      delay={TEMPLATES_AFTER_MS}
      steps={[FINISH_STEP]}
    />
    {TEMPLATES.map(({ name, owner }, index) => (
      <Block
        key={name}
        {...layout.files.templates.rows[index]!}
        name={name}
        owner={owner}
        delay={TEMPLATES_AFTER_MS + 200 + index * 140}
        steps={[FINISH_STEP]}
      />
    ))}
    <Block {...layout.files.record} name={RECORD} owner='engine' delay={TRAVEL_MS + 500} steps={[FINISH_STEP]} />
    <Block {...layout.files.init} name={INIT} owner='engine' delay={300} steps={[FINISH_STEP]} />
  </>
);

const drawingOf = (layout: Layout) => {
  const existing = blockBox(layout.files.existing);

  return (
    <>
      <Pool cx={layout.chat.box.x + 150} cy={layout.chat.box.y + 160} r={210} colour='mint' />
      <Pool cx={layout.files.project.x + 280} cy={layout.files.project.y + 200} r={270} colour='cyan' />
      <AgentChat layout={layout.chat} entries={PLACING_CHAT} earlier={FIRST_MESSAGE} />
      <Place {...layout.files.project} name={PROJECT} delay={100} steps={[PROJECT_STEP]} />
      <Block {...layout.files.existing} name={EXISTING} owner='project' delay={400} steps={[PROJECT_STEP]} />
      <FolderCard {...layout.files.rusu} name={RUSU} delay={500} steps={[COPY_STEP]} />
      <CopiedFiles layout={layout} />
      <Conflict layout={layout.install} />
      <Templates layout={layout} />
      <OnArrival actor={AGENT} stop={AT_INIT}>
        <Flash {...entryBox(layout, INIT_ENTRY)} corner={14} />
      </OnArrival>
      <Part steps={[CONFLICT_STEP]} until={FINISH_STEP}>
        <OnArrival actor={AGENT} stop={AT_INSTALL}>
          <Flash {...existing} corner={BLOCK_CORNER + 3} />
          {layout.install.rows.map((row, index) => (
            <ReadSweep key={CONFLICT[index]!.name} {...row} height={ROW_HEIGHT} corner={12} delay={index * 350} />
          ))}
        </OnArrival>
      </Part>
      <OnArrival actor={AGENT} stop={AT_EXISTING}>
        <Flash {...existing} corner={BLOCK_CORNER + 3} />
        <PopCheck {...markOf(existing)} delay={500} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_FINISH}>
        <Flash {...entryBox(layout, FINISH_ENTRY)} corner={14} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={AT_TEMPLATES}>
        {layout.files.templates.rows.map((row, index) => (
          <ReadSweep key={TEMPLATES[index]!.name} {...blockBox(row)} corner={BLOCK_CORNER} delay={index * 250} />
        ))}
      </OnArrival>
      <Actor id={AGENT} route={agentRoute(layout)} stepStops={STEP_STOPS} names={['a7f2']} />
    </>
  );
};

export const EverythingIsPlaced = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

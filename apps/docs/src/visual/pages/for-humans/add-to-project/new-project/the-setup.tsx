import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, ReadSweep } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Owner } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestCycle } from '@/figure/player/rest-loop';
import { ChangingNote, StepNote } from '@/visual/pages/for-humans/add-to-project/source-and-project';
import { Added } from '@/visual/pages/for-humans/added';
import type { Box } from '@/visual/pages/for-humans/parts';

type FileId = 'prompt' | 'plans' | 'conventions' | 'project' | 'user';

type SetupFile = { id: FileId; name: string; owner: Owner; before?: string; after?: string; changeAt?: number };

type Topic = { step: number; caps: string; lines: SheetLine[] };

type Layout = {
  width: number;
  height: number;
  folder: Box;
  rows: { x: number; y: number; width: number; noteInset: number };
  user: Point;
  card: { x: number; y: number; width: number };
  stopped: Point;
  agent: { from: Point; x: number; exit: Point };
};

const LABEL =
  'The setup. The folder _rusu/ holds the prompt set-up-rusu.md and blank files, and PROJECT.md says the project is not set up. The user says: set up Rusu. Agent a7f2 reads the prompt. It asks about the project, what it is, who it is for and why it exists, and writes the answers in plans/README.md. Then the session stops halfway. The files stay as they are, and PROJECT.md still says not set up. In a new session agent e41b reads that, reads what is written, and goes on. It asks about the work, and writes the conventions and PROJECT.md. It asks about the user, and writes USER.md. Last, PROJECT.md says the project is set up.';

const SUMMARY = 'an agent fills the blank files with the user, and a later session goes on from what is written';

const STEPS: FigureStep[] = [
  { text: 'the files are blank, and PROJECT.md says the project is not set up' },
  { agent: 'a7f2', text: 'reads the prompt that leads the setup' },
  { agent: 'a7f2', text: 'asks about the project, and writes the answers in the root plan' },
  { text: 'the session stops halfway, and what is written stays' },
  { agent: 'e41b', text: 'a new session reads that the project is not set up, and what is already written' },
  { agent: 'e41b', text: 'asks about the work, and writes the conventions and PROJECT.md' },
  { agent: 'e41b', text: 'asks about the user, and writes USER.md' },
  { agent: 'e41b', text: 'PROJECT.md says the project is set up' },
];

const PLACED_STEP = 1;
const PROMPT_STEP = 2;
const PROJECT_STEP = 3;
const STOP_STEP = 4;
const RESUME_STEP = 5;
const WORK_STEP = 6;
const USER_STEP = 7;
const DONE_STEP = 8;

const FIRST_AGENT = 'first';
const NEXT_AGENT = 'next';
const FIRST_STOPS = [ABSENT, 0, 1, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT];
const NEXT_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, 0, 1, 2, 3];

const FILES: SetupFile[] = [
  { id: 'prompt', name: 'prompts/set-up-rusu.md', owner: 'engine' },
  {
    id: 'plans',
    name: 'plans/README.md',
    owner: 'project',
    before: 'blank',
    after: 'the project',
    changeAt: PROJECT_STEP,
  },
  {
    id: 'conventions',
    name: 'conventions/',
    owner: 'project',
    before: 'none yet',
    after: 'for its stack',
    changeAt: WORK_STEP,
  },
  {
    id: 'project',
    name: 'PROJECT.md',
    owner: 'project',
    before: 'not set up',
    after: 'set up',
    changeAt: DONE_STEP,
  },
  { id: 'user', name: 'USER.md', owner: 'user', before: 'blank', after: 'how you work', changeAt: USER_STEP },
];

const TOPICS: Topic[] = [
  {
    step: PROJECT_STEP,
    caps: 'the project',
    lines: [
      { text: 'what is it?', kind: 'rule' },
      { text: 'who is it for?', kind: 'rule' },
      { text: 'why does it exist?', kind: 'rule' },
    ],
  },
  {
    step: WORK_STEP,
    caps: 'the work',
    lines: [
      { text: 'what is it built with?', kind: 'rule' },
      { text: 'how is it checked?', kind: 'rule' },
      { text: 'how does it use git?', kind: 'rule' },
    ],
  },
  {
    step: USER_STEP,
    caps: 'you',
    lines: [
      { text: 'how do you want answers?', kind: 'rule' },
      { text: 'which tools do you use?', kind: 'rule' },
      { text: 'what is on your machine?', kind: 'rule' },
    ],
  },
];

const REQUEST: SheetLine[] = [{ text: 'Set up Rusu', kind: 'quote' }];
const STOPPED = ['the session stops here', 'what is written stays'];
const RESUMED = ['not set up, so it goes on', 'the project is written already'];

const ROW_STEP = 48;
const ROW_CORNER = 12;
const REST_EVERY_MS = 2200;

const WIDE: Layout = {
  width: 940,
  height: 318,
  folder: { x: 330, y: 14, width: 570, height: 290 },
  rows: { x: 346, y: 50, width: 538, noteInset: 300 },
  user: { x: 44, y: 40 },
  card: { x: 20, y: 80, width: 260 },
  stopped: { x: 150, y: 150 },
  agent: { from: { x: 990, y: 120 }, x: 900, exit: { x: 990, y: 260 } },
};

const TALL: Layout = {
  width: 360,
  height: 560,
  folder: { x: 14, y: 6, width: 332, height: 290 },
  rows: { x: 26, y: 42, width: 308, noteInset: 180 },
  user: { x: 30, y: 332 },
  card: { x: 6, y: 366, width: 348 },
  stopped: { x: 180, y: 430 },
  agent: { from: { x: 400, y: 120 }, x: 330, exit: { x: 400, y: 260 } },
};

const rowBox = (layout: Layout, id: FileId): Box => ({
  x: layout.rows.x,
  y: layout.rows.y + FILES.findIndex(file => file.id === id) * ROW_STEP,
  width: layout.rows.width,
  height: ROW_HEIGHT,
});

const besideRow = (layout: Layout, id: FileId): Point => ({
  x: layout.agent.x,
  y: rowBox(layout, id).y + ROW_HEIGHT / 2,
});

const routeOver = (layout: Layout, stops: FileId[]): Route => ({
  from: layout.agent.from,
  legs: stops.map(id => ({ to: besideRow(layout, id), tag: 'left' })),
  exit: layout.agent.exit,
});

const FileRow = ({ file, index, layout }: { file: SetupFile; index: number; layout: Layout }) => {
  const box = rowBox(layout, file.id);

  return (
    <>
      <FolderRow
        x={box.x}
        y={box.y}
        width={box.width}
        name={file.name}
        owner={file.owner}
        delay={250 + index * 120}
        steps={[PLACED_STEP]}
      />
      {file.before && (
        <Part steps={[PLACED_STEP]}>
          <ChangingNote
            at={{ x: layout.rows.x + layout.rows.noteInset, y: box.y + 25 }}
            before={file.before}
            after={file.after}
            changeAt={file.changeAt}
            delay={700}
          />
        </Part>
      )}
    </>
  );
};

const Card = ({ layout, topic }: { layout: Layout; topic: Topic }) => (
  <Part steps={[topic.step]} until={topic.step + 1}>
    <Added
      step={topic.step}
      box={{ ...layout.card, height: sheetHeight({ ...layout.card, isNote: true }, topic.lines) }}
      corner={20}
    >
      <Sheet {...layout.card} owner='agent' caps={topic.caps} lines={topic.lines} delay={200} />
    </Added>
  </Part>
);

const drawingOf = (layout: Layout) => (
  <>
    <Pool
      cx={layout.folder.x + layout.folder.width / 2}
      cy={layout.folder.y + layout.folder.height / 2}
      r={250}
      colour='cyan'
    />
    <FolderCard {...layout.folder} name='_rusu/' delay={100} steps={[PLACED_STEP]}>
      {FILES.map((file, index) => (
        <FileRow key={file.id} file={file} index={index} layout={layout} />
      ))}
    </FolderCard>
    <User {...layout.user} steps={[PROMPT_STEP]} />
    <Part steps={[PROMPT_STEP]}>
      <FigureText x={layout.user.x + 30} y={layout.user.y + 5} kind='name'>
        the user
      </FigureText>
    </Part>
    <Part steps={[PROMPT_STEP]} until={PROJECT_STEP}>
      <Sheet {...layout.card} owner='user' caps='asks' lines={REQUEST} delay={200} />
    </Part>
    {TOPICS.map(topic => (
      <Card key={topic.step} layout={layout} topic={topic} />
    ))}
    <StepNote at={layout.stopped} lines={STOPPED} step={STOP_STEP} />
    <StepNote at={layout.stopped} lines={RESUMED} step={RESUME_STEP} />
    <OnArrival actor={FIRST_AGENT} stop={0}>
      <ReadSweep {...rowBox(layout, 'prompt')} corner={ROW_CORNER} />
    </OnArrival>
    <OnArrival actor={FIRST_AGENT} stop={1}>
      <Flash {...rowBox(layout, 'plans')} corner={ROW_CORNER} />
    </OnArrival>
    <OnArrival actor={NEXT_AGENT} stop={0}>
      <ReadSweep {...rowBox(layout, 'project')} corner={ROW_CORNER} />
      <ReadSweep {...rowBox(layout, 'plans')} corner={ROW_CORNER} delay={700} />
    </OnArrival>
    <OnArrival actor={NEXT_AGENT} stop={1}>
      <Flash {...rowBox(layout, 'conventions')} corner={ROW_CORNER} />
      <Flash {...rowBox(layout, 'project')} corner={ROW_CORNER} />
    </OnArrival>
    <OnArrival actor={NEXT_AGENT} stop={2}>
      <Flash {...rowBox(layout, 'user')} corner={ROW_CORNER} />
    </OnArrival>
    <OnArrival actor={NEXT_AGENT} stop={3}>
      <Flash {...rowBox(layout, 'project')} corner={ROW_CORNER} />
    </OnArrival>
    <Part steps={[DONE_STEP]}>
      <Sheet
        {...layout.card}
        owner='agent'
        caps='written down'
        lines={TOPICS.map(({ caps }) => ({ text: caps, kind: 'rule', state: 'holds' }))}
        delay={300}
      />
    </Part>
    <RestCycle
      everyMs={REST_EVERY_MS}
      items={FILES.map(({ id }) => (
        <ReadSweep key={id} {...rowBox(layout, id)} corner={ROW_CORNER} delay={300} />
      ))}
    />
    <Actor
      id={FIRST_AGENT}
      route={routeOver(layout, ['prompt', 'plans'])}
      stepStops={FIRST_STOPS}
      rest='stay'
      restStop={ABSENT}
      names={['a7f2']}
    />
    <Actor
      id={NEXT_AGENT}
      route={routeOver(layout, ['project', 'conventions', 'user', 'project'])}
      stepStops={NEXT_STOPS}
      rest='stay'
      restStop={ABSENT}
      names={['e41b']}
    />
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

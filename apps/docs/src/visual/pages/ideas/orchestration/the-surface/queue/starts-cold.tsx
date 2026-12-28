import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import {
  agentSpot,
  childRow,
  routeThrough,
  rowBelow,
  rowIn,
  straight,
  workSpot,
} from '@/visual/pages/ideas/orchestration/parts';
import { Bubble, bubbleSize } from '@/visual/pages/ideas/orchestration/the-surface/calendar/agents/talk';

const LABEL =
  'An agent starts cold. In the queue stands: move in on 1 June? With it stand the whole conversation, a file and an attachment. The agent asked: move in on 1 June? You said: yes, but after 14:00. The file is the plan find-a-home.md in move-abroad, and the attachment is a screenshot of the email from the landlord. A new agent picks it up and knows nothing. It reads what was said and opens the plan and the email. Then it goes to move-abroad and reads its Rusu first, as any agent there does. It goes on where the other agent stopped, and writes into the plan: move in on 1 June, 14:00.';

const SUMMARY = 'any agent can go on, because nothing is only in the head of the one that asked';

const WORKER = '5e21';

const STEPS: FigureStep[] = [
  { text: 'the item carries all that was said, a plan file and an attachment' },
  { text: 'a new agent picks it up, and knows nothing' },
  { text: 'reads what was said, and opens the plan and the attachment', agent: WORKER },
  { text: 'reads how the project works, as any agent does', agent: WORKER },
  { text: 'goes on, and writes into the plan what came of it', agent: WORKER },
];

const ITEM_STEP = 1;
const PROJECT_STEP = 4;
const SETTLED_STEP = 5;

const FIRST_ROW = 54;
const ASKED_DROP = 108;
const ANSWERED_DROP = 156;
const CARRIED_DROP = 212;
const ASKED = ['Move in on 1 June?'];
const ANSWERED = ['Yes, but after 14:00.'];

type Layout = {
  width: number;
  height: number;
  queue: Box;
  project: Box;
  goes: Bend;
  pools: PoolSpot[];
};

const QUEUE_HIGH = 316;
const PROJECT_HIGH = 202;

const WIDE: Layout = {
  width: 940,
  height: QUEUE_HIGH + 32,
  queue: { x: 16, y: 16, width: 440, height: QUEUE_HIGH },
  project: { x: 560, y: 73, width: 364, height: PROJECT_HIGH },
  goes: straight({ x: 464, y: 174 }, { x: 552, y: 174 }),
  pools: [
    { at: { x: 240, y: 170 }, r: 260, colour: 'mint' },
    { at: { x: 740, y: 180 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 16 + QUEUE_HIGH + 48 + PROJECT_HIGH + 16,
  queue: { x: 6, y: 16, width: 348, height: QUEUE_HIGH },
  project: { x: 6, y: 16 + QUEUE_HIGH + 48, width: 348, height: PROJECT_HIGH },
  goes: straight({ x: 180, y: 16 + QUEUE_HIGH + 6 }, { x: 180, y: 16 + QUEUE_HIGH + 40 }),
  pools: [
    { at: { x: 180, y: 170 }, r: 230, colour: 'mint' },
    { at: { x: 180, y: 470 }, r: 210, colour: 'cyan' },
  ],
};

const drawingOf = ({ queue, project, goes, pools }: Layout) => {
  const item = rowIn(queue, FIRST_ROW);
  const plan = rowIn(queue, CARRIED_DROP);
  const email = rowBelow(plan, 1);
  const rules = rowIn(project, FIRST_ROW);
  const planThere = rowBelow(rules, 1);
  const answered = bubbleSize(ANSWERED);
  const said = { x: item.x + item.width - answered.width, y: queue.y + ANSWERED_DROP };

  return (
    <>
      <Pools pools={pools} />
      <Place {...queue} name='queue' steps={[ITEM_STEP]} />
      <FolderRow
        {...item}
        name='move in on 1 June?'
        owner='user'
        nameKind='thing'
        note='move-abroad/'
        delay={200}
        steps={[ITEM_STEP]}
      />
      <Part steps={[ITEM_STEP]}>
        <Bubble
          box={{ x: item.x, y: queue.y + ASKED_DROP, ...bubbleSize(ASKED) }}
          by='agent'
          lines={ASKED}
          delay={500}
        />
        <Bubble box={{ ...said, ...answered }} by='user' lines={ANSWERED} delay={750} />
      </Part>
      <FolderRow {...email} name='landlord.png' owner='user' note='attached' delay={1150} steps={[ITEM_STEP]} />
      <FolderRow {...plan} name='find-a-home.md' owner='project' delay={1000} steps={[ITEM_STEP]} />
      <Place {...project} name='move-abroad/' steps={[PROJECT_STEP]} />
      <Flow {...goes} owner='agent' steps={[PROJECT_STEP]} />
      <FolderRow {...rules} name='_rusu/' owner='engine' delay={200} steps={[PROJECT_STEP]} />
      <FolderRow {...planThere} name='find-a-home.md' owner='project' delay={350} steps={[PROJECT_STEP]} />
      <FolderRow
        {...childRow(planThere, 1)}
        name='move in on 1 June, 14:00'
        owner='user'
        nameKind='thing'
        delay={900}
        steps={[SETTLED_STEP]}
      />
      <Actor
        id={WORKER}
        route={routeThrough({ x: queue.x + queue.width / 2, y: queue.y + 24 }, [
          agentSpot(queue),
          { x: item.x + item.width - 26, y: queue.y + ASKED_DROP + 20 },
          workSpot(plan),
          workSpot(email),
          workSpot(rules),
          workSpot(planThere),
        ])}
        stepStops={[ABSENT, 0, 3, 4, 5]}
        rest='stay'
        restStop={5}
        names={[WORKER]}
        delay={0}
      />
    </>
  );
};

export const StartsCold = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

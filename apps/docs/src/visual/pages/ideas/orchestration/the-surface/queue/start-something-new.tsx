import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Choice } from '@/figure/drawings/choice';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import {
  type Box,
  USER_LABEL,
  agentSpot,
  routeThrough,
  rowIn,
  stopsFrom,
  straight,
  workSpot,
} from '@/visual/pages/ideas/orchestration/parts';
import { PressButton } from '@/visual/pages/ideas/orchestration/press-button';

const LABEL =
  'You start something new. The user presses New in the queue, and writes: switch databases? An agent picks it up and works it out in the shop, in the plan switch-databases.md. It leaves the queue and comes back to the user in the list called questions, with yes recommended. The user answers yes, and the answer goes into the queue. The agent settles the plan in the shop, and nothing is left in the queue.';

const SUMMARY = 'a new thought goes the same way as an answer';

const WORKER = '3c9e';

const STEPS: FigureStep[] = [
  { text: 'you press New, and write what is on your mind' },
  { text: 'picks it up, and works it out in the project it belongs to', agent: WORKER },
  { text: 'it comes back as a question, with what is recommended' },
  { text: 'your answer goes into the queue too' },
  { text: 'settles the plan, and the queue is empty', agent: WORKER },
];

const NEW_STEP = 1;
const WORK_STEP = 2;
const ASKED_STEP = 3;
const ANSWER_STEP = 4;
const SETTLED_STEP = 5;

const FIRST_ROW = 60;
const NOTE_DROP = 67;
const NOTE_INSET = 30;
const THOUGHT = 'switch databases?';
const PLAN = 'switch-databases.md';
const BUTTON_WIDTH = 70;

type Layout = {
  width: number;
  height: number;
  user: Point;
  questions: Box;
  queue: Box;
  shop: Box;
  starts: Bend;
  returns: Bend;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 340,
  user: { x: 46, y: 160 },
  questions: { x: 94, y: 16, width: 380, height: 146 },
  queue: { x: 94, y: 178, width: 380, height: 146 },
  shop: { x: 592, y: 106, width: 332, height: 124 },
  starts: straight({ x: 482, y: 254 }, { x: 584, y: 196 }),
  returns: straight({ x: 584, y: 140 }, { x: 482, y: 88 }),
  pools: [
    { at: { x: 280, y: 170 }, r: 260, colour: 'mint' },
    { at: { x: 760, y: 170 }, r: 230, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 590,
  user: { x: 180, y: 34 },
  questions: { x: 40, y: 96, width: 314, height: 146 },
  queue: { x: 40, y: 254, width: 314, height: 146 },
  shop: { x: 40, y: 450, width: 314, height: 124 },
  starts: straight({ x: 197, y: 406 }, { x: 197, y: 442 }),
  returns: { from: { x: 32, y: 500 }, to: { x: 32, y: 180 }, via: { x: -2, y: 340 } },
  pools: [
    { at: { x: 180, y: 220 }, r: 230, colour: 'mint' },
    { at: { x: 180, y: 500 }, r: 200, colour: 'cyan' },
  ],
};

const drawingOf = ({ user, questions, queue, shop, starts, returns, pools }: Layout) => {
  const asked = rowIn(questions, FIRST_ROW);
  const queued = rowIn(queue, FIRST_ROW);
  const plan = rowIn(shop, FIRST_ROW);
  const thought = <FolderRow {...queued} name={THOUGHT} owner='user' nameKind='thing' />;

  return (
    <>
      <Pools pools={pools} />
      <Place {...questions} name='questions' steps={[NEW_STEP]} />
      <Place {...queue} name='queue' steps={[NEW_STEP]} />
      <User {...user} label={USER_LABEL} steps={[NEW_STEP]} />
      <PressButton
        x={queue.x + queue.width - BUTTON_WIDTH - 16}
        y={queue.y + 10}
        width={BUTTON_WIDTH}
        text='New'
        pressedAt={NEW_STEP}
        steps={[NEW_STEP]}
      />
      <Part steps={[NEW_STEP, WORK_STEP]} until={ASKED_STEP}>
        <StepGate at={[NEW_STEP]} otherwise={thought}>
          <Travel from={user} to={queued} delay={900}>
            {thought}
          </Travel>
        </StepGate>
      </Part>
      <Place {...shop} name='shop/' steps={[WORK_STEP]} />
      <Flow {...starts} owner='agent' steps={[WORK_STEP]} />
      <Part steps={[WORK_STEP, SETTLED_STEP]}>
        <StepGate from={SETTLED_STEP} otherwise={<FolderRow {...plan} name={PLAN} owner='project' delay={600} />}>
          <FolderRow {...plan} name={PLAN} owner='project' state='holds' />
        </StepGate>
      </Part>
      <Flow {...returns} owner='agent' steps={[ASKED_STEP]} />
      <Part steps={[ASKED_STEP]} until={ANSWER_STEP}>
        <Travel from={queued} to={asked} delay={300}>
          <FolderRow {...asked} name={THOUGHT} owner='agent' nameKind='thing' note='shop/' />
        </Travel>
        <FigureText x={asked.x + NOTE_INSET} y={asked.y + NOTE_DROP} kind='note' delay={1500}>
          recommended
        </FigureText>
        <Choice x={asked.x + asked.width - 92} y={asked.y + 46} delay={1500} />
      </Part>
      <Part steps={[ANSWER_STEP]} until={SETTLED_STEP}>
        <Travel from={asked} to={queued} delay={300}>
          {thought}
        </Travel>
        <FigureText x={queued.x + NOTE_INSET} y={queued.y + NOTE_DROP} kind='note' delay={1500}>
          yes
        </FigureText>
      </Part>
      <Actor
        id={WORKER}
        route={routeThrough(workSpot(queued), [agentSpot(shop)])}
        stepStops={stopsFrom(STEPS.length, WORK_STEP)}
        rest='stay'
        restStop={0}
        names={[WORKER]}
        delay={0}
      />
    </>
  );
};

export const StartSomethingNew = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

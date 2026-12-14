import { Actor } from '@/figure/actor';
import { ArrivalNote, OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { OnStep } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import {
  PlansBeside,
  type TreeStates,
  capsuleIn,
} from '@/visual/pages/how-rusu-works/maintaining-it/keeping-the-plans-true/memory/plans-beside';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, type Row, blockBox, markOf } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'Handed to a subagent. The agent a7f2 works on refunds, a plan in the plan folders. Beside them stand the instructions of the project as building blocks: USER.md of the user, PROJECT.md and testing.md of the project, and the Rusu engine with recursive planning and SELF_MAINTENANCE.md. The user says something that holds beyond this session: refunds are tested with the test card. The agent does not change the instructions itself. It spawns a subagent, tells it what it saw, and goes on with refunds. The subagent reads SELF_MAINTENANCE.md, and brings testing.md up to date. The agent keeps its own plan true itself, because the plan folders are never part of self-maintenance. Again and again a new subagent is spawned, for something the user said, for work that changed how work is done, or for something false the agent read.';

const SUMMARY = 'an agent hands the upkeep of the instructions to a subagent, and goes on with its task';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'works on refunds, beside the plan folders and the instructions' },
  { text: 'the user said something that holds beyond this session' },
  { agent: 'a7f2', text: 'spawned a subagent, and told it what it saw' },
  { agent: 'a7f2', text: 'went on with refunds, while the subagent read SELF_MAINTENANCE.md' },
  { text: 'the subagent brought testing.md up to date, and left' },
  { agent: 'a7f2', text: 'kept its own plan true itself, apart from self-maintenance' },
];

const WORK_STEP = 1;
const SAID_STEP = 2;
const SPAWN_STEP = 3;
const ON_STEP = 4;
const UPDATED_STEP = 5;
const OWN_PLAN_STEP = 6;

const WORKER = 'worker';
const KEEPER = 'keeper';
const AT_WORK = 0;
const SPAWNED = 0;
const AT_MANUAL = 1;
const AT_TESTING = 2;

const stopsOf = (stops: Record<number, number>): number[] => STEPS.map((_, index) => stops[index + 1] ?? ABSENT);

const WORKER_STOPS = stopsOf(Object.fromEntries(STEPS.map((_, index) => [index + 1, AT_WORK])));
const KEEPER_STOPS = stopsOf({ [SPAWN_STEP]: SPAWNED, [ON_STEP]: AT_MANUAL, [UPDATED_STEP]: AT_TESTING });

const IN_PROGRESS: TreeStates = {
  root: 'started',
  website: 'started',
  payments: 'started',
  signIn: 'done',
  account: 'started',
  refunds: 'started',
};

const SAID = '“refunds are tested with the test card”';

const MOMENTS = ['the user: “use the test card”', 'my work changed how we test', 'testing.md says something false'];

const NOTE_HEIGHT = 66;
const NOTE_TEXT = { x: 30, y: 46 };

type Layout = {
  width: number;
  height: number;
  user: Point;
  said: Row;
  outline: Box;
  brief: Row;
  stack: {
    user: Box;
    userFile: Row;
    project: Box;
    manual: Row;
    testing: Row;
    engine: Box;
    planning: Row;
    upkeep: Row;
  };
  worker: Route;
  keeper: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 396,
  user: { x: 40, y: 54 },
  said: { x: 74, y: 22, width: 330 },
  outline: { x: 14, y: 116, width: 316, height: 186 },
  brief: { x: 378, y: 314, width: 262 },
  stack: {
    user: { x: 560, y: 30, width: 366, height: 56 },
    userFile: { x: 568, y: 40, width: 150 },
    project: { x: 560, y: 120, width: 366, height: 56 },
    manual: { x: 568, y: 130, width: 150 },
    testing: { x: 726, y: 130, width: 192 },
    engine: { x: 560, y: 210, width: 366, height: 56 },
    planning: { x: 568, y: 220, width: 156 },
    upkeep: { x: 732, y: 220, width: 186 },
  },
  worker: {
    from: { x: 350, y: 440 },
    legs: [{ to: { x: 350, y: 273 }, via: { x: 380, y: 360 }, tag: 'above' }],
  },
  keeper: {
    from: { x: 350, y: 273 },
    legs: [
      { to: { x: 412, y: 296 }, tag: 'above' },
      { to: { x: 825, y: 290 }, via: { x: 620, y: 320 }, tag: 'left' },
      { to: { x: 825, y: 193 }, via: { x: 934, y: 244 }, tag: 'left' },
    ],
    exit: { x: 980, y: 110 },
    exitVia: { x: 940, y: 190 },
  },
  pools: [
    { at: { x: 170, y: 210 }, r: 200, colour: 'cyan' },
    { at: { x: 740, y: 160 }, r: 260, colour: 'blue' },
    { at: { x: 480, y: 300 }, r: 180, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 724,
  user: { x: 30, y: 50 },
  said: { x: 60, y: 18, width: 294 },
  outline: { x: 6, y: 110, width: 348, height: 186 },
  brief: { x: 14, y: 318, width: 238 },
  stack: {
    user: { x: 6, y: 414, width: 348, height: 56 },
    userFile: { x: 14, y: 424, width: 150 },
    project: { x: 6, y: 500, width: 348, height: 56 },
    manual: { x: 14, y: 510, width: 150 },
    testing: { x: 172, y: 510, width: 174 },
    engine: { x: 6, y: 586, width: 348, height: 100 },
    planning: { x: 14, y: 596, width: 332 },
    upkeep: { x: 14, y: 640, width: 332 },
  },
  worker: {
    from: { x: 420, y: 330 },
    legs: [{ to: { x: 274, y: 312 }, via: { x: 360, y: 340 }, tag: 'right' }],
  },
  keeper: {
    from: { x: 274, y: 312 },
    legs: [
      { to: { x: 296, y: 370 }, tag: 'right' },
      { to: { x: 180, y: 704 }, via: { x: 372, y: 560 }, tag: 'right' },
      { to: { x: 260, y: 571 }, via: { x: 30, y: 580 }, tag: 'right' },
    ],
    exit: { x: 420, y: 520 },
    exitVia: { x: 360, y: 540 },
  },
  pools: [
    { at: { x: 180, y: 200 }, r: 190, colour: 'cyan' },
    { at: { x: 180, y: 560 }, r: 220, colour: 'blue' },
  ],
};

interface StackProps {
  stack: Layout['stack'];
}

const Stack = ({ stack }: StackProps) => (
  <Part steps={[WORK_STEP]}>
    <OwnerOutline {...stack.user} owner='user' label='user' delay={100} />
    <Block {...stack.userFile} name='USER.md' owner='user' delay={250} />
    <OwnerOutline {...stack.project} owner='project' label='project' delay={150} />
    <Block {...stack.manual} name='PROJECT.md' owner='project' delay={300} />
    <Block {...stack.testing} name='testing.md' owner='project' delay={350} />
    <OwnerOutline {...stack.engine} owner='engine' label='Rusu engine' delay={200} />
    <Block {...stack.planning} name='recursive planning' nameKind='thing' owner='engine' delay={350} />
    <Block {...stack.upkeep} name='SELF_MAINTENANCE.md' owner='engine' delay={400} />
  </Part>
);

const drawingOf = (layout: Layout) => {
  const { stack } = layout;
  const refunds = capsuleIn(layout.outline, 'refunds');
  const testing = blockBox(stack.testing);
  const briefBox = { ...layout.brief, height: NOTE_HEIGHT };
  const saidBox = { ...layout.said, height: NOTE_HEIGHT };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <PlansBeside outline={layout.outline} states={IN_PROGRESS} steps={[WORK_STEP]} />
      <Stack stack={stack} />
      <Part steps={[SAID_STEP]}>
        <User {...layout.user} delay={100} />
        <Added step={SAID_STEP} box={saidBox} corner={20}>
          <Sheet {...saidBox} owner='user' caps='the user' lines={[{ text: SAID, kind: 'quote' }]} delay={200} />
        </Added>
      </Part>
      <Part steps={[SPAWN_STEP]}>
        <Added step={SPAWN_STEP} box={briefBox} corner={20}>
          <Sheet {...briefBox} owner='agent' caps='what it saw' delay={200}>
            <text
              x={briefBox.x + NOTE_TEXT.x}
              y={briefBox.y + NOTE_TEXT.y}
              className='fill-ink/80 font-text text-[14px] font-medium'
            >
              <ArrivalNote actor={KEEPER} stop={SPAWNED} items={MOMENTS} />
            </text>
          </Sheet>
        </Added>
      </Part>
      <OnStep at={[ON_STEP]}>
        <Flash {...refunds} corner={15} />
      </OnStep>
      <OnStep at={[OWN_PLAN_STEP]}>
        <WriteMark {...refunds} check={{ x: refunds.x + refunds.width + 4, y: refunds.y - 2 }} />
      </OnStep>
      <OnArrival actor={KEEPER} stop={AT_MANUAL}>
        <ReadSweep {...blockBox(stack.upkeep)} corner={10} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={AT_TESTING}>
        <WriteMark {...testing} check={markOf(testing)} />
      </OnArrival>
      <Actor
        id={WORKER}
        route={layout.worker}
        stepStops={WORKER_STOPS}
        rest='stay'
        restStop={AT_WORK}
        names={['a7f2']}
      />
      <Actor
        id={KEEPER}
        route={layout.keeper}
        stepStops={KEEPER_STOPS}
        names={['8c21', '4fa0', 'e7b3']}
        size='subagent'
      />
    </>
  );
};

export const HandedToASubagent = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

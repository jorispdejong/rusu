import type { ReactNode } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip, chipWidth as commandWidth } from '@/figure/command-chip';
import { PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Mark } from '@/figure/flip';
import { Commit, HoldsRing, type LabelSide, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import { PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Merge, TRAVEL_MS, Travel } from '@/figure/travel';
import {
  type ExampleLeaf,
  type ExamplePlanId,
  ExampleWork,
  type ExampleWorkLayout,
  exampleLabel,
  examplePlan,
} from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox, markOf, openPlan } from '@/visual/pages/how-rusu-works/parts';
import { CHIP_HEIGHT, WorkChip } from '@/visual/pages/how-rusu-works/work-group';

const LABEL =
  'Several agents share one project and one history. The project holds a website with sign-in and account, and payments with refunds, and its plan folders mirror it. Agent a7f2 works on account and agent 3c9e on refunds, at the same time, in the same project. a7f2 commits only the paths it names, account and its plan, so the work of 3c9e stays where it is. No agent restores the project, because that would undo the work of 3c9e, which it cannot see. 3c9e then commits refunds and its plan the same way. On a branch, agent e41b also changed refunds, and stamped last. When it merges the branch, the plan of refunds conflicts. e41b rewrites the plan so it holds with both changes, and merges with a merge commit, which keeps every commit of the branch, so the stamp still points at a commit that exists. Agent after agent does the same.';

const SUMMARY = 'several agents share one project and one history, and none of them loses the work of another';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history they share' },
  { text: 'two agents work at once: a7f2 on account, 3c9e on refunds' },
  { agent: 'a7f2', text: 'commits only the paths it names: account and its plan' },
  { text: 'refunds of 3c9e stays as it is: no agent restores the project' },
  { agent: '3c9e', text: 'commits refunds and its plan the same way' },
  { agent: 'e41b', text: 'changed refunds on a branch, and stamped last' },
  { agent: 'e41b', text: 'merges the branch, and the plan of refunds conflicts' },
  { agent: 'e41b', text: 'rewrites the plan, so it holds with both changes' },
  { agent: 'e41b', text: 'commits the merge: every commit stays, and the stamp holds' },
];

const PROJECT_STEP = 1;
const WORK_STEP = 2;
const NAMED_STEP = 3;
const KEPT_STEP = 4;
const SECOND_STEP = 5;
const BRANCH_STEP = 6;
const CONFLICT_STEP = 7;
const REWRITE_STEP = 8;
const MERGE_STEP = 9;

const WORK_STOP = 0;
const COMMIT_STOP = 1;

const STAMP_STOP = 0;
const PLAN_STOP = 1;
const MERGE_STOP = 2;

const BEFORE_BRANCH = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT];

type WorkedLeaf = Extract<ExampleLeaf, 'account' | 'refunds'>;

type Worker = { id: string; leaf: WorkedLeaf; names: string[]; stops: number[]; commitStep: number };

const stopsCommittingAt = (step: number): number[] =>
  STEPS.map((_, index) => (index + 1 < WORK_STEP ? ABSENT : index + 1 < step ? WORK_STOP : COMMIT_STOP));

const WORKERS: Worker[] = [
  {
    id: 'account-agent',
    leaf: 'account',
    names: ['a7f2', 'd36a', '51fa'],
    stops: stopsCommittingAt(NAMED_STEP),
    commitStep: NAMED_STEP,
  },
  {
    id: 'refunds-agent',
    leaf: 'refunds',
    names: ['3c9e', '0e8c', 'c2d7'],
    stops: stopsCommittingAt(SECOND_STEP),
    commitStep: SECOND_STEP,
  },
];

const MERGER = 'merging-agent';
const MERGER_NAMES = ['e41b', '8f13', 'b6a0'];
const MERGER_STOPS = [...BEFORE_BRANCH, STAMP_STOP, PLAN_STOP, PLAN_STOP, MERGE_STOP];

const STRIKE_ROOM = 10;
const CHIP_FADE = 0.55;
const CARRY_LEAVES_MS = 240;
const BEAD_AFTER_MS = TRAVEL_MS + 150;
const CONFLICT_GAP = 5;
const MERGE_SPREAD = { x: 46, y: 0 };

type Bead = { at: Point; side: LabelSide };

type Layout = {
  width: number;
  height: number;
  project: Box;
  work: ExampleWorkLayout;
  restore: Point;
  outline: Box;
  tree: Record<ExamplePlanId, Point>;
  main: string;
  mainLabel: Point;
  branch: string;
  branchLabel: Point;
  beads: { account: Bead; refunds: Bead; branchWork: Bead; stamp: Bead; merge: Bead };
  workers: Record<WorkedLeaf, Route>;
  merger: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 400,
  project: { x: 20, y: 30, width: 380, height: 180 },
  work: {
    groups: {
      website: { x: 36, y: 80, width: 348, height: 44 },
      payments: { x: 36, y: 136, width: 348, height: 44 },
    },
    chips: { signIn: { x: 118, y: 87 }, account: { x: 205, y: 87 }, refunds: { x: 126, y: 143 } },
  },
  restore: { x: 226, y: 35 },
  outline: { x: 440, y: 30, width: 480, height: 180 },
  tree: {
    root: { x: 680, y: 48 },
    website: { x: 590, y: 106 },
    payments: { x: 790, y: 106 },
    signIn: { x: 540, y: 164 },
    account: { x: 640, y: 164 },
    refunds: { x: 790, y: 164 },
  },
  main: 'M 30 262 H 910',
  mainLabel: { x: 30, y: 244 },
  branch: 'M 120 262 C 170 262, 160 330, 210 330 H 650 C 700 330, 690 262, 740 262',
  branchLabel: { x: 214, y: 356 },
  beads: {
    account: { at: { x: 300, y: 262 }, side: 'below' },
    refunds: { at: { x: 420, y: 262 }, side: 'below' },
    branchWork: { at: { x: 480, y: 330 }, side: 'below' },
    stamp: { at: { x: 600, y: 330 }, side: 'below' },
    merge: { at: { x: 740, y: 262 }, side: 'below' },
  },
  workers: {
    account: {
      from: { x: -40, y: 102 },
      legs: [
        { to: { x: 316, y: 102 }, via: { x: 150, y: 20 } },
        { to: { x: 300, y: 226 }, via: { x: 330, y: 170 } },
      ],
      exit: { x: -40, y: 236 },
    },
    refunds: {
      from: { x: -40, y: 158 },
      legs: [
        { to: { x: 237, y: 158 }, via: { x: 100, y: 196 } },
        { to: { x: 420, y: 226 }, via: { x: 330, y: 230 } },
      ],
      exit: { x: -40, y: 300 },
      exitVia: { x: 200, y: 296 },
    },
  },
  merger: {
    from: { x: 600, y: 440 },
    legs: [
      { to: { x: 600, y: 296 } },
      { to: { x: 850, y: 179 }, via: { x: 860, y: 260 } },
      { to: { x: 780, y: 226 }, tag: 'right' },
    ],
    exit: { x: 980, y: 300 },
  },
  pools: [
    { at: { x: 210, y: 120 }, r: 200, colour: 'cyan' },
    { at: { x: 680, y: 120 }, r: 240, colour: 'mint' },
    { at: { x: 470, y: 300 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 610,
  project: { x: 6, y: 6, width: 348, height: 170 },
  work: {
    groups: {
      website: { x: 16, y: 54, width: 328, height: 44 },
      payments: { x: 16, y: 110, width: 328, height: 44 },
    },
    chips: { signIn: { x: 108, y: 61 }, account: { x: 195, y: 61 }, refunds: { x: 116, y: 117 } },
  },
  restore: { x: 176, y: 11 },
  outline: { x: 16, y: 200, width: 328, height: 196 },
  tree: {
    root: { x: 180, y: 220 },
    website: { x: 130, y: 280 },
    payments: { x: 274, y: 280 },
    signIn: { x: 82, y: 344 },
    account: { x: 178, y: 344 },
    refunds: { x: 274, y: 344 },
  },
  main: 'M 20 452 H 340',
  mainLabel: { x: 20, y: 434 },
  branch: 'M 46 452 C 76 452, 66 540, 96 540 H 250 C 280 540, 270 452, 300 452',
  branchLabel: { x: 24, y: 590 },
  beads: {
    account: { at: { x: 110, y: 452 }, side: 'below' },
    refunds: { at: { x: 190, y: 452 }, side: 'below' },
    branchWork: { at: { x: 140, y: 540 }, side: 'below' },
    stamp: { at: { x: 220, y: 540 }, side: 'below' },
    merge: { at: { x: 300, y: 452 }, side: 'above' },
  },
  workers: {
    account: {
      from: { x: 400, y: 76 },
      legs: [
        { to: { x: 306, y: 76 }, tag: 'below' },
        { to: { x: 110, y: 418 }, via: { x: 0, y: 300 }, tag: 'left' },
      ],
      exit: { x: -40, y: 418 },
    },
    refunds: {
      from: { x: 400, y: 132 },
      legs: [
        { to: { x: 227, y: 132 }, tag: 'below' },
        { to: { x: 190, y: 418 }, via: { x: 0, y: 330 }, tag: 'right' },
      ],
      exit: { x: -40, y: 470 },
    },
  },
  merger: {
    from: { x: 400, y: 620 },
    legs: [
      { to: { x: 260, y: 506 }, tag: 'right' },
      { to: { x: 274, y: 390 }, via: { x: 350, y: 440 }, tag: 'right' },
      { to: { x: 330, y: 486 }, tag: 'below' },
    ],
    exit: { x: 400, y: 560 },
  },
  pools: [
    { at: { x: 180, y: 90 }, r: 180, colour: 'cyan' },
    { at: { x: 180, y: 300 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 500 }, r: 200, colour: 'cyan', strength: 0.6 },
  ],
};

const capsuleOf = (layout: Layout, id: ExamplePlanId): Box =>
  capsuleBox({ ...layout.tree[id], label: exampleLabel(id) });

const EditDot = ({ x, y }: Point) => (
  <g aria-hidden='true'>
    <circle
      cx={x}
      cy={y}
      r='9'
      fill='none'
      strokeWidth='1.5'
      data-alive=''
      className='origin-center animate-[figure-ping_2.2s_ease-out_infinite] stroke-coral [transform-box:fill-box]'
    />
    <circle cx={x} cy={y} r='5.5' className='fill-coral' />
  </g>
);

interface CarryProps {
  from: Point;
  to: Point;
  children: ReactNode;
}

const Carry = ({ from, to, children }: CarryProps) => (
  <Travel from={from} to={to}>
    <g data-act='' style={{ animation: `figure-gone ${CARRY_LEAVES_MS}ms ease-in ${TRAVEL_MS + 120}ms both` }}>
      {children}
    </g>
  </Travel>
);

interface StruckCommandProps {
  at: Point;
  command: string;
}

const StruckCommand = ({ at, command }: StruckCommandProps) => {
  const width = commandWidth(command);
  const middle = at.y + 20;

  return (
    <g>
      <g opacity={CHIP_FADE}>
        <CommandChip x={at.x} y={at.y} command={command} />
      </g>
      <line
        x1={at.x - STRIKE_ROOM / 2}
        y1={middle}
        x2={at.x + width + STRIKE_ROOM / 2}
        y2={middle}
        strokeWidth='2.5'
        strokeLinecap='round'
        className='stroke-ink/70'
      />
    </g>
  );
};

const ConflictRing = ({ box }: { box: Box }) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: 'figure-pop 600ms var(--ease-spring) both' }}
  >
    <rect
      x={box.x - CONFLICT_GAP}
      y={box.y - CONFLICT_GAP}
      width={box.width + CONFLICT_GAP * 2}
      height={box.height + CONFLICT_GAP * 2}
      rx={box.height / 2 + CONFLICT_GAP}
      fill='none'
      strokeWidth='1.8'
      strokeDasharray='4 5'
      className='stroke-coral'
    />
    <Mark {...markOf(box)} kind='stale' />
  </g>
);

const beadOf = (bead: Bead, label: string, kind: 'work' | 'stamp' | 'merge', delay: number, steps?: number[]) => (
  <Commit x={bead.at.x} y={bead.at.y} kind={kind} label={label} side={bead.side} delay={delay} steps={steps} />
);

const workerParts = (layout: Layout) =>
  WORKERS.map(worker => {
    const chip = layout.work.chips[worker.leaf];
    const chipAt = chipBox(chip, exampleLabel(worker.leaf));
    const capsule = capsuleOf(layout, worker.leaf);
    const bead = layout.beads[worker.leaf].at;
    const planAt = layout.tree[worker.leaf];
    const plan = openPlan(`${worker.id}-carried`, exampleLabel(worker.leaf), { x: bead.x, y: bead.y - 15 });
    const landed = { x: bead.x - chipAt.width / 2, y: bead.y - CHIP_HEIGHT / 2 };

    return (
      <g key={worker.id}>
        <Part steps={[WORK_STEP]} until={worker.commitStep}>
          <EditDot {...markOf(chipAt)} />
          <EditDot {...markOf(capsule)} />
        </Part>
        <Part steps={[worker.commitStep]}>
          {beadOf(layout.beads[worker.leaf], exampleLabel(worker.leaf), 'work', BEAD_AFTER_MS)}
          <OnArrival actor={worker.id} stop={COMMIT_STOP}>
            <Carry from={chip} to={landed}>
              <WorkChip {...landed} name={exampleLabel(worker.leaf)} />
            </Carry>
            <Carry from={planAt} to={{ x: plan.x, y: plan.y }}>
              <PlanTree plans={[plan]} />
            </Carry>
          </OnArrival>
        </Part>
      </g>
    );
  });

const drawingOf = (layout: Layout) => {
  const plan = (id: ExamplePlanId) => examplePlan(id, layout.tree);
  const refunds = capsuleOf(layout, 'refunds');
  const { beads } = layout;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      <ExampleWork layout={layout.work} groupSteps={[PROJECT_STEP]} leafSteps={[PROJECT_STEP]} delay={250} />
      <OwnerOutline {...layout.outline} owner='plans' label='plan folders' delay={150} steps={[PROJECT_STEP]} />
      <PlanTree
        plans={[plan('root'), plan('website'), plan('payments'), plan('signIn'), plan('account'), plan('refunds')]}
        delay={350}
        steps={[PROJECT_STEP]}
      />
      <Rail d={layout.main} comets={1} periodMs={7000} delay={300} steps={[PROJECT_STEP]} />
      <Part steps={[PROJECT_STEP]}>
        <FigureText x={layout.mainLabel.x} y={layout.mainLabel.y} kind='mono' className='fill-ink/60' delay={400}>
          main
        </FigureText>
      </Part>
      <Part steps={[KEPT_STEP]} until={SECOND_STEP}>
        <StruckCommand at={layout.restore} command='git restore' />
      </Part>
      <Rail d={layout.branch} comets={1} periodMs={6000} delay={100} steps={[BRANCH_STEP]} />
      <Part steps={[BRANCH_STEP]}>
        <FigureText x={layout.branchLabel.x} y={layout.branchLabel.y} kind='mono' className='fill-ink/60' delay={300}>
          branch
        </FigureText>
      </Part>
      {beadOf(beads.branchWork, 'refunds', 'work', 500, [BRANCH_STEP])}
      {beadOf(beads.stamp, 'stamp', 'stamp', 900, [BRANCH_STEP])}
      {workerParts(layout)}
      <Part steps={[CONFLICT_STEP]} until={REWRITE_STEP}>
        <ConflictRing box={refunds} />
      </Part>
      <Part steps={[REWRITE_STEP]}>
        <OnArrival actor={MERGER} stop={PLAN_STOP} still={<Mark {...markOf(refunds)} kind='holds' />}>
          <Merge
            a={<PlanTree plans={[plan('refunds')]} />}
            b={<PlanTree plans={[plan('refunds')]} />}
            into={<PopCheck {...markOf(refunds)} />}
            spread={MERGE_SPREAD}
          />
        </OnArrival>
      </Part>
      {beadOf(beads.merge, 'merge', 'merge', 300, [MERGE_STEP])}
      <HoldsRing x={beads.stamp.at.x} y={beads.stamp.at.y} delay={700} steps={[MERGE_STEP]} />
      {WORKERS.map(worker => (
        <Actor
          key={worker.id}
          id={worker.id}
          route={layout.workers[worker.leaf]}
          stepStops={worker.stops}
          names={worker.names}
        />
      ))}
      <Actor id={MERGER} route={layout.merger} stepStops={MERGER_STOPS} names={MERGER_NAMES} />
    </>
  );
};

export const OneProjectManyAgents = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

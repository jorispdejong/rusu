import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, Ping, PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Mark } from '@/figure/flip';
import { Commit, type CommitKind, Landing, Rail } from '@/figure/history';
import type { TagSide } from '@/figure/name-tag';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import { type Plan, type PlanState, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import {
  EXAMPLE_GROUPS,
  type ExampleGroup,
  type ExamplePlanId,
  exampleLabel,
  examplePlan,
} from '@/visual/pages/how-rusu-works/example';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox, markOf } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip, WorkGroup } from '@/visual/pages/how-rusu-works/work-group';

const LABEL =
  'One session of one agent. It starts from the project and its plans: a website folder with sign-in and account, and a payments folder that has no refunds yet. The plans form the same tree, without a plan for refunds. Then the code of sign-in changes after its plan was last checked, and DRIFT.md appears in the plan folders, while the plan of sign-in is marked out of date. An agent arrives with a request, and reconciles the drift first: it reads DRIFT.md, reads the code of sign-in, and brings its plan back to true, and DRIFT.md is struck and gone. Then, asked to add refunds to payments, it finds its plans by reading down the tree: the README, then payments. No plan holds refunds, so it places a new plan for refunds under payments, and the cursor points at it. It works on refunds in the project and on its plan together, and the plan fills halfway. Before it stops, it sets the markers: refunds is done, payments is done again, and the cursor moves on to account. Last, it commits, and then stamps coverage, a second commit with a mint ring, at the end of the history. Agent after agent then walks the same way: down the tree, to the code and the plan, and out through a commit and a stamp.';

const SUMMARY = 'one session: drift first, then the plans, the work, the markers, a commit, and the stamp last';

const STEPS: FigureStep[] = [
  { text: 'the project and its plans, with no refunds yet' },
  { text: 'the code of sign-in changed after its plan: DRIFT.md flags it' },
  { agent: 'a7f2', text: 'arrives with a request, and reconciles the drift first' },
  { agent: 'a7f2', text: 'asked to add refunds, reads down the tree to payments' },
  { agent: 'a7f2', text: 'no plan holds refunds, so it places one under payments' },
  { agent: 'a7f2', text: 'works on the code of refunds and its plan together' },
  { agent: 'a7f2', text: 'sets the markers and the cursor before it stops' },
  { agent: 'a7f2', text: 'commits, and stamps coverage last' },
];

const PROJECT_STEP = 1;
const DRIFT_STEP = 2;
const RECONCILED_STEP = 3;
const FIND_STEP = 4;
const PLACED_STEP = 5;
const WORK_STEP = 6;
const MARKERS_STEP = 7;

const AGENT = 'agent';
const NEXT = 'next';

const NEXT_NAMES = ['3c9e', 'e41b', '9b05', '5d10'];

const DRIFT_STOP = 0;
const SIGN_IN_CODE_STOP = 1;
const SIGN_IN_PLAN_STOP = 2;
const ROOT_STOP = 3;
const PAYMENTS_STOP = 4;
const PLACED_STOP = 5;
const REFUNDS_CODE_STOP = 6;
const REFUNDS_PLAN_STOP = 7;
const MARKERS_STOP = 8;
const COMMIT_STOP = 9;
const STAMP_STOP = 10;

const STEP_STOPS = [
  ABSENT,
  ABSENT,
  SIGN_IN_PLAN_STOP,
  PAYMENTS_STOP,
  PLACED_STOP,
  REFUNDS_PLAN_STOP,
  MARKERS_STOP,
  STAMP_STOP,
];

const NEXT_ROOT_STOP = 0;
const NEXT_PAYMENTS_STOP = 1;
const NEXT_CODE_STOP = 3;
const NEXT_PLAN_STOP = 4;
const NEXT_COMMIT_STOP = 5;
const NEXT_STAMP_STOP = 6;

const DRIFT_FILE = 'DRIFT.md';

type Layout = {
  width: number;
  height: number;
  project: Box;
  groups: Record<ExampleGroup, Box>;
  chips: { signIn: Point; account: Point; refunds: Point };
  plans: Box;
  tree: Record<ExamplePlanId, Point>;
  drift: Point;
  history: Box;
  rail: { from: number; to: number; y: number };
  earlier: number[];
  commit: number;
  stamp: number;
  standBeforeBead: number;
  signInCodeStand: Point;
  signInPlanStand: Point;
  signInPlanTag: TagSide;
  refundsCodeStand: Point;
  from: Point;
  exit: Point;
  pools: { cyan: Point; mint: Point };
};

const WIDE: Layout = {
  width: 940,
  height: 356,
  project: { x: 20, y: 30, width: 380, height: 180 },
  groups: {
    website: { x: 36, y: 80, width: 348, height: 44 },
    payments: { x: 36, y: 136, width: 348, height: 44 },
  },
  chips: { signIn: { x: 118, y: 87 }, account: { x: 205, y: 87 }, refunds: { x: 126, y: 143 } },
  plans: { x: 440, y: 30, width: 480, height: 180 },
  tree: {
    root: { x: 680, y: 48 },
    website: { x: 590, y: 106 },
    payments: { x: 790, y: 106 },
    signIn: { x: 540, y: 164 },
    account: { x: 640, y: 164 },
    refunds: { x: 790, y: 164 },
  },
  drift: { x: 780, y: 42 },
  history: { x: 20, y: 236, width: 900, height: 104 },
  rail: { from: 70, to: 880, y: 276 },
  earlier: [150, 250, 350, 450],
  commit: 590,
  stamp: 710,
  standBeforeBead: 44,
  signInCodeStand: { x: 157, y: 72 },
  signInPlanStand: { x: 481, y: 179 },
  signInPlanTag: 'left',
  refundsCodeStand: { x: 240, y: 158 },
  from: { x: 680, y: -40 },
  exit: { x: 980, y: 300 },
  pools: { cyan: { x: 210, y: 150 }, mint: { x: 680, y: 150 } },
};

const TALL: Layout = {
  width: 360,
  height: 590,
  project: { x: 6, y: 6, width: 348, height: 170 },
  groups: {
    website: { x: 16, y: 54, width: 328, height: 44 },
    payments: { x: 16, y: 110, width: 328, height: 44 },
  },
  chips: { signIn: { x: 108, y: 61 }, account: { x: 195, y: 61 }, refunds: { x: 116, y: 117 } },
  plans: { x: 16, y: 200, width: 328, height: 244 },
  tree: {
    root: { x: 180, y: 262 },
    website: { x: 130, y: 322 },
    payments: { x: 274, y: 322 },
    signIn: { x: 82, y: 386 },
    account: { x: 178, y: 386 },
    refunds: { x: 274, y: 386 },
  },
  drift: { x: 214, y: 214 },
  history: { x: 16, y: 466, width: 328, height: 110 },
  rail: { from: 30, to: 334, y: 508 },
  earlier: [50, 100, 150],
  commit: 220,
  stamp: 300,
  standBeforeBead: 40,
  signInCodeStand: { x: 147, y: 47 },
  signInPlanStand: { x: 24, y: 401 },
  signInPlanTag: 'above',
  refundsCodeStand: { x: 222, y: 132 },
  from: { x: 400, y: 190 },
  exit: { x: 400, y: 600 },
  pools: { cyan: { x: 180, y: 90 }, mint: { x: 180, y: 330 } },
};

const capsuleOf = (layout: Layout, id: ExamplePlanId): Box =>
  capsuleBox({ ...layout.tree[id], label: exampleLabel(id) });

const standBeside = (box: Box): Point => ({ x: box.x + box.width + 14, y: box.y + box.height / 2 });

const driftBox = (layout: Layout): Box => ({ ...layout.drift, width: fileWidth(DRIFT_FILE), height: 44 });

const beadAt = (layout: Layout, x: number): Point => ({ x, y: layout.rail.y });

const standBefore = (layout: Layout, x: number): Point => ({ x: x - layout.standBeforeBead, y: layout.rail.y });

const planOf = (layout: Layout, id: ExamplePlanId, state: PlanState, isCursor = false): Plan => ({
  ...examplePlan(id, layout.tree),
  state,
  isCursor,
});

const agentRoute = (layout: Layout): Route => {
  const drift = driftBox(layout);
  return {
    from: layout.from,
    legs: [
      { to: { x: drift.x - 14, y: drift.y + drift.height / 2 }, tag: 'left' },
      { to: layout.signInCodeStand, tag: 'right' },
      { to: layout.signInPlanStand, tag: layout.signInPlanTag },
      { to: standBeside(capsuleOf(layout, 'root')), tag: 'right' },
      { to: standBeside(capsuleOf(layout, 'payments')), tag: 'right' },
      { to: standBeside(capsuleOf(layout, 'refunds')), tag: 'right' },
      { to: layout.refundsCodeStand, tag: 'right' },
      { to: standBeside(capsuleOf(layout, 'refunds')), tag: 'right' },
      { to: standBeside(capsuleOf(layout, 'payments')), tag: 'right' },
      { to: standBefore(layout, layout.commit), tag: 'above' },
      { to: standBefore(layout, layout.stamp), tag: 'above' },
    ],
    exit: layout.exit,
  };
};

const nextRoute = (layout: Layout): Route => ({
  from: layout.from,
  legs: [
    { to: standBeside(capsuleOf(layout, 'root')), tag: 'right' },
    { to: standBeside(capsuleOf(layout, 'payments')), tag: 'right' },
    { to: standBeside(capsuleOf(layout, 'refunds')), tag: 'right' },
    { to: layout.refundsCodeStand, tag: 'right' },
    { to: standBeside(capsuleOf(layout, 'refunds')), tag: 'right' },
    { to: standBefore(layout, layout.commit), tag: 'above' },
    { to: standBefore(layout, layout.stamp), tag: 'above' },
  ],
  exit: layout.exit,
});

const pingOn = (box: Box) => <Ping x={box.x + box.width / 2} y={box.y + box.height / 2} r={box.width / 2 + 6} />;

const checkOn = (box: Box) => <PopCheck x={box.x + box.width - 4} y={box.y + 2} />;

interface NewCommitProps {
  layout: Layout;
  actor: string;
  stop: number;
  at: number;
  kind: CommitKind;
  label: string;
}

const NewCommit = ({ layout, actor, stop, at, kind, label }: NewCommitProps) => {
  const commit = <Commit {...beadAt(layout, at)} kind={kind} label={label} />;
  return (
    <OnArrival actor={actor} stop={stop} still={commit}>
      {commit}
      <Landing from={standBefore(layout, at)} to={beadAt(layout, at)} isStamp={kind === 'stamp'} />
    </OnArrival>
  );
};

const drawingOf = (layout: Layout) => {
  const plan = (id: ExamplePlanId, state: PlanState, isCursor = false) => planOf(layout, id, state, isCursor);
  const signIn = capsuleOf(layout, 'signIn');
  const payments = capsuleOf(layout, 'payments');
  const refunds = capsuleOf(layout, 'refunds');
  const drift = driftBox(layout);
  const refundsChip = <WorkChip {...layout.chips.refunds} name='refunds' />;
  const refundsChipBox = chipBox(layout.chips.refunds, 'refunds');

  return (
    <>
      <Pool cx={layout.pools.cyan.x} cy={layout.pools.cyan.y} r={200} colour='cyan' />
      <Pool cx={layout.pools.mint.x} cy={layout.pools.mint.y} r={240} colour='mint' />
      <Place {...layout.project} name='project' delay={100} steps={[PROJECT_STEP]} />
      {EXAMPLE_GROUPS.map((group, index) => (
        <WorkGroup
          key={group.id}
          {...layout.groups[group.id]}
          name={group.name}
          delay={250 + index * 100}
          steps={[PROJECT_STEP]}
        />
      ))}
      <WorkChip {...layout.chips.signIn} name='sign-in' delay={450} steps={[PROJECT_STEP]} />
      <WorkChip {...layout.chips.account} name='account' delay={550} steps={[PROJECT_STEP]} />
      <OnArrival actor={AGENT} stop={REFUNDS_CODE_STOP} still={refundsChip}>
        {refundsChip}
        <Flash {...refundsChipBox} corner={9} />
      </OnArrival>
      <OwnerOutline {...layout.plans} owner='plans' label='plan folders' delay={100} steps={[PROJECT_STEP]} />
      <PlanTree
        plans={[
          plan('root', 'started'),
          plan('website', 'started'),
          plan('payments', 'done'),
          plan('signIn', 'done'),
          plan('account', 'started'),
        ]}
        delay={300}
        steps={[PROJECT_STEP]}
      />
      <Part steps={[PROJECT_STEP, DRIFT_STEP, RECONCILED_STEP, FIND_STEP]} until={PLACED_STEP}>
        <PlanTree plans={[plan('account', 'started', true)]} delay={700} />
      </Part>
      <Part steps={[DRIFT_STEP]} until={RECONCILED_STEP}>
        <Flash {...chipBox(layout.chips.signIn, 'sign-in')} corner={9} />
        <rect
          x={signIn.x - 4}
          y={signIn.y - 4}
          width={signIn.width + 8}
          height={signIn.height + 8}
          rx={signIn.height / 2 + 4}
          fill='none'
          strokeWidth='1.6'
          strokeDasharray='4 5'
          className='stroke-coral'
        />
        <Mark {...markOf(signIn)} kind='stale' />
        <Added step={DRIFT_STEP} box={drift} corner={13}>
          <FileCard {...layout.drift} name={DRIFT_FILE} owner='agent' delay={200} />
        </Added>
      </Part>
      <Part steps={[RECONCILED_STEP]} until={FIND_STEP}>
        <FileCard {...layout.drift} name={DRIFT_FILE} owner='agent' state='struck' />
      </Part>
      <Added step={PLACED_STEP} box={refunds} corner={15}>
        <PlanTree plans={[plan('payments', 'started'), plan('refunds', 'open')]} delay={200} steps={[PLACED_STEP]} />
      </Added>
      <Part steps={[PLACED_STEP]} until={WORK_STEP}>
        <PlanTree plans={[plan('refunds', 'open', true)]} delay={400} />
      </Part>
      <Part steps={[PLACED_STEP, WORK_STEP]} until={MARKERS_STEP}>
        <Added step={PLACED_STEP} box={payments} corner={15}>
          <PlanTree plans={[plan('payments', 'started')]} />
        </Added>
      </Part>
      <Part steps={[WORK_STEP]} until={MARKERS_STEP}>
        <Added step={WORK_STEP} box={refunds} corner={15}>
          <PlanTree plans={[plan('refunds', 'started', true)]} />
        </Added>
      </Part>
      <Part steps={[MARKERS_STEP]}>
        <Added step={MARKERS_STEP} box={refunds} corner={15}>
          <PlanTree plans={[plan('refunds', 'done')]} />
        </Added>
        <Added step={MARKERS_STEP} box={payments} corner={15}>
          <PlanTree plans={[plan('payments', 'done')]} />
        </Added>
        <PlanTree plans={[plan('account', 'started', true)]} delay={500} />
      </Part>
      <OwnerOutline {...layout.history} owner='project' label='history' delay={100} steps={[PROJECT_STEP]} />
      <Rail
        d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`}
        comets={1}
        delay={300}
        steps={[PROJECT_STEP]}
      />
      {layout.earlier.map((x, index) => (
        <Commit key={x} {...beadAt(layout, x)} delay={500 + index * 100} steps={[PROJECT_STEP]} />
      ))}
      <OnArrival actor={AGENT} stop={DRIFT_STOP}>
        <ReadSweep {...drift} corner={13} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={SIGN_IN_CODE_STOP}>
        <ReadSweep {...chipBox(layout.chips.signIn, 'sign-in')} corner={9} />
      </OnArrival>
      <OnArrival actor={AGENT} stop={SIGN_IN_PLAN_STOP}>
        {checkOn(signIn)}
      </OnArrival>
      <OnArrival actor={AGENT} stop={ROOT_STOP}>
        {pingOn(capsuleOf(layout, 'root'))}
      </OnArrival>
      <OnArrival actor={AGENT} stop={PAYMENTS_STOP}>
        {pingOn(payments)}
      </OnArrival>
      <OnArrival actor={AGENT} stop={MARKERS_STOP}>
        {pingOn(payments)}
      </OnArrival>
      <OnArrival actor={AGENT} stop={REFUNDS_PLAN_STOP}>
        <Flash {...refunds} corner={15} />
      </OnArrival>
      <NewCommit layout={layout} actor={AGENT} stop={COMMIT_STOP} at={layout.commit} kind='work' label='commit' />
      <NewCommit layout={layout} actor={AGENT} stop={STAMP_STOP} at={layout.stamp} kind='stamp' label='stamp' />
      <OnArrival actor={NEXT} stop={NEXT_ROOT_STOP}>
        {pingOn(capsuleOf(layout, 'root'))}
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_PAYMENTS_STOP}>
        {pingOn(payments)}
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_CODE_STOP}>
        <Flash {...refundsChipBox} corner={9} />
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_PLAN_STOP}>
        {checkOn(refunds)}
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_COMMIT_STOP}>
        <Landing from={standBefore(layout, layout.commit)} to={beadAt(layout, layout.commit)} />
      </OnArrival>
      <OnArrival actor={NEXT} stop={NEXT_STAMP_STOP}>
        <Landing from={standBefore(layout, layout.stamp)} to={beadAt(layout, layout.stamp)} isStamp />
      </OnArrival>
      <Actor
        id={AGENT}
        route={agentRoute(layout)}
        stepStops={STEP_STOPS}
        rest='stay'
        restStop={ABSENT}
        names={['a7f2']}
      />
      <Actor id={NEXT} route={nextRoute(layout)} stepStops={STEPS.map(() => ABSENT)} names={NEXT_NAMES} />
    </>
  );
};

export const OneSession = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

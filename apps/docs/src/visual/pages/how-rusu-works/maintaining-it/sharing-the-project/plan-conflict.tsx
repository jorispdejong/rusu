import { Mark } from '@/figure/acts/flip';
import { Merge } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { PopCheck } from '@/figure/drawings/effects';
import { Commit, type LabelSide, Landing, Rail } from '@/figure/drawings/history';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { exampleLabel } from '@/visual/pages/how-rusu-works/example';
import { chipBox, markOf } from '@/visual/pages/how-rusu-works/parts';

import { ConflictRing } from './marks';
import { MAIN_Y, type Scene, SceneBase, TALL_SCENE, WIDE_SCENE, capsuleOf, planOf } from './scene';

const LABEL =
  'A project with a website, holding sign-in and account, and payments, holding refunds. Its plan folders stand beside it, and its history, main, runs below both. On one branch, agent 3c9e adds a retry to refunds and stamps. On another branch, agent a7f2 adds a limit to refunds and stamps. 3c9e joins its branch to main first. When a7f2 joins its branch, the code of refunds merges cleanly, but both branches rewrote the plan of refunds, so the plan conflicts. a7f2 rewrites the plan so it states what is true with both the retry and the limit in place. It commits the merge and stamps the plan again, because the rewrite is newer than both stamps.';

const SUMMARY = 'a conflict in a plan is resolved by rewriting the plan, so it holds with both changes in place';

const STEPS: FigureStep[] = [
  { text: 'the project, its plans, and the history main' },
  { agent: '3c9e', text: 'adds a retry to refunds on a branch, and stamps' },
  { agent: 'a7f2', text: 'adds a limit to refunds on another branch, and stamps' },
  { agent: '3c9e', text: 'joins its branch to main' },
  { agent: 'a7f2', text: 'joins its branch: the code merges cleanly, the plan conflicts' },
  { agent: 'a7f2', text: 'rewrites the plan, so it holds with both the retry and the limit' },
  { agent: 'a7f2', text: 'commits the merge, and stamps the plan again' },
];

const RETRY_STEP = 2;
const LIMIT_STEP = 3;
const FIRST_MERGE_STEP = 4;
const CONFLICT_STEP = 5;
const REWRITE_STEP = 6;
const SECOND_MERGE_STEP = 7;

const BRANCH_STOP = 0;
const FIRST_MERGE_STOP = 1;
const PLAN_STOP = 1;
const SECOND_MERGE_STOP = 2;

const RETRY_AGENT = 'retry-agent';
const LIMIT_AGENT = 'limit-agent';

const MERGE_SPREAD = { x: 46, y: 0 };

type Bead = { at: Point; side: LabelSide };

type Lane = { d: string; work: Bead; stamp: Bead; label: string };

type Layout = {
  scene: Scene;
  width: number;
  height: number;
  retry: Lane;
  limit: Lane;
  firstMerge: Bead;
  secondMerge: Bead;
  restamp: Bead;
  retryRoute: Route;
  limitRoute: Route;
};

const LANE_Y = { wide: { retry: 338, limit: 418 }, tall: { retry: 548, limit: 632 } };

const WIDE: Layout = {
  scene: WIDE_SCENE,
  width: 940,
  height: 486,
  retry: {
    d: `M 150 ${MAIN_Y.wide} C 190 ${MAIN_Y.wide}, 180 ${LANE_Y.wide.retry}, 220 ${LANE_Y.wide.retry} H 540 C 580 ${LANE_Y.wide.retry}, 570 ${MAIN_Y.wide}, 610 ${MAIN_Y.wide}`,
    work: { at: { x: 280, y: LANE_Y.wide.retry }, side: 'below' },
    stamp: { at: { x: 420, y: LANE_Y.wide.retry }, side: 'below' },
    label: 'retry',
  },
  limit: {
    d: `M 50 ${MAIN_Y.wide} C 90 ${MAIN_Y.wide}, 70 ${LANE_Y.wide.limit}, 120 ${LANE_Y.wide.limit} H 640 C 690 ${LANE_Y.wide.limit}, 670 ${MAIN_Y.wide}, 720 ${MAIN_Y.wide}`,
    work: { at: { x: 300, y: LANE_Y.wide.limit }, side: 'below' },
    stamp: { at: { x: 480, y: LANE_Y.wide.limit }, side: 'below' },
    label: 'limit',
  },
  firstMerge: { at: { x: 610, y: MAIN_Y.wide }, side: 'above' },
  secondMerge: { at: { x: 720, y: MAIN_Y.wide }, side: 'above' },
  restamp: { at: { x: 830, y: MAIN_Y.wide }, side: 'above' },
  retryRoute: {
    from: { x: -40, y: 310 },
    legs: [
      { to: { x: 350, y: 310 }, via: { x: 150, y: 310 } },
      { to: { x: 650, y: 320 }, via: { x: 500, y: 306 }, tag: 'below' },
    ],
    exit: { x: 980, y: 346 },
  },
  limitRoute: {
    from: { x: -40, y: 456 },
    legs: [
      { to: { x: 560, y: 384 }, via: { x: 250, y: 456 } },
      { to: { x: 856, y: 179 }, via: { x: 880, y: 316 } },
      { to: { x: 775, y: 320 }, via: { x: 830, y: 266 }, tag: 'below' },
    ],
    exit: { x: 980, y: 396 },
  },
};

const TALL: Layout = {
  scene: TALL_SCENE,
  width: 360,
  height: 700,
  retry: {
    d: `M 40 ${MAIN_Y.tall} C 62 ${MAIN_Y.tall}, 52 ${LANE_Y.tall.retry}, 74 ${LANE_Y.tall.retry} H 168 C 190 ${LANE_Y.tall.retry}, 182 ${MAIN_Y.tall}, 204 ${MAIN_Y.tall}`,
    work: { at: { x: 92, y: LANE_Y.tall.retry }, side: 'below' },
    stamp: { at: { x: 148, y: LANE_Y.tall.retry }, side: 'below' },
    label: 'retry',
  },
  limit: {
    d: `M 20 ${MAIN_Y.tall} C 42 ${MAIN_Y.tall}, 28 ${LANE_Y.tall.limit}, 52 ${LANE_Y.tall.limit} H 226 C 252 ${LANE_Y.tall.limit}, 244 ${MAIN_Y.tall}, 270 ${MAIN_Y.tall}`,
    work: { at: { x: 104, y: LANE_Y.tall.limit }, side: 'below' },
    stamp: { at: { x: 176, y: LANE_Y.tall.limit }, side: 'below' },
    label: 'limit',
  },
  firstMerge: { at: { x: 204, y: MAIN_Y.tall }, side: 'above' },
  secondMerge: { at: { x: 270, y: MAIN_Y.tall }, side: 'above' },
  restamp: { at: { x: 334, y: MAIN_Y.tall }, side: 'above' },
  retryRoute: {
    from: { x: 400, y: 548 },
    legs: [
      { to: { x: 306, y: 548 }, tag: 'right' },
      { to: { x: 322, y: 512 }, tag: 'below' },
    ],
    exit: { x: 400, y: 520 },
  },
  limitRoute: {
    from: { x: 400, y: 660 },
    legs: [
      { to: { x: 306, y: 632 }, tag: 'right' },
      { to: { x: 334, y: 359 }, via: { x: 370, y: 500 }, tag: 'below' },
      { to: { x: 300, y: 596 }, via: { x: 370, y: 500 }, tag: 'below' },
    ],
    exit: { x: 400, y: 600 },
  },
};

interface LaneDrawingProps {
  lane: Lane;
  step: number;
  agent: string;
  stop: Point;
}

const LaneDrawing = ({ lane, step, agent, stop }: LaneDrawingProps) => (
  <Part steps={[step]}>
    <Rail d={lane.d} comets={1} periodMs={6500} delay={100} />
    <Commit x={lane.work.at.x} y={lane.work.at.y} label={lane.label} side={lane.work.side} delay={700} />
    <Commit x={lane.stamp.at.x} y={lane.stamp.at.y} kind='stamp' label='stamp' side={lane.stamp.side} delay={1100} />
    <OnArrival actor={agent} stop={BRANCH_STOP}>
      <Landing from={stop} to={lane.work.at} />
      <Landing from={stop} to={lane.stamp.at} isStamp />
    </OnArrival>
  </Part>
);

const drawingOf = (layout: Layout) => {
  const refunds = capsuleOf(layout.scene, 'refunds');
  const refundsMark = markOf(refunds);
  const codeMark = markOf(chipBox(layout.scene.work.chips.refunds, exampleLabel('refunds')));
  const plan = planOf(layout.scene, 'refunds');
  const stopOf = (route: Route, stop: number): Point => route.legs[stop]?.to ?? route.from;

  return (
    <>
      <SceneBase scene={layout.scene} />
      <LaneDrawing
        lane={layout.retry}
        step={RETRY_STEP}
        agent={RETRY_AGENT}
        stop={stopOf(layout.retryRoute, BRANCH_STOP)}
      />
      <LaneDrawing
        lane={layout.limit}
        step={LIMIT_STEP}
        agent={LIMIT_AGENT}
        stop={stopOf(layout.limitRoute, BRANCH_STOP)}
      />
      <Part steps={[FIRST_MERGE_STEP]}>
        <Commit
          x={layout.firstMerge.at.x}
          y={layout.firstMerge.at.y}
          kind='merge'
          label='merge'
          side={layout.firstMerge.side}
          delay={300}
        />
        <OnArrival actor={RETRY_AGENT} stop={FIRST_MERGE_STOP}>
          <Landing from={stopOf(layout.retryRoute, FIRST_MERGE_STOP)} to={layout.firstMerge.at} />
        </OnArrival>
      </Part>
      <Part steps={[CONFLICT_STEP]} until={REWRITE_STEP}>
        <PopCheck {...codeMark} delay={200} />
        <ConflictRing box={refunds} />
      </Part>
      <Part steps={[REWRITE_STEP]}>
        <OnArrival actor={LIMIT_AGENT} stop={PLAN_STOP} still={<Mark {...refundsMark} kind='holds' />}>
          <Merge
            a={<PlanTree plans={[{ ...plan, id: 'refunds-retry' }]} />}
            b={<PlanTree plans={[{ ...plan, id: 'refunds-limit' }]} />}
            into={<PopCheck {...refundsMark} />}
            spread={MERGE_SPREAD}
          />
        </OnArrival>
      </Part>
      <Part steps={[SECOND_MERGE_STEP]}>
        <Commit
          x={layout.secondMerge.at.x}
          y={layout.secondMerge.at.y}
          kind='merge'
          label='merge'
          side={layout.secondMerge.side}
          delay={300}
        />
        <Commit
          x={layout.restamp.at.x}
          y={layout.restamp.at.y}
          kind='stamp'
          label='stamp'
          side={layout.restamp.side}
          delay={800}
        />
        <OnArrival actor={LIMIT_AGENT} stop={SECOND_MERGE_STOP}>
          <Landing from={stopOf(layout.limitRoute, SECOND_MERGE_STOP)} to={layout.secondMerge.at} />
          <Landing from={stopOf(layout.limitRoute, SECOND_MERGE_STOP)} to={layout.restamp.at} isStamp />
        </OnArrival>
      </Part>
      <Actor
        id={RETRY_AGENT}
        route={layout.retryRoute}
        stepStops={[
          ABSENT,
          BRANCH_STOP,
          BRANCH_STOP,
          FIRST_MERGE_STOP,
          FIRST_MERGE_STOP,
          FIRST_MERGE_STOP,
          FIRST_MERGE_STOP,
        ]}
        names={['3c9e', '0e8c', 'c2d7']}
      />
      <Actor
        id={LIMIT_AGENT}
        route={layout.limitRoute}
        stepStops={[ABSENT, ABSENT, BRANCH_STOP, BRANCH_STOP, PLAN_STOP, PLAN_STOP, SECOND_MERGE_STOP]}
        names={['a7f2', 'd36a', '51fa']}
      />
    </>
  );
};

export const PlanConflict = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

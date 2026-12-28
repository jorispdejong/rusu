import { Mark } from '@/figure/acts/flip';
import { Merge } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, stopPoint } from '@/figure/agent/route';
import { PopCheck } from '@/figure/drawings/effects';
import { Commit, Landing } from '@/figure/drawings/history';
import { CAPSULE_CORNER, PlanTree } from '@/figure/drawings/plan-tree';
import { Figure } from '@/figure/frame/figure';
import { Part } from '@/figure/player/part';
import { exampleLabel } from '@/visual/pages/for-humans/example';
import { chipBox, markOf } from '@/visual/pages/for-humans/parts';
import { StaleRing } from '@/visual/pages/for-humans/stale-ring';

import { LaneDrawing } from './lane-drawing';
import { type ConflictScene, TALL, WIDE } from './plan-conflict-scene';
import {
  CONFLICT_STEP,
  FIRST_MERGE_STEP,
  LABEL,
  LIMIT_STEP,
  RETRY_STEP,
  REWRITE_STEP,
  SECOND_MERGE_STEP,
  STEPS,
  SUMMARY,
} from './plan-conflict-story';
import { capsuleOf, planOf } from './scene';
import { SceneBase } from './scene-base';

const BRANCH_STOP = 0;
const FIRST_MERGE_STOP = 1;
const PLAN_STOP = 1;
const SECOND_MERGE_STOP = 2;

const RETRY_AGENT = 'retry-agent';
const LIMIT_AGENT = 'limit-agent';

const MERGE_SPREAD = { x: 46, y: 0 };

const drawingOf = (layout: ConflictScene) => {
  const refunds = capsuleOf(layout.scene, 'refunds');
  const refundsMark = markOf(refunds);
  const codeMark = markOf(chipBox(layout.scene.work.chips.refunds, exampleLabel('refunds')));
  const plan = planOf(layout.scene, 'refunds');

  return (
    <>
      <SceneBase scene={layout.scene} />
      <LaneDrawing
        lane={layout.retry}
        step={RETRY_STEP}
        agent={RETRY_AGENT}
        route={layout.retryRoute}
        stop={BRANCH_STOP}
      />
      <LaneDrawing
        lane={layout.limit}
        step={LIMIT_STEP}
        agent={LIMIT_AGENT}
        route={layout.limitRoute}
        stop={BRANCH_STOP}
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
          <Landing from={stopPoint(layout.retryRoute, FIRST_MERGE_STOP)} to={layout.firstMerge.at} />
        </OnArrival>
      </Part>
      <Part steps={[CONFLICT_STEP]} until={REWRITE_STEP}>
        <PopCheck {...codeMark} delay={200} />
        <StaleRing box={refunds} corner={CAPSULE_CORNER} mark={markOf(refunds)} gap={5} strokeWidth={1.8} />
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
          <Landing from={stopPoint(layout.limitRoute, SECOND_MERGE_STOP)} to={layout.secondMerge.at} />
          <Landing from={stopPoint(layout.limitRoute, SECOND_MERGE_STOP)} to={layout.restamp.at} isStamp />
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

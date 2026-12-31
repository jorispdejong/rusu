import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { CAPSULE_CORNER } from '@/figure/drawings/plan-tree';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import { Part } from '@/figure/player/part';
import {
  PlansBeside,
  TreeChange,
  type TreeStates,
  capsuleIn,
} from '@/visual/pages/for-humans/maintaining-it/plans-beside';

import { Alone, Blocking } from './what-a-question-blocks-cards';
import { type BlocksScene, TALL, WIDE } from './what-a-question-blocks-scene';
import { ALONE_STEP, LABEL, MARK_STEP, POINTS_STEP, STEPS, SUMMARY, UP_STEP } from './what-a-question-blocks-story';

const MARKER = 'marker';
const MARKER_STOPS = [ABSENT, 0, 0, 1, 1];

const IN_PROGRESS: TreeStates = {
  root: 'started',
  website: 'started',
  payments: 'started',
  signIn: 'done',
  account: 'started',
  refunds: 'started',
};

const BLOCKED: TreeStates = { ...IN_PROGRESS, payments: 'blocked', refunds: 'blocked' };

const drawingOf = (layout: BlocksScene) => (
  <>
    <Pools pools={layout.pools} />
    <PlansBeside outline={layout.outline} states={IN_PROGRESS} steps={[POINTS_STEP]} />
    <Part steps={[MARK_STEP]}>
      <TreeChange outline={layout.outline} ids={['refunds']} states={BLOCKED} step={MARK_STEP} />
    </Part>
    <Part steps={[UP_STEP]}>
      <TreeChange outline={layout.outline} ids={['payments']} states={BLOCKED} step={UP_STEP} />
    </Part>
    <Blocking card={layout.blocking} valueInset={layout.valueInset} />
    <Flow {...layout.points} owner='agent' delay={500} steps={[POINTS_STEP]} />
    <Part steps={[ALONE_STEP]}>
      <Alone card={layout.alone} valueInset={layout.valueInset} />
    </Part>
    <OnArrival actor={MARKER} stop={1}>
      <Flash {...capsuleIn(layout.outline, 'account')} corner={CAPSULE_CORNER} />
    </OnArrival>
    <Actor id={MARKER} route={layout.marker} stepStops={MARKER_STOPS} rest='stay' names={['a7f2']} />
  </>
);

export const WhatAQuestionBlocks = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

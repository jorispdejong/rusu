import { Mark } from '@/figure/acts/flip';
import { PopIn } from '@/figure/acts/pop-in';
import { TRAVEL_MS } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, stopPoint } from '@/figure/agent/route';
import { Ping, PopCheck } from '@/figure/drawings/effects';
import { Commit, HoldsRing, Landing, Pointer, Rail } from '@/figure/drawings/history';
import { Figure } from '@/figure/frame/figure';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { StepGate } from '@/figure/player/step-gate';
import { markOf } from '@/visual/pages/for-humans/parts';

import { BEAD_AFTER_MS, CarryWork } from './carry-work';
import { EditDots } from './edit-dots';
import { type MergeScene, TALL, WIDE } from './merge-commits-scene';
import {
  BRANCH_STEP,
  COMMIT_STEP,
  HOLDS_STEP,
  LABEL,
  LOST_STEP,
  MERGE_STEP,
  SQUASH_STEP,
  STAMP_STEP,
  STEPS,
  SUMMARY,
} from './merge-commits-story';
import { GhostRail, LostLink, Travellers } from './replaced-branch';
import { capsuleOf } from './scene';
import { SceneBase } from './scene-base';
import { StruckCommit } from './struck-commit';

const REPLACED = [SQUASH_STEP, LOST_STEP];

const WORK_STOP = 0;
const COMMIT_STOP = 1;
const STAMP_STOP = 2;
const MERGE_STOP = 3;

const AGENT = 'branch-agent';

const SQUASH_POPS_AFTER = TRAVEL_MS + 280;

const drawingOf = (layout: MergeScene) => {
  const { work, stamp, squash, merge } = layout;
  const refunds = markOf(capsuleOf(layout.scene, 'refunds'));

  return (
    <>
      <SceneBase scene={layout.scene} />
      <Part steps={[BRANCH_STEP]}>
        <StepGate at={REPLACED} otherwise={<Rail d={layout.branch} comets={1} periodMs={6000} delay={100} />}>
          <GhostRail d={layout.branch} />
        </StepGate>
        <FigureText x={layout.branchLabel.x} y={layout.branchLabel.y} kind='mono' className='fill-ink/60' delay={300}>
          branch
        </FigureText>
      </Part>
      <Part steps={[BRANCH_STEP]} until={COMMIT_STEP}>
        <EditDots scene={layout.scene} leaf='refunds' />
      </Part>
      <Part steps={[COMMIT_STEP]}>
        <StepGate
          at={REPLACED}
          otherwise={<Commit x={work.at.x} y={work.at.y} label='refunds' side={work.side} delay={BEAD_AFTER_MS} />}
        >
          <StruckCommit {...work.at} />
        </StepGate>
        <OnArrival actor={AGENT} stop={COMMIT_STOP}>
          <CarryWork scene={layout.scene} leaf='refunds' bead={work.at} />
        </OnArrival>
      </Part>
      <Part steps={[STAMP_STEP]}>
        <StepGate
          at={REPLACED}
          otherwise={
            <>
              <Commit x={stamp.at.x} y={stamp.at.y} kind='stamp' label='stamp' side={stamp.side} delay={300} />
              <Pointer {...layout.pointer} delay={900} />
            </>
          }
        >
          <StruckCommit {...stamp.at} />
        </StepGate>
        <OnArrival actor={AGENT} stop={STAMP_STOP}>
          <Landing from={stopPoint(layout.route, STAMP_STOP)} to={stamp.at} isStamp />
        </OnArrival>
      </Part>
      <Part steps={REPLACED} until={MERGE_STEP}>
        <Travellers from={[work.at, stamp.at]} to={squash.at} />
        <PopIn delay={SQUASH_POPS_AFTER}>
          <Commit x={squash.at.x} y={squash.at.y} label='squash' side={squash.side} />
        </PopIn>
      </Part>
      <Part steps={[LOST_STEP]} until={MERGE_STEP}>
        <LostLink d={layout.lost} />
        <PopIn ms={600} delay={500}>
          <Mark {...refunds} kind='stale' />
        </PopIn>
      </Part>
      <Part steps={[MERGE_STEP]}>
        <Commit x={merge.at.x} y={merge.at.y} kind='merge' label='merge' side={merge.side} delay={300} />
        <OnArrival actor={AGENT} stop={MERGE_STOP}>
          <Landing from={stopPoint(layout.route, MERGE_STOP)} to={merge.at} />
        </OnArrival>
      </Part>
      <HoldsRing x={stamp.at.x} y={stamp.at.y} delay={500} steps={[HOLDS_STEP]} />
      <Part steps={[HOLDS_STEP]}>
        <PopCheck {...refunds} delay={700} />
        <RestRepeat everyMs={5200}>
          <Ping x={stamp.at.x} y={stamp.at.y} r={24} colour='holds' delay={400} />
        </RestRepeat>
      </Part>
      <Actor
        id={AGENT}
        route={layout.route}
        stepStops={[ABSENT, WORK_STOP, COMMIT_STOP, STAMP_STOP, STAMP_STOP, STAMP_STOP, MERGE_STOP, MERGE_STOP]}
        names={['3c9e', '0e8c', 'c2d7']}
      />
    </>
  );
};

export const MergeCommits = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

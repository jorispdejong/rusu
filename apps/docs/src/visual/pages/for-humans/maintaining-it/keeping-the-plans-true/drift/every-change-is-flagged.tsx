import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { KeptMark } from '@/visual/pages/for-humans/kept-mark';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { markOf } from '@/visual/pages/for-humans/parts';
import { StaleRing } from '@/visual/pages/for-humans/stale-ring';
import { CHIP_CORNER, WorkChip } from '@/visual/pages/for-humans/work-group';

import {
  CHANGED,
  CODE_NAMES,
  FILES,
  type FlagScene,
  PLAN_NAMES,
  TALL,
  WIDE,
  codeBox,
  linkEnds,
  planBox,
} from './every-change-scene';
import {
  BIND_STEP,
  BOUNDARY_STEP,
  CHANGE_STEP,
  GROUND_STEP,
  LABEL,
  STEPS,
  SUMMARY,
  SYNC_STEP,
} from './every-change-story';
import { FLAG_LANDS_MS, FlagRun } from './flag-run';
import { Verdict } from './verdict';

const KEEPER = 'keeper';
const CODE_STOP = 0;
const PLAN_STOP = 1;
const NEXT_CODE_STOP = 2;
const NEXT_PLAN_STOP = 3;
const KEEPER_STOPS = [ABSENT, ABSENT, ABSENT, CODE_STOP, PLAN_STOP];

const LINK_WIDTH = 3;

interface TakenInProps {
  box: Box;
  delay: number;
}

const TakenIn = ({ box, delay }: TakenInProps) => (
  <rect
    aria-hidden='true'
    data-act=''
    x={box.x - 5}
    y={box.y - 5}
    width={box.width + 10}
    height={box.height + 10}
    rx={CHIP_CORNER + 5}
    strokeWidth='2'
    className='fill-mint/30 stroke-mint'
    style={{ animation: `figure-flash 1800ms ease-out ${delay}ms both` }}
  />
);

const drawingOf = (layout: FlagScene) => {
  const changedPlan = planBox(layout, CHANGED);
  const nextPlan = planBox(layout, layout.next);

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.project} name='project' delay={100} steps={[GROUND_STEP]} />
      {FILES.map((file, order) => (
        <Flow
          key={file}
          {...linkEnds(layout, file)}
          owner='project'
          width={LINK_WIDTH}
          delay={200 + order * 250}
          phase={order * 500}
          steps={[BIND_STEP]}
        />
      ))}
      <OwnerOutline {...layout.boundary} owner='project' label='boundary' delay={100} steps={[BOUNDARY_STEP]} />
      <OwnerOutline {...layout.plans} owner='project' label='plan folders' delay={200} steps={[GROUND_STEP]} />
      {FILES.map((file, order) => (
        <WorkChip
          key={file}
          {...layout.code[file]}
          name={CODE_NAMES[file]}
          delay={300 + order * 80}
          steps={[GROUND_STEP]}
        />
      ))}
      {FILES.map((file, order) => (
        <WorkChip
          key={file}
          {...layout.plan[file]}
          name={PLAN_NAMES[file]}
          delay={450 + order * 80}
          steps={[GROUND_STEP]}
        />
      ))}
      <OnStep at={[BOUNDARY_STEP]}>
        {FILES.map((file, order) => (
          <TakenIn key={file} box={codeBox(layout, file)} delay={500 + order * 180} />
        ))}
      </OnStep>
      <Part steps={[BIND_STEP]}>
        {FILES.map((file, order) => (
          <g key={file} className={APPEAR} style={at(1100 + order * 250)}>
            <Mark {...markOf(planBox(layout, file))} kind='holds' />
          </g>
        ))}
      </Part>
      {[
        { stop: CODE_STOP, file: CHANGED },
        { stop: NEXT_CODE_STOP, file: layout.next },
      ].map(({ stop, file }) => (
        <OnArrival key={stop} actor={KEEPER} stop={stop}>
          <Flash {...codeBox(layout, file)} corner={CHIP_CORNER} />
          <FlagRun {...linkEnds(layout, file)} />
        </OnArrival>
      ))}
      <Part steps={[CHANGE_STEP]}>
        <StepGate from={CHANGE_STEP} until={SYNC_STEP}>
          <StaleRing box={changedPlan} corner={CHIP_CORNER} mark={markOf(changedPlan)} delay={FLAG_LANDS_MS - 100} />
        </StepGate>
        <StepGate from={SYNC_STEP}>
          <KeptMark
            actor={KEEPER}
            stop={PLAN_STOP}
            behindAt={CODE_STOP}
            box={changedPlan}
            corner={CHIP_CORNER}
            mark={markOf(changedPlan)}
          />
        </StepGate>
      </Part>
      <Part steps={[SYNC_STEP]}>
        <KeptMark
          actor={KEEPER}
          stop={NEXT_PLAN_STOP}
          behindAt={NEXT_CODE_STOP}
          box={nextPlan}
          corner={CHIP_CORNER}
          mark={markOf(nextPlan)}
        />
      </Part>
      <Verdict spot={layout.flagVerdict} text='the flag is certain' tone='certain' step={CHANGE_STEP} />
      <Verdict spot={layout.fixVerdict} text='the fix is cheap' tone='cheap' step={SYNC_STEP} />
      <Actor id={KEEPER} route={layout.keeper} stepStops={KEEPER_STOPS} names={['a7f2', '3c9e', 'e41b']} />
    </>
  );
};

export const EveryChangeIsFlagged = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

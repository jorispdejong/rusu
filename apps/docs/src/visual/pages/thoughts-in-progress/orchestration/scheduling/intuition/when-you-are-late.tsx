import { Travel } from '@/figure/acts/travel';
import { PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Arc, Dot, DotLabel, Lane, OpenDot } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type LanePlace,
  TALL_WIDTH,
  type Track,
  WIDE_WIDTH,
  lanesHeight,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';

const LABEL =
  'What being late does to the next time. The rent and a haircut are both due, and both are done late. By the calendar, the next rent stays on 1 April. Since last time, the next haircut moves along, because the 6 weeks count from the day it was done.';

const SUMMARY = 'late moves the next haircut, and never the next rent';

const STEPS: FigureStep[] = [
  { text: 'both are due, and both have a next time' },
  { text: 'both are done late' },
  { text: 'the next rent stays, and the next haircut moves along' },
];

const DUE_STEP = 1;
const LATE_STEP = 2;
const NEXT_STEP = 3;

const DUE = 0.1;
const DONE = 0.3;
const NEXT = 0.65;
const MOVED = NEXT + DONE - DUE;

const LABEL_DROP = 5;

const WIDE_HIGH = 124;
const TALL_HIGH = 136;

const labelSpot = (track: Track, share: number): Point => ({ ...spotOn(track, share), y: track.y + LABEL_DROP });

const drawingOf = (laneAt: (index: number) => LanePlace, height: number, pools: PoolSpot[]) => {
  const [rent, haircut] = [laneAt(0), laneAt(1)];
  const lanes = [rent, haircut];

  return (
    <>
      <Pools pools={pools} />
      <Lane place={rent} name='By the calendar' example='pay the rent' steps={[DUE_STEP]}>
        <OpenDot {...spotOn(rent.track, DUE)} delay={400} />
        <DotLabel {...labelSpot(rent.track, DUE)} text='1 March' delay={400} />
        <Part steps={[DUE_STEP, LATE_STEP]} until={NEXT_STEP}>
          <OpenDot {...spotOn(rent.track, NEXT)} delay={600} />
        </Part>
        <DotLabel {...labelSpot(rent.track, NEXT)} text='1 April' delay={600} />
      </Lane>
      <Lane place={haircut} name='Since last time' example='get a haircut' steps={[DUE_STEP]}>
        <OpenDot {...spotOn(haircut.track, DUE)} delay={400} />
        <DotLabel {...labelSpot(haircut.track, DUE)} text='due' delay={400} />
        <OpenDot {...spotOn(haircut.track, NEXT)} delay={600} />
        <Part steps={[DUE_STEP]} until={LATE_STEP}>
          <Arc track={haircut.track} span={{ from: DUE, to: NEXT }} delay={700} />
          <DotLabel {...labelSpot(haircut.track, (DUE + NEXT) / 2)} text='6 weeks' delay={900} />
        </Part>
      </Lane>
      {lanes.map(({ track }, index) => (
        <Part key={index} steps={[LATE_STEP]}>
          <Travel from={spotOn(track, DUE)} to={spotOn(track, DONE)} lift={18}>
            <PopCheck {...spotOn(track, DONE)} />
          </Travel>
          <DotLabel {...labelSpot(track, DONE)} text='done late' delay={900} />
        </Part>
      ))}
      <Part steps={[NEXT_STEP]}>
        <Dot {...spotOn(rent.track, NEXT)} delay={200} />
        <Arc track={haircut.track} span={{ from: DONE, to: MOVED }} delay={200} />
        <DotLabel {...labelSpot(haircut.track, (DONE + MOVED) / 2)} text='6 weeks' delay={400} />
        <Travel from={spotOn(haircut.track, NEXT)} to={spotOn(haircut.track, MOVED)} delay={500} lift={18}>
          <Dot {...spotOn(haircut.track, MOVED)} />
        </Travel>
      </Part>
      <NowLine
        track={rent.track}
        top={10}
        bottom={height - 10}
        stepCount={STEPS.length}
        reached={[
          { track: rent.track, shares: [DONE, NEXT] },
          { track: haircut.track, shares: [DONE, MOVED] },
        ]}
      />
    </>
  );
};

const WIDE_HEIGHT = lanesHeight(2, WIDE_HIGH);
const TALL_HEIGHT = lanesHeight(2, TALL_HIGH);

export const WhenYouAreLate = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(index => wideLane(index, WIDE_HIGH), WIDE_HEIGHT, [
        { at: { x: 640, y: 90 }, r: 240, colour: 'mint' },
        { at: { x: 260, y: 220 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(index => tallLane(index, TALL_HIGH), TALL_HEIGHT, [
        { at: { x: 180, y: 90 }, r: 200, colour: 'mint' },
        { at: { x: 180, y: 250 }, r: 190, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

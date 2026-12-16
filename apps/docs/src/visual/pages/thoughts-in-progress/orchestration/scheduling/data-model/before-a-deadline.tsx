import type { ReactNode } from 'react';

import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Dot, Lane, OpenDot } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type LanePlace,
  TALL_LANE,
  TALL_WIDTH,
  type Track,
  WIDE_WIDTH,
  lanesHeight,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';
import { OpenTime } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/open-time';

const LABEL =
  'Before a deadline. The tax return has to be in by 1 May. It shows from 10 April, so there is time to do it. You plan to do it on a Saturday, and the deadline stays where it is. When it needs a bank statement first, it waits until that arrives, while the deadline comes closer. When 1 May passes and it is not done, it is late and still has to be done.';

const SUMMARY = 'a deadline shows in time, and planning a day never moves it';

const STEPS: FigureStep[] = [
  { text: 'it shows some time before the deadline' },
  { text: 'you plan a day, and the deadline stays' },
  { text: 'it waits for something else first' },
  { text: 'after the deadline it is late, and still to do' },
];

const OPENS = 0.26;
const CLOSES = 0.7;
const PLANNED = 0.48;
const LATE = 0.9;

const Window = ({ track, from = OPENS }: { track: Track; from?: number }) => (
  <OpenTime track={track} span={{ from, to: CLOSES }} opens={from === OPENS ? '10 April' : undefined} closes='1 May' />
);

const SITUATIONS: { name: string; example: string; draw: (track: Track) => ReactNode }[] = [
  { name: 'In time', example: 'file the tax return', draw: track => <Window track={track} /> },
  {
    name: 'Planned',
    example: 'the deadline stays',
    draw: track => (
      <>
        <Window track={track} />
        <Dot {...spotOn(track, PLANNED)} label='Saturday' delay={900} />
      </>
    ),
  },
  {
    name: 'Waiting',
    example: 'first the bank statement',
    draw: track => (
      <>
        <Window track={track} from={PLANNED} />
        <OpenDot {...spotOn(track, OPENS)} label='10 April' delay={300} />
        <Dot {...spotOn(track, PLANNED)} label='it arrives' delay={900} />
      </>
    ),
  },
  {
    name: 'Late',
    example: 'and still to do',
    draw: track => (
      <>
        <Window track={track} />
        <OpenDot {...spotOn(track, LATE)} label='late' delay={900} />
      </>
    ),
  },
];

const WIDE_HIGH = 84;

const drawingOf = (laneAt: (index: number) => LanePlace, height: number, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {SITUATIONS.map(({ name, example, draw }, index) => {
      const place = laneAt(index);
      return (
        <Lane key={name} place={place} name={name} example={example} steps={[index + 1]}>
          {draw(place.track)}
        </Lane>
      );
    })}
    <NowLine track={laneAt(0).track} top={10} bottom={height - 10} stepCount={STEPS.length} reached={[]} />
  </>
);

const WIDE_HEIGHT = lanesHeight(SITUATIONS.length, WIDE_HIGH);
const TALL_HEIGHT = lanesHeight(SITUATIONS.length, TALL_LANE);

export const BeforeADeadline = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(index => wideLane(index, WIDE_HIGH), WIDE_HEIGHT, [
        { at: { x: 620, y: 200 }, r: 270, colour: 'mint' },
        { at: { x: 200, y: 120 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(tallLane, TALL_HEIGHT, [
        { at: { x: 180, y: 160 }, r: 220, colour: 'mint' },
        { at: { x: 180, y: 420 }, r: 220, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

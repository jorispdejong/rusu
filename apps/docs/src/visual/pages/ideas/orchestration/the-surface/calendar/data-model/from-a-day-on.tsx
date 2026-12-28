import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Part } from '@/figure/player/part';
import { Dot, DotLabel, Lane, OpenDot } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import {
  type LanePlace,
  TALL_LANE,
  lanesHeight,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';

const LABEL =
  'A change from a day on. The rent is paid every month on the 1st. From June it is due on the 5th. The entry on the 1st ends in May, so March, April and May stay as they were. A new entry starts on 5 June, and gives June, July and August.';

const SUMMARY = 'the old entry ends and a new one starts, so the past stays true';

const STEPS: FigureStep[] = [
  { text: 'the rent is due on the 1st of every month' },
  { text: 'from June it changes, so this entry ends in May' },
  { text: 'and a new entry starts on 5 June' },
];

const START_STEP = 1;
const END_STEP = 2;
const NEW_STEP = 3;

const MONTHS = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
const FIRST_NEW = 3;
const WIDE_LANE_HIGH = 92;
const FIFTH = 0.025;
const shareOf = (month: number): number => 0.06 + month * 0.17;

const OldEntry = ({ place }: { place: LanePlace }) => (
  <>
    <Lane place={place} name='Pay the rent' example='on the 1st' steps={[START_STEP]}>
      {MONTHS.map((month, index) => {
        const spot = spotOn(place.track, shareOf(index));
        const delay = 300 + index * 90;
        return (
          <g key={month}>
            <DotLabel {...spot} text={month} delay={delay} />
            <Part steps={[START_STEP]} until={index < FIRST_NEW ? undefined : END_STEP}>
              <Dot {...spot} delay={delay} />
            </Part>
          </g>
        );
      })}
    </Lane>
    <Part steps={[END_STEP]}>
      {MONTHS.slice(FIRST_NEW).map((month, index) => (
        <OpenDot key={month} {...spotOn(place.track, shareOf(FIRST_NEW + index))} delay={200 + index * 90} />
      ))}
    </Part>
  </>
);

const NewEntry = ({ place }: { place: LanePlace }) => (
  <Lane place={place} name='Pay the rent' example='on the 5th, from June' steps={[NEW_STEP]}>
    {MONTHS.slice(FIRST_NEW).map((month, index) => {
      const spot = spotOn(place.track, shareOf(FIRST_NEW + index) + FIFTH);
      return (
        <g key={month}>
          <Dot {...spot} delay={300 + index * 90} />
          <DotLabel {...spot} text={month} delay={300 + index * 90} />
        </g>
      );
    })}
  </Lane>
);

const drawingOf = (placeAt: (index: number) => LanePlace, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    <OldEntry place={placeAt(0)} />
    <NewEntry place={placeAt(1)} />
  </>
);

export const FromADayOn = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: lanesHeight(2, WIDE_LANE_HIGH),
      drawing: drawingOf(
        index => wideLane(index, WIDE_LANE_HIGH),
        [
          { at: { x: 680, y: 140 }, r: 250, colour: 'mint' },
          { at: { x: 200, y: 90 }, r: 220, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: lanesHeight(2, TALL_LANE),
      drawing: drawingOf(
        index => tallLane(index),
        [
          { at: { x: 200, y: 200 }, r: 190, colour: 'mint' },
          { at: { x: 150, y: 70 }, r: 180, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

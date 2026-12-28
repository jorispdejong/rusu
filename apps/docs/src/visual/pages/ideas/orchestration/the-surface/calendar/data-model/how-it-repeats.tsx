import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Dot, DotLabel, Lane } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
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
  'How it repeats. Four examples, each with its next three dates. Put the bins out every 2 weeks on Tuesday gives 2, 16 and 30 March. Write the report every month on the last Friday gives 26 March, 30 April and 28 May. Pay the rent every month on the last day gives 31 March, 30 April and 31 May. Take antibiotics every day until 8 March ends on that day.';

const SUMMARY = 'the rule is stored once, and the calendar works out the dates';

const STEPS: FigureStep[] = [
  { text: 'a repetition has a rhythm and a day' },
  { text: 'the day can be the last Friday of the month' },
  { text: 'or its last day, however long the month is' },
  { text: 'and it can have an end' },
];

const RULES = [
  { name: 'Put the bins out', rule: 'every 2 weeks, on Tuesday', dates: ['2 March', '16 March', '30 March'] },
  { name: 'Write the report', rule: 'every month, on the last Friday', dates: ['26 March', '30 April', '28 May'] },
  { name: 'Pay the rent', rule: 'every month, on the last day', dates: ['31 March', '30 April', '31 May'] },
  { name: 'Take antibiotics', rule: 'every day, until 8 March', dates: ['2 March', '3 March', '8 March, the last'] },
];

const SHARES = [0.1, 0.47, 0.84];
const WIDE_LANE_HIGH = 84;

const drawingOf = (placeAt: (index: number) => LanePlace, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {RULES.map(({ name, rule, dates }, index) => {
      const place = placeAt(index);
      return (
        <Lane key={name} place={place} name={name} example={rule} steps={[index + 1]}>
          {dates.map((date, order) => {
            const spot = spotOn(place.track, SHARES[order] ?? 0);
            return (
              <g key={date}>
                <Dot {...spot} delay={400 + order * 200} />
                <DotLabel {...spot} text={date} delay={400 + order * 200} />
              </g>
            );
          })}
        </Lane>
      );
    })}
  </>
);

export const HowItRepeats = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: lanesHeight(RULES.length, WIDE_LANE_HIGH),
      drawing: drawingOf(
        index => wideLane(index, WIDE_LANE_HIGH),
        [
          { at: { x: 660, y: 150 }, r: 260, colour: 'mint' },
          { at: { x: 200, y: 280 }, r: 230, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: lanesHeight(RULES.length, TALL_LANE),
      drawing: drawingOf(
        index => tallLane(index),
        [
          { at: { x: 180, y: 130 }, r: 200, colour: 'mint' },
          { at: { x: 180, y: 420 }, r: 200, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

import { PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Dot, DotLabel, Lane, OpenDot } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import {
  type LanePlace,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { DAYS, type Day, shareOf } from '@/visual/pages/ideas/orchestration/the-surface/calendar/week';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

const LABEL =
  'One time of it. The orders are checked every day at 8:00, and that is one entry. Monday and Tuesday are done. Wednesday is moved to 12:00, and Thursday is cancelled. Only those four days are written down. Friday, Saturday and Sunday follow from the entry, so nothing is written for them.';

const SUMMARY = 'only a time on which something happened is written down';

const STEPS: FigureStep[] = [
  { text: 'one entry gives every day' },
  { text: 'a day that is done is written down' },
  { text: 'one day can be moved' },
  { text: 'or cancelled, and the rest stays' },
];

const DONE_STEP = 2;
const MOVED_STEP = 3;
const CANCELLED_STEP = 4;

type Written = { day: Day; what: string; step: number };

const WRITTEN: Written[] = [
  { day: 'Mon', what: 'done', step: DONE_STEP },
  { day: 'Tue', what: 'done', step: DONE_STEP },
  { day: 'Wed', what: 'moved to 12:00', step: MOVED_STEP },
  { day: 'Thu', what: 'cancelled', step: CANCELLED_STEP },
];

const MOVED_SHIFT = 14;

const Mark = ({ step, spot }: { step: number; spot: Point }) => {
  if (step === DONE_STEP) return <PopCheck {...spot} delay={200} />;
  if (step === CANCELLED_STEP) return <OpenDot {...spot} owner='agent' delay={200} />;
  return <Dot x={spot.x + MOVED_SHIFT} y={spot.y} owner='agent' delay={200} />;
};

type Layout = { lane: LanePlace; card: Box; rowAt: (index: number) => Point; whatAt: (row: Point) => Point };

const drawingOf = ({ lane, card, rowAt, whatAt }: Layout, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    <Lane place={lane} name='Check the orders' example='every day at 8:00' steps={[1]}>
      {DAYS.map((day, index) => {
        const spot = spotOn(lane.track, shareOf(day));
        const written = WRITTEN.find(time => time.day === day);
        return (
          <g key={day}>
            <DotLabel {...spot} text={day} delay={300 + index * 60} />
            <Part steps={[1]} until={written?.step}>
              <Dot {...spot} owner='agent' delay={400 + index * 60} />
            </Part>
          </g>
        );
      })}
    </Lane>
    <Card box={card} name='Written down' steps={[DONE_STEP]} />
    {WRITTEN.map(({ day, what, step }, index) => {
      const row = rowAt(index);
      return (
        <Part key={day} steps={[step]}>
          <Mark step={step} spot={spotOn(lane.track, shareOf(day))} />
          <FigureText {...row} delay={400}>
            {day}
          </FigureText>
          <FigureText {...whatAt(row)} kind='note' delay={400}>
            {what}
          </FigureText>
        </Part>
      );
    })}
  </>
);

const EDGE = 16;
const GAP = 12;
const WIDE_LANE_HIGH = 92;
const TALL_LANE_HIGH = 124;

const WIDE_CARD: Box = { x: EDGE, y: EDGE + WIDE_LANE_HIGH + GAP, width: WIDE_WIDTH - EDGE * 2, height: 92 };
const TALL_CARD: Box = { x: 6, y: EDGE + TALL_LANE_HIGH + GAP, width: TALL_WIDTH - 12, height: 164 };

export const OneTime = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_CARD.y + WIDE_CARD.height + EDGE,
      drawing: drawingOf(
        {
          lane: wideLane(0, WIDE_LANE_HIGH),
          card: WIDE_CARD,
          rowAt: index => ({ x: 320 + index * 148, y: WIDE_CARD.y + 42 }),
          whatAt: ({ x, y }) => ({ x, y: y + 22 }),
        },
        [
          { at: { x: 640, y: 120 }, r: 250, colour: 'mint' },
          { at: { x: 180, y: 100 }, r: 220, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_CARD.y + TALL_CARD.height + EDGE,
      drawing: drawingOf(
        {
          lane: tallLane(0, TALL_LANE_HIGH),
          card: TALL_CARD,
          rowAt: index => ({ x: 24, y: TALL_CARD.y + 62 + index * 27 }),
          whatAt: ({ x, y }) => ({ x: x + 56, y }),
        },
        [
          { at: { x: 180, y: 90 }, r: 190, colour: 'mint' },
          { at: { x: 180, y: 260 }, r: 190, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

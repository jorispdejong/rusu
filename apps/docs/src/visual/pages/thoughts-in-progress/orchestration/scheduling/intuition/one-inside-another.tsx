import { cn } from '@rusu/ui/class-names';

import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { Arc, DotLabel, Dots, Lane } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type LanePlace,
  TALL_WIDTH,
  type Track,
  WIDE_WIDTH,
  along,
  lanesHeight,
  tallLane,
  wideLane,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';

const LABEL =
  'One schedule inside another. A medicated shampoo is used in a round that comes back every 6 months. One round opens up, and inside it stands a schedule of its own: every day, for 14 days. Then nothing happens until the next round.';

const SUMMARY = 'every day for 2 weeks, and that every 6 months';

const STEPS: FigureStep[] = [
  { text: 'a round of shampoo, in March' },
  { text: 'inside the round: every day, for 14 days' },
  { text: 'the whole round comes back after 6 months' },
];

const ROUND_STEP = 1;
const INSIDE_STEP = 2;
const BACK_STEP = 3;

const ROUNDS = [0.14, 0.7];
const ROUND_SHARE = 0.06;
const ROUND_RISE = 15;
const DAYS = Array.from({ length: 14 }, (_, index) => 0.02 + index * (0.96 / 13));

const WIDE_HIGH = 120;
const TALL_HIGH = 152;
const TALL_TRACK_DROP = 16;

interface RoundProps {
  track: Track;
  share: number;
  label: string;
}

const Round = ({ track, share, label }: RoundProps) => (
  <g className={APPEAR} style={at(400)}>
    <rect
      x={along(track, share)}
      y={track.y - ROUND_RISE}
      width={track.width * ROUND_SHARE}
      height={ROUND_RISE * 2}
      rx='8'
      className='fill-blue/75'
    />
    <DotLabel x={along(track, share + ROUND_SHARE / 2)} y={track.y + 8} text={label} />
  </g>
);

const Opening = ({ from, to }: { from: Track; to: Track }) => {
  const top = from.y + ROUND_RISE;
  const bottom = to.y - ROUND_RISE - 6;
  const [left, right] = [along(from, ROUNDS[0] ?? 0), along(from, (ROUNDS[0] ?? 0) + ROUND_SHARE)];

  return (
    <path
      d={`M ${left} ${top} L ${to.x - 10} ${bottom} H ${to.x + to.width + 10} L ${right} ${top} Z`}
      className={cn('fill-blue/10', FADE)}
      style={at(100)}
    />
  );
};

const drawingOf = (laneAt: (index: number) => LanePlace, height: number, pools: PoolSpot[]) => {
  const [outer, inner] = [laneAt(0), laneAt(1)];

  return (
    <>
      <Pools pools={pools} />
      <Lane place={outer} name='Every 6 months' example='a round of medicated shampoo' steps={[ROUND_STEP]}>
        <Round track={outer.track} share={ROUNDS[0] ?? 0} label='March' />
      </Lane>
      <Lane place={inner} name='Every day, 14 times' example='inside one round' steps={[INSIDE_STEP]}>
        <rect
          x={inner.track.x - 10}
          y={inner.track.y - ROUND_RISE - 6}
          width={inner.track.width + 20}
          height={ROUND_RISE * 2 + 12}
          rx='16'
          className={cn('fill-blue/10', FADE)}
        />
        <Dots track={inner.track} shares={DAYS} delay={500} />
        <DotLabel x={along(inner.track, DAYS[0] ?? 0) + 12} y={inner.track.y + 14} text='day 1' delay={600} />
        <DotLabel x={along(inner.track, DAYS[13] ?? 1) - 14} y={inner.track.y + 14} text='day 14' delay={2200} />
      </Lane>
      <Part steps={[INSIDE_STEP]}>
        <Opening from={outer.track} to={inner.track} />
      </Part>
      <Part steps={[BACK_STEP]}>
        <Arc
          track={{ ...outer.track, y: outer.track.y - 8 }}
          span={{ from: (ROUNDS[0] ?? 0) + ROUND_SHARE / 2, to: (ROUNDS[1] ?? 0) + ROUND_SHARE / 2 }}
        />
        <DotLabel
          x={along(outer.track, ((ROUNDS[0] ?? 0) + (ROUNDS[1] ?? 0) + ROUND_SHARE) / 2)}
          y={outer.track.y + 8}
          text='6 months'
          delay={400}
        />
        <Round track={outer.track} share={ROUNDS[1] ?? 0} label='September' />
      </Part>
      <NowLine
        track={inner.track}
        top={inner.card.y + 6}
        bottom={height - 10}
        stepCount={STEPS.length}
        reached={[{ track: inner.track, shares: DAYS }]}
      />
    </>
  );
};

const WIDE_HEIGHT = lanesHeight(2, WIDE_HIGH);
const TALL_HEIGHT = lanesHeight(2, TALL_HIGH);

const lowLane = (index: number): LanePlace => {
  const place = tallLane(index, TALL_HIGH);
  return { ...place, track: { ...place.track, y: place.track.y + TALL_TRACK_DROP } };
};

export const OneInsideAnother = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(index => wideLane(index, WIDE_HIGH), WIDE_HEIGHT, [
        { at: { x: 560, y: 190 }, r: 260, colour: 'mint' },
        { at: { x: 200, y: 80 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(lowLane, TALL_HEIGHT, [
        { at: { x: 180, y: 240 }, r: 200, colour: 'mint' },
        { at: { x: 180, y: 70 }, r: 180, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

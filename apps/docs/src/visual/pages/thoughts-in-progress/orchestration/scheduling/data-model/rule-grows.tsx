import { cn } from '@rusu/ui/class-names';

import { Travel } from '@/figure/acts/travel';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { Dot, DotLabel, Dots, Lane } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type Box,
  type LanePlace,
  TALL_WIDTH,
  type Track,
  WIDE_WIDTH,
  along,
  spotOn,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';

import { Card } from './card';

const LABEL =
  'A rule for the rent grows part by part. When: each month, on day 1. Open: from the moment the last one closes until the day itself, so it can be paid early. Missed: each one still counts. From June: the day changes to 5, and the earlier months stay as they were. Every part that is left out has a plain default.';

const SUMMARY = 'every part adds one thing to the rule';

const STEPS: FigureStep[] = [
  { text: 'when: each month, on day 1' },
  { text: 'open: from the last one until that day' },
  { text: 'missed: each one still counts' },
  { text: 'from June: on day 5' },
];

const PARTS = [
  { name: 'When', note: 'each month, day 1' },
  { name: 'Open', note: 'since the last one' },
  { name: 'Missed', note: 'each still counts' },
  { name: 'From June', note: 'day 5' },
];

const WHEN_STEP = 1;
const OPEN_STEP = 2;
const MISSED_STEP = 3;
const CHANGE_STEP = 4;

const KEPT = [0.1, 0.31, 0.52];
const OLD = [0.71, 0.9];
const LATER = [0.765, 0.955];
const MONTHS = ['1 Mar', '1 Apr', '1 May'];
const MISSED = [0.1, 0.31];

const BAR_RISE = 12;
const BAR_GAP = 0.02;
const RING = 13;
const LABEL_DROP = 8;

interface OpenBarProps {
  track: Track;
  from: number;
  to: number;
  delay: number;
}

const OpenBar = ({ track, from, to, delay }: OpenBarProps) => (
  <rect
    x={along(track, from + BAR_GAP)}
    y={track.y - BAR_RISE}
    width={track.width * (to - from - BAR_GAP)}
    height={BAR_RISE * 2}
    rx='8'
    className={cn('fill-mint/55', FADE)}
    style={at(delay)}
  />
);

const OpenBars = ({ track, closes }: { track: Track; closes: number[] }) =>
  closes.map((close, index) => (
    <OpenBar key={close} track={track} from={closes[index - 1] ?? -BAR_GAP} to={close} delay={200 + index * 130} />
  ));

interface MonthsProps {
  track: Track;
  shares: number[];
  names: string[];
  delay: number;
}

const Months = ({ track, shares, names, delay }: MonthsProps) =>
  shares.map((share, index) => (
    <DotLabel
      key={share}
      x={along(track, share)}
      y={track.y + LABEL_DROP}
      text={names[index] ?? ''}
      delay={delay + index * 130}
    />
  ));

const drawingOf = (lane: LanePlace, boxes: Box[], pools: PoolSpot[]) => {
  const { track } = lane;

  return (
    <>
      <Pools pools={pools} />
      <Lane place={lane} name='Pay the rent' example='one rule' steps={[WHEN_STEP]}>
        <Part steps={[OPEN_STEP, MISSED_STEP]} until={CHANGE_STEP}>
          <OpenBars track={track} closes={[...KEPT, ...OLD]} />
        </Part>
        <Part steps={[CHANGE_STEP]}>
          <OpenBars track={track} closes={[...KEPT, ...LATER]} />
        </Part>
        <Dots track={track} shares={KEPT} />
        <Months track={track} shares={KEPT} names={MONTHS} delay={500} />
        <Part steps={[WHEN_STEP, OPEN_STEP, MISSED_STEP]} until={CHANGE_STEP}>
          <Dots track={track} shares={OLD} delay={800} />
          <Months track={track} shares={OLD} names={['1 Jun', '1 Jul']} delay={900} />
        </Part>
      </Lane>
      <Part steps={[MISSED_STEP]}>
        {MISSED.map((share, index) => (
          <g key={share} className={FADE} style={at(300 + index * 200)}>
            <circle
              cx={along(track, share)}
              cy={track.y}
              r={RING}
              strokeWidth='2'
              strokeDasharray='4 4'
              className='fill-none stroke-ink/60'
            />
            <DotLabel x={along(track, share)} y={track.y - 46} text='owed' />
          </g>
        ))}
      </Part>
      <Part steps={[CHANGE_STEP]}>
        {LATER.map((share, index) => (
          <Travel key={share} from={spotOn(track, OLD[index] ?? share)} to={spotOn(track, share)} delay={200} lift={14}>
            <Dot {...spotOn(track, share)} />
          </Travel>
        ))}
        <Months track={track} shares={LATER} names={['5 Jun', '5 Jul']} delay={900} />
      </Part>
      {PARTS.map((part, index) => {
        const box = boxes[index];
        return box && <Card key={part.name} box={box} {...part} steps={[index + 1]} />;
      })}
      <NowLine
        track={track}
        top={lane.card.y + 6}
        bottom={lane.card.y + lane.card.height + 4}
        stepCount={STEPS.length}
        reached={[{ track, shares: [...KEPT, ...LATER] }]}
      />
    </>
  );
};

const PART_HIGH = 72;
const GAP = 10;
const EDGE = 16;
const WIDE_LANE_HIGH = 124;
const TALL_LANE_HIGH = 148;
const WIDE_PART = (WIDE_WIDTH - EDGE * 2 - GAP * 3) / 4;
const TALL_PART = (TALL_WIDTH - 12 - GAP) / 2;

const wideLanePlace: LanePlace = {
  card: { x: EDGE, y: EDGE, width: WIDE_WIDTH - EDGE * 2, height: WIDE_LANE_HIGH },
  name: { x: 40, y: 74 },
  example: { x: 40, y: 95 },
  track: { x: 270, y: 80, width: 630 },
};

const tallLanePlace: LanePlace = {
  card: { x: 6, y: EDGE, width: TALL_WIDTH - 12, height: TALL_LANE_HIGH },
  name: { x: 24, y: 46 },
  example: { x: 24, y: 66 },
  track: { x: 26, y: 120, width: 308 },
};

export const RuleGrows = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: EDGE * 2 + WIDE_LANE_HIGH + GAP + PART_HIGH,
      drawing: drawingOf(
        wideLanePlace,
        PARTS.map((_, index) => ({
          x: EDGE + index * (WIDE_PART + GAP),
          y: EDGE + WIDE_LANE_HIGH + GAP,
          width: WIDE_PART,
          height: PART_HIGH,
        })),
        [
          { at: { x: 600, y: 80 }, r: 250, colour: 'mint' },
          { at: { x: 240, y: 190 }, r: 220, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + TALL_LANE_HIGH + (GAP + PART_HIGH) * 2,
      drawing: drawingOf(
        tallLanePlace,
        PARTS.map((_, index) => ({
          x: 6 + (index % 2) * (TALL_PART + GAP),
          y: EDGE + TALL_LANE_HIGH + GAP + Math.floor(index / 2) * (PART_HIGH + GAP),
          width: TALL_PART,
          height: PART_HIGH,
        })),
        [
          { at: { x: 180, y: 90 }, r: 200, colour: 'mint' },
          { at: { x: 180, y: 260 }, r: 190, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

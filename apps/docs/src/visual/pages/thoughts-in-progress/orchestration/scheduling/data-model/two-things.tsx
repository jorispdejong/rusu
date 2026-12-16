import { cn } from '@rusu/ui/class-names';

import { Travel } from '@/figure/acts/travel';
import { PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { Arc, Dot, DotLabel, Lane, OpenDot } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type Box,
  type LanePlace,
  TALL_WIDTH,
  type Track,
  WIDE_WIDTH,
  along,
  lanesHeight,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';

import { Card, Chip } from './card';

const LABEL =
  'Two things are stored: the rule and what happened. The rule says to get a haircut 6 weeks after the last one. It was done on 1 March, so the next one is worked out as 12 April. It is done on 20 April, so the next one becomes 1 June. That one is moved to 12 June, and only the move is written down. No next date is ever stored.';

const SUMMARY = 'the rule and what happened are stored, and the next date follows';

const STEPS: FigureStep[] = [
  { text: 'the rule: a haircut, 6 weeks after the last one' },
  { text: 'done on 1 March, so the next is 12 April' },
  { text: 'done on 20 April, so the next is 1 June' },
  { text: 'moved, so the next is 12 June' },
];

const RULE_STEP = 1;
const FIRST_STEP = 2;
const AGAIN_STEP = 3;
const MOVE_STEP = 4;

const FIRST = 0.05;
const DUE = 0.41;
const AGAIN = 0.479;
const MOVE = 0.736;
const NEXT = 0.839;
const MOVED = 0.933;

const FACT_LABEL_DROP = 5;
const REACH_TOP = 38;
const REACH_BOTTOM = 10;

const WIDE_HIGH = 100;
const TALL_HIGH = 128;

interface ReachProps {
  from: Track;
  bottom: number;
  share: number;
}

const Reach = ({ from, bottom, share }: ReachProps) => (
  <line
    x1={along(from, share)}
    x2={along(from, share)}
    y1={from.y + REACH_TOP}
    y2={bottom}
    strokeWidth='2'
    strokeLinecap='round'
    strokeDasharray='2 6'
    className={cn('stroke-blue/60', FADE)}
    style={at(700)}
  />
);

interface FactProps {
  track: Track;
  share: number;
  label: string;
}

const Fact = ({ track, share, label }: FactProps) => (
  <>
    <Travel from={{ x: along(track, share), y: track.y - 30 }} to={spotOn(track, share)} lift={10}>
      <PopCheck {...spotOn(track, share)} />
    </Travel>
    <DotLabel x={along(track, share)} y={track.y + FACT_LABEL_DROP} text={label} delay={300} />
  </>
);

const ruleChips = ({ card, track }: LanePlace, isWide: boolean): [Box, Box] => {
  const y = isWide ? card.y + (card.height - 56) / 2 : card.y + 60;
  const split = isWide ? 190 : 112;
  return [
    { x: track.x - 10, y, width: split, height: 56 },
    { x: track.x + split, y, width: (isWide ? 280 : track.width + 10) - (isWide ? 0 : split), height: 56 },
  ];
};

const drawingOf = (laneAt: (index: number) => LanePlace, isWide: boolean, height: number, pools: PoolSpot[]) => {
  const [rule, facts, next] = [laneAt(0), laneAt(1), laneAt(2)];
  const reachBottom = isWide ? next.track.y - REACH_BOTTOM : next.card.y;
  const [work, when] = ruleChips(rule, isWide);

  return (
    <>
      <Pools pools={pools} />
      <Card box={rule.card} name='The rule' note={isWide ? 'stored: you write it once' : undefined} steps={[RULE_STEP]}>
        <Chip box={work} name='What' note='a haircut' delay={300} />
        <Chip box={when} name='When' note='6 weeks after the last' delay={600} />
      </Card>
      <Lane place={facts} name='What happened' example='stored: only added to' steps={[FIRST_STEP]}>
        <Fact track={facts.track} share={FIRST} label='1 March' />
      </Lane>
      <Lane place={next} name='What comes next' example='never stored: worked out' steps={[FIRST_STEP]}>
        <Reach from={facts.track} bottom={reachBottom} share={FIRST} />
        <Arc track={next.track} span={{ from: FIRST, to: DUE }} label='6 weeks' delay={1100} />
        <Part steps={[FIRST_STEP]} until={AGAIN_STEP}>
          <Dot {...spotOn(next.track, DUE)} label='12 April' delay={1500} />
        </Part>
      </Lane>
      <Part steps={[AGAIN_STEP]}>
        <OpenDot {...spotOn(next.track, DUE)} label='12 April' />
        <Fact track={facts.track} share={AGAIN} label='20 April' />
        <Reach from={facts.track} bottom={reachBottom} share={AGAIN} />
        <Arc track={next.track} span={{ from: AGAIN, to: NEXT }} label='6 weeks' delay={1100} />
        <Part steps={[AGAIN_STEP]} until={MOVE_STEP}>
          <Dot {...spotOn(next.track, NEXT)} label='1 June' delay={1500} />
        </Part>
      </Part>
      <Part steps={[MOVE_STEP]}>
        <OpenDot {...spotOn(next.track, NEXT)} />
        <Fact track={facts.track} share={MOVE} label='moved' />
        <Travel from={spotOn(next.track, NEXT)} to={spotOn(next.track, MOVED)} delay={900} lift={18}>
          <Dot {...spotOn(next.track, MOVED)} />
        </Travel>
        <DotLabel {...spotOn(next.track, MOVED)} text='12 June' delay={1500} />
      </Part>
      <NowLine
        track={facts.track}
        top={facts.card.y + 6}
        bottom={height - 10}
        stepCount={STEPS.length}
        reached={[
          { track: facts.track, shares: [FIRST, AGAIN, MOVE] },
          { track: next.track, shares: [MOVED] },
        ]}
      />
    </>
  );
};

const WIDE_HEIGHT = lanesHeight(3, WIDE_HIGH);
const TALL_HEIGHT = lanesHeight(3, TALL_HIGH);

export const TwoThings = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(index => wideLane(index, WIDE_HIGH), true, WIDE_HEIGHT, [
        { at: { x: 660, y: 250 }, r: 260, colour: 'mint' },
        { at: { x: 260, y: 90 }, r: 230, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(index => tallLane(index, TALL_HIGH), false, TALL_HEIGHT, [
        { at: { x: 180, y: 330 }, r: 200, colour: 'mint' },
        { at: { x: 180, y: 90 }, r: 190, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

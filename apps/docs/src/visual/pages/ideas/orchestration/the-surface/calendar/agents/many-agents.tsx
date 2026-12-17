import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Ping } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import { Dot, DotLabel, Dots, Lane } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import {
  type Box,
  type LanePlace,
  TALL_WIDTH,
  WIDE_WIDTH,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { NowLine } from '@/visual/pages/ideas/orchestration/the-surface/calendar/now-line';

import { onCard, walkThrough } from './talk';

const LABEL =
  'Many agents, one calendar. Three agents work in three places: one on a passport, one in the shop and one in move-abroad. All three use the same calendar, and all three look at it at once. One wants Friday at 10:00, and two want Saturday at 10:00. The changes go in one after another, so the passport gets Friday and the shop gets Saturday. The calendar refuses the third, because that time is taken now. The agent looks again and takes Sunday.';

const SUMMARY = 'the calendar refuses a time of yours that is already taken';

const STEPS: FigureStep[] = [
  { text: 'three agents in three places, and one calendar' },
  { text: 'all three look at once, and two want the same time' },
  { text: 'the changes go in one after another' },
  { text: 'who comes second is refused, because the time is taken' },
  { text: 'it looks again and takes the next free time' },
];

const START_STEP = 1;
const LOOK_STEP = 2;
const PLAN_STEP = 3;
const TAKEN_STEP = 4;
const AGAIN_STEP = 5;

type Line = { text: string; steps: number[]; until?: number };

type Worker = {
  id: string;
  name: string;
  note: string;
  lines: Line[];
  stops: number[];
  day: number;
  plannedAt: number;
  delay: number;
};

const WORKERS: Worker[] = [
  {
    id: '8a4f',
    name: 'passport.md',
    note: 'pick up the passport',
    lines: [
      { text: 'Friday at 10:00?', steps: [LOOK_STEP], until: PLAN_STEP },
      { text: 'Friday at 10:00 it is', steps: [PLAN_STEP] },
    ],
    stops: [0, 1, 2, 2, 2],
    day: 4,
    plannedAt: PLAN_STEP,
    delay: 100,
  },
  {
    id: '3c9e',
    name: 'shop/',
    note: 'take the photos',
    lines: [
      { text: 'Saturday at 10:00?', steps: [LOOK_STEP], until: PLAN_STEP },
      { text: 'Saturday at 10:00 it is', steps: [PLAN_STEP] },
    ],
    stops: [0, 1, 2, 2, 2],
    day: 5,
    plannedAt: PLAN_STEP,
    delay: 1100,
  },
  {
    id: '5e21',
    name: 'move-abroad/',
    note: 'visit a flat',
    lines: [
      { text: 'Saturday at 10:00?', steps: [LOOK_STEP, PLAN_STEP], until: TAKEN_STEP },
      { text: 'Refused, it is taken', steps: [TAKEN_STEP], until: AGAIN_STEP },
      { text: 'Sunday at 10:00 it is', steps: [AGAIN_STEP] },
    ],
    stops: [0, 1, 1, 2, 3],
    day: 6,
    plannedAt: AGAIN_STEP,
    delay: 100,
  },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const shareOf = (day: number): number => 0.06 + day * (0.88 / (DAYS.length - 1));
const PLANNED = [0, 1, 3].map(shareOf);
const SATURDAY = shareOf(5);
const LINE_DROP = 82;
const LINE_INSET = 18;

type Layout = {
  width: number;
  height: number;
  cards: Box[];
  lane: LanePlace;
  laneSpots: Point[];
  pools: PoolSpot[];
};

interface WorkerCardProps {
  worker: Worker;
  box: Box;
}

const WorkerCard = ({ worker, box }: WorkerCardProps) => (
  <Card box={box} name={worker.name} note={worker.note} steps={[START_STEP]}>
    {worker.lines.map(({ text, steps, until }) => (
      <Part key={text} steps={steps} until={until}>
        <FigureText x={box.x + LINE_INSET} y={box.y + LINE_DROP} delay={200}>
          {text}
        </FigureText>
      </Part>
    ))}
  </Card>
);

interface PlannedDotProps {
  worker: Worker;
  from: Box;
  to: Point;
}

const PlannedDot = ({ worker, from, to }: PlannedDotProps) => (
  <Part steps={[worker.plannedAt]}>
    <Travel from={{ x: from.x + LINE_INSET + 8, y: from.y + LINE_DROP }} to={to} delay={worker.delay} lift={10}>
      <Dot {...to} />
    </Travel>
  </Part>
);

const drawingOf = ({ width, cards, lane, laneSpots, pools }: Layout) => {
  const { track } = lane;
  const saturday = spotOn(track, SATURDAY);

  return (
    <>
      <Pools pools={pools} />
      <Lane place={lane} name='Your week' example='one for everything' steps={[START_STEP]}>
        <Dots track={track} shares={PLANNED} delay={500} />
        {DAYS.map((day, index) => (
          <DotLabel key={day} {...spotOn(track, shareOf(index))} text={day} delay={500 + index * 90} />
        ))}
      </Lane>
      {WORKERS.map((worker, index) => {
        const box = cards[index];
        return box && <WorkerCard key={worker.id} worker={worker} box={box} />;
      })}
      {WORKERS.map((worker, index) => {
        const box = cards[index];
        return box && <PlannedDot key={worker.id} worker={worker} from={box} to={spotOn(track, shareOf(worker.day))} />;
      })}
      <Part steps={[TAKEN_STEP]} until={AGAIN_STEP}>
        <Ping {...saturday} r={14} delay={100} />
        <Ping {...saturday} r={14} delay={700} />
      </Part>
      <NowLine
        track={track}
        top={lane.card.y + 4}
        bottom={lane.card.y + lane.card.height + 4}
        stepCount={STEPS.length}
        reached={[{ track, shares: [...PLANNED, ...WORKERS.map(({ day }) => shareOf(day))] }]}
      />
      {WORKERS.map((worker, index) => {
        const box = cards[index];
        const atLane = laneSpots[index];
        if (!box || !atLane) return null;
        const atCard = onCard(box);
        return (
          <Actor
            key={worker.id}
            id={worker.id}
            route={walkThrough({ x: width + 50, y: atCard.y }, [atCard, atLane, atCard, atLane])}
            stepStops={worker.stops}
            names={[worker.id]}
            delay={0}
          />
        );
      })}
    </>
  );
};

const TOP = 16;
const GAP = 10;
const LANE_GAP = 34;
const CARD_HIGH = 100;
const WIDE_CARD = (WIDE_WIDTH - 32 - GAP * 2) / 3;
const WIDE_LANE_HIGH = 124;
const TALL_LANE_HIGH = 150;
const TALL_TRACK_DROP = 18;
const LANE_SPOT_DROP = 18;

const widePlaces = (): Layout => {
  const laneTop = TOP + CARD_HIGH + LANE_GAP;
  const cards = WORKERS.map((_, index) => ({
    x: 16 + index * (WIDE_CARD + GAP),
    y: TOP,
    width: WIDE_CARD,
    height: CARD_HIGH,
  }));
  const lane = wideLane(0, WIDE_LANE_HIGH, laneTop);

  return {
    width: WIDE_WIDTH,
    height: laneTop + WIDE_LANE_HIGH + 16,
    cards,
    lane: { ...lane, track: { ...lane.track, y: lane.track.y + 14 } },
    laneSpots: cards.map(card => ({ x: onCard(card).x, y: laneTop + LANE_SPOT_DROP })),
    pools: [
      { at: { x: 640, y: 200 }, r: 260, colour: 'mint' },
      { at: { x: 220, y: 70 }, r: 220, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const laneTop = TOP + (CARD_HIGH + GAP) * WORKERS.length - GAP + LANE_GAP;
  const lane = tallLane(0, TALL_LANE_HIGH, laneTop);

  return {
    width: TALL_WIDTH,
    height: laneTop + TALL_LANE_HIGH + 16,
    cards: WORKERS.map((_, index) => ({
      x: 6,
      y: TOP + index * (CARD_HIGH + GAP),
      width: TALL_WIDTH - 12,
      height: CARD_HIGH,
    })),
    lane: { ...lane, track: { ...lane.track, y: lane.track.y + TALL_TRACK_DROP } },
    laneSpots: [192, 258, 324].map(x => ({ x, y: laneTop + LANE_SPOT_DROP + 10 })),
    pools: [
      { at: { x: 180, y: 420 }, r: 210, colour: 'mint' },
      { at: { x: 180, y: 120 }, r: 200, colour: 'cyan' },
    ],
  };
};

const WIDE = widePlaces();
const TALL = tallPlaces();

export const ManyAgents = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Ping } from '@/figure/drawings/effects';
import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { routeThrough } from '@/visual/pages/ideas/orchestration/parts';
import { Dot, DotLabel, Dots, Lane } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import { spotOn } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { NowLine } from '@/visual/pages/ideas/orchestration/the-surface/calendar/now-line';
import { DAYS, type Day, shareOf } from '@/visual/pages/ideas/orchestration/the-surface/calendar/week';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

import { type Layout, TALL, WIDE } from './many-agents-layout';
import { onCard } from './talk';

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
  day: Day;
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
    day: 'Fri',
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
    day: 'Sat',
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
    day: 'Sun',
    plannedAt: AGAIN_STEP,
    delay: 100,
  },
];

const PLANNED = (['Mon', 'Tue', 'Thu'] as const).map(shareOf);
const SATURDAY = shareOf('Sat');
const LINE_DROP = 82;

interface WorkerCardProps {
  worker: Worker;
  box: Box;
}

const WorkerCard = ({ worker, box }: WorkerCardProps) => (
  <Card box={box} name={worker.name} note={worker.note} steps={[START_STEP]}>
    {worker.lines.map(({ text, steps, until }) => (
      <Part key={text} steps={steps} until={until}>
        <FigureText x={box.x + CARD_INSET} y={box.y + LINE_DROP} delay={200}>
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
    <Travel from={{ x: from.x + CARD_INSET + 8, y: from.y + LINE_DROP }} to={to} delay={worker.delay} lift={10}>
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
          <DotLabel key={day} {...spotOn(track, shareOf(day))} text={day} delay={500 + index * 90} />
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
            route={routeThrough({ x: width + 50, y: atCard.y }, [atCard, atLane, atCard, atLane])}
            stepStops={worker.stops}
            names={[worker.id]}
            delay={0}
          />
        );
      })}
    </>
  );
};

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

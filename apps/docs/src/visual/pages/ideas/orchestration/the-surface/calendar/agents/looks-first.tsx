import { cn } from '@rusu/ui/class-names';

import { Actor } from '@/figure/agent/actor';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { ASSISTANT, routeThrough } from '@/visual/pages/ideas/orchestration/parts';
import { Dot, DotLabel, Dots, Lane } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import { along, spotOn } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { NowLine } from '@/visual/pages/ideas/orchestration/the-surface/calendar/now-line';
import { DAYS, type Day, shareOf } from '@/visual/pages/ideas/orchestration/the-surface/calendar/week';

import { Conversation, type Saying, type Talk, besideSaying, onCard, talksOf } from './talk';

const LABEL =
  'An agent looks first. The user asks when they can help Sam move. The agent looks at the week of the user. Monday to Friday each hold something, and Saturday is free. The agent suggests Saturday. The user says yes, and only then the agent plans it as an event.';

const SUMMARY = 'the agent looks at the week before it suggests a day';

const STEPS: FigureStep[] = [
  { text: 'the user asks when they can help Sam move' },
  { text: 'looks at the week', agent: ASSISTANT },
  { text: 'suggests the free day', agent: ASSISTANT },
  { text: 'the user says yes' },
  { text: 'plans it', agent: ASSISTANT },
];

const LOOK_STEP = 2;
const FREE_STEP = 3;
const PLAN_STEP = 5;

const SAYINGS: Saying[] = [
  { by: 'user', lines: ['When can I help Sam move?'], step: 1 },
  { by: 'agent', lines: ['Saturday.', 'You have nothing that day.'], step: 3 },
  { by: 'user', lines: ['Yes, do that.'], step: 4 },
];

const FREE_DAY: Day = 'Sat';
const BUSY = DAYS.filter(day => day !== FREE_DAY).map(shareOf);
const FREE = shareOf(FREE_DAY);
const FREE_HALF = 0.06;
const FREE_RISE = 12;

const drawingOf = (talk: Talk, pools: PoolSpot[]) => {
  const { lane } = talk;
  const { track } = lane;
  const onLane = onCard(lane.card);
  const start = besideSaying(talk, 0);

  return (
    <>
      <Pools pools={pools} />
      <Conversation talk={talk} />
      <Lane place={lane} name='Your week' example='all that is planned' steps={[LOOK_STEP]}>
        <Dots track={track} shares={BUSY} delay={300} />
        {DAYS.map((day, index) => (
          <DotLabel key={day} {...spotOn(track, shareOf(day))} text={day} delay={300 + index * 90} />
        ))}
      </Lane>
      <Part steps={[FREE_STEP]}>
        <rect
          x={along(track, FREE - FREE_HALF)}
          y={track.y - FREE_RISE}
          width={track.width * FREE_HALF * 2}
          height={FREE_RISE * 2}
          rx='12'
          strokeWidth='1.5'
          className={cn('fill-mint/55 stroke-mint', FADE)}
          style={at(100)}
        />
      </Part>
      <Part steps={[PLAN_STEP]}>
        <Dot {...spotOn(track, FREE)} delay={200} />
      </Part>
      <NowLine
        track={track}
        top={lane.card.y + 4}
        bottom={lane.card.y + lane.card.height + 4}
        stepCount={STEPS.length}
        reached={[{ track, shares: [...BUSY, FREE] }]}
      />
      <Actor
        id={ASSISTANT}
        route={routeThrough({ x: talk.width + 50, y: start.y }, [start, onLane, besideSaying(talk, 1), onLane])}
        stepStops={[0, 1, 2, 2, 3]}
        names={[ASSISTANT]}
        delay={0}
      />
    </>
  );
};

const TALKS = talksOf(SAYINGS);

export const LooksFirst = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: TALKS.wide.width,
      height: TALKS.wide.height,
      drawing: drawingOf(TALKS.wide, [
        { at: { x: 700, y: 210 }, r: 250, colour: 'mint' },
        { at: { x: 240, y: 70 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALKS.tall.width,
      height: TALKS.tall.height,
      drawing: drawingOf(TALKS.tall, [
        { at: { x: 220, y: 270 }, r: 200, colour: 'mint' },
        { at: { x: 140, y: 70 }, r: 190, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { Part } from '@/figure/player/part';
import { ASSISTANT, routeThrough } from '@/visual/pages/ideas/orchestration/parts';
import { Arc, Dot, DotLabel, Lane } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import { spotOn } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { NowLine } from '@/visual/pages/ideas/orchestration/the-surface/calendar/now-line';

import { Conversation, type Saying, type Talk, besideSaying, onCard, talksOf } from './talk';

const LABEL =
  'You say something. The user had a haircut today and wants one every 6 weeks. The agent plans one reminder, 6 weeks from now, and the calendar answers that this is 12 April. The agent reads it back. The user hears that it is too soon and says every 8 weeks. The agent moves the reminder to 26 April and reads that back too. The next reminder comes after the user pressed Done.';

const SUMMARY = 'the agent plans it, and reads back the date that comes out';

const STEPS: FigureStep[] = [
  { text: 'the user wants a haircut every 6 weeks' },
  { text: 'plans a reminder, 6 weeks from now', agent: ASSISTANT },
  { text: 'reads back the date that comes out', agent: ASSISTANT },
  { text: 'the user meant every 8 weeks' },
  { text: 'moves the reminder, and the date follows', agent: ASSISTANT },
  { text: 'reads it back again', agent: ASSISTANT },
];

const RULE_STEP = 2;
const CHANGE_STEP = 5;

const SAYINGS: Saying[] = [
  { by: 'user', lines: ['I just had a haircut.', 'I want one every 6 weeks.'], step: 1 },
  { by: 'agent', lines: ['I remind you on 12 April,', 'and again 6 weeks after that one.'], step: 3 },
  { by: 'user', lines: ['Too soon. Make it 8 weeks.'], step: 4 },
  { by: 'agent', lines: ['Then it is 26 April.'], step: 6 },
];

const FIRST_REPLY = 1;
const LAST_REPLY = 3;

const DONE = 0.08;
const SOON = 0.62;
const LATER = 0.8;

const drawingOf = (talk: Talk, pools: PoolSpot[]) => {
  const { lane } = talk;
  const { track } = lane;
  const onLane = onCard(lane.card);
  const replies = [FIRST_REPLY, LAST_REPLY].map(index => besideSaying(talk, index));
  const [first, last] = [replies[0] ?? onLane, replies[1] ?? onLane];
  const start = besideSaying(talk, 0);

  return (
    <>
      <Pools pools={pools} />
      <Conversation talk={talk} />
      <Lane place={lane} name='Haircut' example='one reminder at a time' steps={[RULE_STEP]}>
        <PopCheck {...spotOn(track, DONE)} delay={300} />
        <DotLabel x={spotOn(track, DONE).x} y={track.y + 4} text='today' delay={400} />
        <Part steps={[RULE_STEP]} until={CHANGE_STEP}>
          <Arc track={track} span={{ from: DONE, to: SOON }} label='6 weeks' delay={600} />
          <Dot {...spotOn(track, SOON)} label='12 April' delay={1200} />
        </Part>
      </Lane>
      <Part steps={[CHANGE_STEP]}>
        <Arc track={track} span={{ from: DONE, to: LATER }} label='8 weeks' delay={200} />
        <Travel from={spotOn(track, SOON)} to={spotOn(track, LATER)} delay={300} lift={18}>
          <Dot {...spotOn(track, LATER)} />
        </Travel>
        <DotLabel {...spotOn(track, LATER)} text='26 April' delay={900} />
      </Part>
      <NowLine
        track={track}
        top={lane.card.y + 4}
        bottom={lane.card.y + lane.card.height + 4}
        stepCount={STEPS.length}
        reached={[{ track, shares: [DONE, LATER] }]}
      />
      <Actor
        id={ASSISTANT}
        route={routeThrough({ x: talk.width + 50, y: start.y }, [start, onLane, first, onLane, last])}
        stepStops={[0, 1, 2, 2, 3, 4]}
        names={[ASSISTANT]}
        delay={0}
      />
    </>
  );
};

const TALKS = talksOf(SAYINGS);

export const YouSaySomething = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: TALKS.wide.width,
      height: TALKS.wide.height,
      drawing: drawingOf(TALKS.wide, [
        { at: { x: 640, y: 120 }, r: 250, colour: 'mint' },
        { at: { x: 220, y: 270 }, r: 230, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALKS.tall.width,
      height: TALKS.tall.height,
      drawing: drawingOf(TALKS.tall, [
        { at: { x: 200, y: 110 }, r: 200, colour: 'mint' },
        { at: { x: 160, y: 330 }, r: 200, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

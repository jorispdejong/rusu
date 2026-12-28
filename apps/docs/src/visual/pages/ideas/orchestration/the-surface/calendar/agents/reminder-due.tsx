import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
import { Ping, PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { routeThrough, stopsFrom } from '@/visual/pages/ideas/orchestration/parts';
import { Bubble, bubbleSize } from '@/visual/pages/ideas/orchestration/the-surface/bubble';
import { Dot, DotLabel, Dots, Lane, OpenDot } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane';
import {
  type LanePlace,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { NowLine } from '@/visual/pages/ideas/orchestration/the-surface/calendar/now-line';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

import { onCard } from './talk';

const LABEL =
  'A reminder is due. A backup is planned for every night. On Monday it is due, so an agent makes it and then marks Monday as done. On Tuesday the agent stops halfway, so Tuesday is never marked and is still due. Another agent tries it and finds that the disk is full. It puts that in Questions, so Tuesday is no longer due.';

const SUMMARY = 'marking comes last, so what stopped halfway is still due';

const AGENT = '3c9e';
const SECOND_AGENT = '8a4f';

const STEPS: FigureStep[] = [
  { text: 'a backup is due every night' },
  { text: 'makes the backup', agent: AGENT },
  { text: 'marks Monday as done', agent: AGENT },
  { text: 'stops halfway on Tuesday, so it is still due', agent: AGENT },
  { text: 'cannot do it either, so it asks you', agent: SECOND_AGENT },
];

const PLAN_STEP = 1;
const WORK_STEP = 2;
const DONE_STEP = 3;
const STOP_STEP = 4;
const ASK_STEP = 5;

const NIGHTS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const shareOf = (night: number): number => 0.08 + night * 0.21;
const [MONDAY, TUESDAY] = [shareOf(0), shareOf(1)];
const LATER = [2, 3, 4].map(shareOf);

const QUESTION = ['The disk is full.', 'May I make room?'];

type Layout = { width: number; height: number; lane: LanePlace; work: Box; surface: Box; pools: PoolSpot[] };

const drawingOf = ({ width, lane, work, surface, pools }: Layout) => {
  const { track } = lane;
  const [monday, tuesday] = [spotOn(track, MONDAY), spotOn(track, TUESDAY)];
  const [atWork, atLane, atSurface] = [onCard(work), onCard(lane.card), onCard(surface)];

  return (
    <>
      <Pools pools={pools} />
      <Lane place={lane} name='Backup' example='every night, by an agent' steps={[PLAN_STEP]}>
        <Part steps={[PLAN_STEP, WORK_STEP]} until={DONE_STEP}>
          <Dot {...monday} owner='agent' delay={300} />
          <Ping {...monday} r={14} delay={1300} />
          <Ping {...monday} r={14} delay={1900} />
        </Part>
        <Part steps={[PLAN_STEP, WORK_STEP, DONE_STEP, STOP_STEP]} until={ASK_STEP}>
          <Dot {...tuesday} owner='agent' delay={430} />
        </Part>
        <Dots track={track} shares={LATER} owner='agent' delay={560} />
        {NIGHTS.map((night, index) => (
          <DotLabel
            key={night}
            x={spotOn(track, shareOf(index)).x}
            y={track.y + 4}
            text={night}
            delay={300 + index * 130}
          />
        ))}
      </Lane>
      <Card box={work} name='Your photos' note='what the agent works on' steps={[WORK_STEP]}>
        <Part steps={[WORK_STEP, DONE_STEP]} until={STOP_STEP}>
          <FigureText x={work.x + CARD_INSET} y={work.y + 86} delay={500}>
            Copied, and checked
          </FigureText>
        </Part>
        <Part steps={[STOP_STEP]} until={ASK_STEP}>
          <FigureText x={work.x + CARD_INSET} y={work.y + 86} delay={300}>
            Copied half of them
          </FigureText>
        </Part>
        <Part steps={[ASK_STEP]}>
          <FigureText x={work.x + CARD_INSET} y={work.y + 86} delay={300}>
            The disk is full
          </FigureText>
        </Part>
      </Card>
      <Part steps={[DONE_STEP]}>
        <PopCheck {...monday} delay={200} />
      </Part>
      <Part steps={[STOP_STEP]} until={ASK_STEP}>
        <Ping {...tuesday} r={14} delay={500} />
        <DotLabel x={tuesday.x} y={track.y - 42} text='still due' delay={600} />
      </Part>
      <Part steps={[ASK_STEP]}>
        <OpenDot {...tuesday} owner='agent' delay={1300} />
        <DotLabel x={tuesday.x} y={track.y - 42} text='in Questions' delay={1300} />
      </Part>
      <Card box={surface} name='Questions' steps={[ASK_STEP]}>
        <Bubble
          box={{ x: surface.x + CARD_INSET, y: surface.y + 44, ...bubbleSize(QUESTION) }}
          by='agent'
          lines={QUESTION}
          delay={500}
        />
      </Card>
      <NowLine
        track={track}
        top={lane.card.y + 4}
        bottom={lane.card.y + lane.card.height + 4}
        stepCount={STEPS.length}
        reached={[{ track, shares: [MONDAY, TUESDAY, ...LATER] }]}
      />
      <Actor
        id={AGENT}
        route={routeThrough({ x: width + 50, y: atWork.y }, [atWork, atLane, atWork])}
        stepStops={[ABSENT, 0, 1, 2, ABSENT]}
        names={[AGENT]}
        delay={0}
      />
      <Actor
        id={SECOND_AGENT}
        route={routeThrough({ x: width + 50, y: atSurface.y }, [atSurface])}
        stepStops={stopsFrom(STEPS.length, ASK_STEP)}
        names={[SECOND_AGENT]}
        delay={0}
      />
    </>
  );
};

const TOP = 28;
const GAP = 12;
const CARD_HIGH = 116;
const WIDE_LANE_HIGH = 112;
const TALL_LANE_HIGH = 148;
const TALL_TRACK_DROP = 18;
const WIDE_CARD = (WIDE_WIDTH - 32 - GAP) / 2;

const lowLane = (): LanePlace => {
  const place = tallLane(0, TALL_LANE_HIGH, TOP);
  return { ...place, track: { ...place.track, y: place.track.y + TALL_TRACK_DROP } };
};

const WIDE: Layout = {
  width: WIDE_WIDTH,
  height: TOP + WIDE_LANE_HIGH + GAP + CARD_HIGH + 16,
  lane: wideLane(0, WIDE_LANE_HIGH, TOP),
  work: { x: 16, y: TOP + WIDE_LANE_HIGH + GAP, width: WIDE_CARD, height: CARD_HIGH },
  surface: { x: 16 + WIDE_CARD + GAP, y: TOP + WIDE_LANE_HIGH + GAP, width: WIDE_CARD, height: CARD_HIGH },
  pools: [
    { at: { x: 620, y: 80 }, r: 250, colour: 'mint' },
    { at: { x: 240, y: 210 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: TALL_WIDTH,
  height: TOP + TALL_LANE_HIGH + (GAP + CARD_HIGH) * 2 + 16,
  lane: lowLane(),
  work: { x: 6, y: TOP + TALL_LANE_HIGH + GAP, width: TALL_WIDTH - 12, height: CARD_HIGH },
  surface: { x: 6, y: TOP + TALL_LANE_HIGH + GAP * 2 + CARD_HIGH, width: TALL_WIDTH - 12, height: CARD_HIGH },
  pools: [
    { at: { x: 180, y: 90 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 320 }, r: 200, colour: 'cyan' },
  ],
};

export const ReminderDue = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

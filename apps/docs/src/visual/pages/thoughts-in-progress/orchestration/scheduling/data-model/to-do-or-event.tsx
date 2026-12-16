import { PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { DotLabel, Lane } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type LanePlace,
  TALL_LANE,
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
import { OpenTime } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/open-time';

const LABEL =
  'A to-do or an event. Book the dentist is a to-do. It shows from Monday, and it stays until it is done, which is on Wednesday. The dentist itself is an event. It takes from 14:00 to 15:00, so that time is taken, and it is over by itself. How long something takes makes the difference: an event has a length, and a to-do has none.';

const SUMMARY = 'an event takes time and ends by itself, and a to-do stays until it is done';

const STEPS: FigureStep[] = [
  { text: 'a to-do shows from its date' },
  { text: 'and stays until it is done' },
  { text: 'an event takes time, and is over by itself' },
];

const TO_DO = { from: 0.08, to: 0.42 };
const EVENT = { from: 0.62, to: 0.82 };
const BLOCK_HALF = 15;

const TakenTime = ({ track }: { track: Track }) => {
  const [from, to] = [along(track, EVENT.from), along(track, EVENT.to)];

  return (
    <g>
      <rect
        x={from}
        y={track.y - BLOCK_HALF}
        width={to - from}
        height={BLOCK_HALF * 2}
        rx='8'
        className={`fill-ink ${FADE}`}
        style={at(400)}
      />
      <DotLabel x={from} y={track.y + 7} text='14:00' delay={600} />
      <DotLabel x={to} y={track.y + 7} text='15:00' delay={600} />
    </g>
  );
};

const drawingOf = (laneAt: (index: number) => LanePlace, height: number, pools: PoolSpot[]) => {
  const [toDo, event] = [laneAt(0), laneAt(1)];
  const done = spotOn(toDo.track, TO_DO.to);

  return (
    <>
      <Pools pools={pools} />
      <Lane place={toDo} name='A to-do' example='book the dentist' steps={[1]}>
        <OpenTime track={toDo.track} span={TO_DO} opens='Monday' />
      </Lane>
      <Part steps={[2]}>
        <PopCheck {...done} delay={200} />
        <DotLabel x={done.x} y={done.y + 5} text='done' delay={400} />
      </Part>
      <Lane place={event} name='An event' example='at the dentist' steps={[3]}>
        <TakenTime track={event.track} />
      </Lane>
      <NowLine track={toDo.track} top={10} bottom={height - 10} stepCount={STEPS.length} reached={[]} />
    </>
  );
};

const WIDE_HIGH = 92;
const WIDE_HEIGHT = lanesHeight(2, WIDE_HIGH);
const TALL_HEIGHT = lanesHeight(2, TALL_LANE);

export const ToDoOrEvent = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(index => wideLane(index, WIDE_HIGH), WIDE_HEIGHT, [
        { at: { x: 620, y: 90 }, r: 250, colour: 'mint' },
        { at: { x: 200, y: 150 }, r: 210, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(tallLane, TALL_HEIGHT, [
        { at: { x: 180, y: 80 }, r: 190, colour: 'mint' },
        { at: { x: 180, y: 220 }, r: 190, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

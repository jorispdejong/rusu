import { PopCheck } from '@/figure/drawings/effects';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { straight } from '@/visual/pages/thoughts-in-progress/orchestration/parts';

import { AgentCard } from './agent-card';
import { Bubble, bubbleSize } from './agents/talk';
import { Card } from './data-model/card';
import { Dot, DotLabel, Lane, OpenDot } from './lane';
import { type Box, type LanePlace, TALL_WIDTH, WIDE_WIDTH, spotOn, tallLane, wideLane } from './lane-layout';
import { DAYS, type Day, shareOf } from './week';

const LABEL =
  'Who reminds you. It is Thursday. The calendar holds the rent of Monday, which is still open, the passport on Friday and the photos on Saturday. One agent runs every morning. It reads the calendar and puts on the surface that you pick up the passport tomorrow. Another agent runs every few hours. It reads the same calendar and puts on the surface that the rent is still open. You answer that it is paid, and that goes into the calendar.';

const SUMMARY = 'agents that run at set times read the calendar and remind you on the surface';

const STEPS: FigureStep[] = [
  { text: 'it is Thursday, and the rent of Monday is still open' },
  { text: 'an agent runs every morning and tells you what is coming' },
  { text: 'another runs every few hours and tells you what is still open' },
  { text: 'you answer, and it goes into the calendar' },
];

const BASE_STEP = 1;
const MORNING_STEP = 2;
const HOURS_STEP = 3;
const ANSWER_STEP = 4;

const REMINDERS = [
  {
    name: 'Every morning',
    note: 'what is coming?',
    says: ['Pick up the passport tomorrow.'],
    step: MORNING_STEP,
  },
  { name: 'Every few hours', note: 'what is still open?', says: ['The rent is still open.'], step: HOURS_STEP },
];

const ANSWER = ['Paid.'];
type Planned = { day: Day; name: string; anchor: 'start' | 'middle' };

const PLANNED: Planned[] = [
  { day: 'Fri', name: 'passport', anchor: 'middle' },
  { day: 'Sat', name: 'photos', anchor: 'start' },
];
const RENT = shareOf('Mon');
const TODAY = shareOf('Thu');
const NAME_RISE = 16;
const TODAY_RISE = 34;
const TODAY_DROP = 32;

type Layout = {
  width: number;
  height: number;
  lane: LanePlace;
  agents: Box[];
  surface: Box;
  says: Point[];
  user: Point;
  reads: Bend[];
  tells: Bend[];
  answers: Bend;
  pools: PoolSpot[];
};

const Today = ({ x, y }: Point) => (
  <g className={FADE} style={at(500)}>
    <line
      x1={x}
      x2={x}
      y1={y - TODAY_RISE}
      y2={y + TODAY_DROP}
      strokeWidth='2'
      strokeLinecap='round'
      className='stroke-blue/60'
    />
    <circle cx={x} cy={y - TODAY_RISE} r='4' className='fill-blue' />
    <FigureText x={x} y={y - TODAY_RISE - 10} kind='note' anchor='middle' className='fill-blue'>
      today
    </FigureText>
  </g>
);

const START_INSET = 8;

const NamedDot = ({ spot, name, anchor }: { spot: Point } & Omit<Planned, 'day'>) => (
  <>
    <Dot {...spot} delay={400} />
    <FigureText
      x={anchor === 'start' ? spot.x - START_INSET : spot.x}
      y={spot.y - NAME_RISE}
      kind='note'
      anchor={anchor}
      delay={400}
    >
      {name}
    </FigureText>
  </>
);

const drawingOf = (layout: Layout) => {
  const { track } = layout.lane;
  const rent = spotOn(track, RENT);

  return (
    <>
      <Pools pools={layout.pools} />
      <Lane place={layout.lane} name='One calendar' example='everything stands in it' steps={[BASE_STEP]}>
        {DAYS.map((day, index) => (
          <DotLabel key={day} {...spotOn(track, shareOf(day))} text={day} delay={200 + index * 60} />
        ))}
        {PLANNED.map(({ day, ...named }) => (
          <NamedDot key={day} spot={spotOn(track, shareOf(day))} {...named} />
        ))}
        <FigureText x={rent.x} y={rent.y - NAME_RISE - 4} kind='note' anchor='middle' delay={400}>
          rent
        </FigureText>
        <Today {...spotOn(track, TODAY)} />
      </Lane>
      <Part steps={[BASE_STEP]} until={ANSWER_STEP}>
        <OpenDot {...rent} delay={400} />
      </Part>
      <Part steps={[ANSWER_STEP]}>
        <PopCheck {...rent} delay={1000} />
      </Part>
      <Card box={layout.surface} name='The surface' steps={[MORNING_STEP]} />
      <User {...layout.user} steps={[BASE_STEP]} />
      {REMINDERS.map(({ name, note, says, step }, index) => {
        const [box, spot, read, tell] = [
          layout.agents[index],
          layout.says[index],
          layout.reads[index],
          layout.tells[index],
        ];
        if (!box || !spot || !read || !tell) return null;
        return (
          <g key={name}>
            <Flow {...read} owner='engine' steps={[step]} />
            <AgentCard box={box} name={name} note={note} steps={[step]} />
            <Flow {...tell} owner='agent' steps={[step]} delay={700} />
            <Part steps={[step]}>
              <Bubble box={{ ...spot, ...bubbleSize(says) }} by='agent' lines={says} delay={1300} />
            </Part>
          </g>
        );
      })}
      <Part steps={[ANSWER_STEP]}>
        <Bubble box={{ ...answerSpot(layout), ...bubbleSize(ANSWER) }} by='user' lines={ANSWER} delay={100} />
      </Part>
      <Flow {...layout.answers} owner='user' steps={[ANSWER_STEP]} delay={400} />
    </>
  );
};

const ANSWER_GAP = 10;

const answerSpot = ({ says }: Layout): Point => {
  const spot = says[1] ?? { x: 0, y: 0 };
  return { x: spot.x + bubbleSize(REMINDERS[1]?.says ?? []).width + ANSWER_GAP, y: spot.y };
};

const LANE_TOP = 16;
const WIDE_LANE_HIGH = 124;
const TALL_LANE_HIGH = 176;

const widePlaces = (): Layout => {
  const lane = wideLane(0, WIDE_LANE_HIGH, LANE_TOP);
  const track = { ...lane.track, y: lane.track.y + 10 };
  const laneEnd = LANE_TOP + WIDE_LANE_HIGH;
  const [first, second] = [laneEnd + 42, laneEnd + 132];
  const agent = { x: 16, width: 290, height: 80 };
  const surface = { x: 452, y: first, width: 410, height: 170 };

  return {
    width: WIDE_WIDTH,
    height: second + 80 + 16,
    lane: { ...lane, track },
    agents: [
      { ...agent, y: first },
      { ...agent, y: second },
    ],
    surface,
    says: [
      { x: 470, y: first + 50 },
      { x: 470, y: first + 108 },
    ],
    user: { x: 902, y: first + 85 },
    reads: [
      straight({ x: 160, y: laneEnd + 5 }, { x: 160, y: first - 7 }),
      { from: { x: 380, y: laneEnd + 5 }, to: { x: 313, y: second + 22 }, via: { x: 380, y: second + 22 } },
    ],
    tells: [
      straight({ x: 311, y: first + 60 }, { x: 445, y: first + 60 }),
      straight({ x: 311, y: second + 52 }, { x: 445, y: second + 52 }),
    ],
    answers: straight({ x: 690, y: first - 5 }, { x: 690, y: laneEnd + 7 }),
    pools: [
      { at: { x: 660, y: 180 }, r: 260, colour: 'mint' },
      { at: { x: 200, y: 110 }, r: 220, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const lane = tallLane(0, TALL_LANE_HIGH, LANE_TOP);
  const track = { ...lane.track, y: lane.track.y + 34 };
  const laneEnd = LANE_TOP + TALL_LANE_HIGH;
  const agent = { x: 40, width: 280, height: 72 };
  const [first, second] = [laneEnd + 36, laneEnd + 118];
  const surface = { x: 6, y: second + 108, width: TALL_WIDTH - 12, height: 166 };

  return {
    width: TALL_WIDTH,
    height: surface.y + surface.height + 16,
    lane: { ...lane, track },
    agents: [
      { ...agent, y: first },
      { ...agent, y: second },
    ],
    surface,
    says: [
      { x: 24, y: surface.y + 50 },
      { x: 24, y: surface.y + 106 },
    ],
    user: { x: 318, y: surface.y + 28 },
    reads: [
      straight({ x: 130, y: laneEnd + 5 }, { x: 130, y: first - 7 }),
      { from: { x: 20, y: laneEnd + 5 }, to: { x: 33, y: second + 36 }, via: { x: 12, y: second + 30 } },
    ],
    tells: [
      { from: { x: 325, y: first + 36 }, to: { x: 332, y: surface.y - 7 }, via: { x: 346, y: first + 70 } },
      straight({ x: 180, y: second + 77 }, { x: 180, y: surface.y - 7 }),
    ],
    answers: { from: { x: 349, y: surface.y - 5 }, to: { x: 349, y: laneEnd + 7 }, via: { x: 353, y: second } },
    pools: [
      { at: { x: 180, y: 480 }, r: 210, colour: 'mint' },
      { at: { x: 180, y: 110 }, r: 200, colour: 'cyan' },
    ],
  };
};

const WIDE = widePlaces();
const TALL = tallPlaces();

export const WhoRemindsYou = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

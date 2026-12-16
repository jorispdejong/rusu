import { Travel } from '@/figure/acts/travel';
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
import { CARD_INSET, Card } from './data-model/card';
import { Dot, DotLabel } from './lane';
import { type Box, TALL_WIDTH, type Track, WIDE_WIDTH, spotOn } from './lane-layout';
import { DAYS, type Day, shareOf } from './week';

const LABEL =
  'One calendar. The calendar stands on the data model, which is kept in a database. Three agents work in three places: one on a passport, one in the shop and one in move-abroad. All three write what they plan in the same calendar and read from it. The surface shows that calendar to you. You say that the flat has to be on Wednesday. That goes into the same calendar, so the agent reads Wednesday too.';

const SUMMARY = 'agents and you work in one calendar, and it stands on one database';

const STEPS: FigureStep[] = [
  { text: 'one calendar, which stands on a database' },
  { text: 'every agent writes what it plans in it' },
  { text: 'every agent reads from it' },
  { text: 'you see the same calendar on the surface' },
  { text: 'what you change goes into the same calendar' },
];

const BASE_STEP = 1;
const WRITE_STEP = 2;
const READ_STEP = 3;
const SEE_STEP = 4;
const CHANGE_STEP = 5;

type Plan = { place: string; work: string; short: string; day: Day; changedTo?: Day };

const PLANS: Plan[] = [
  { place: 'passport.md', work: 'pick up the passport', short: 'passport', day: 'Fri' },
  { place: 'shop/', work: 'take the photos', short: 'photos', day: 'Sat' },
  { place: 'move-abroad/', work: 'visit a flat', short: 'flat', day: 'Sun', changedTo: 'Wed' },
];

type Listed = { day: Day; short: string };

const LISTED: Listed[] = PLANS.map(({ day, short }) => ({ day, short }));
const LISTED_AFTER: Listed[] = PLANS.map(({ day, changedTo, short }) => ({ day: changedTo ?? day, short })).sort(
  (a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day),
);

const CHANGE = ['Flat on Wednesday'];

type Word = { label: Point; text: string; anchor: 'start' | 'middle' | 'end' };

type Layout = {
  width: number;
  height: number;
  agents: Box[];
  calendar: Box;
  track: Track;
  database: Box;
  surface: Box;
  list: Point;
  change: Point;
  user: Point;
  writes: Bend[];
  reads: Bend[];
  sees: Bend;
  changes: Bend;
  words: Word[];
  pools: PoolSpot[];
};

const WORD_STEPS = [WRITE_STEP, READ_STEP, SEE_STEP, CHANGE_STEP];

const DISC = 9;

const Database = ({ x, y, width, height }: Box) => {
  const middle = width / 2;
  const right = x + width;
  const bottom = y + height;

  return (
    <g>
      <path
        d={`M ${x} ${y} V ${bottom} A ${middle} ${DISC} 0 0 0 ${right} ${bottom} V ${y} Z`}
        className={`fill-blue/12 ${FADE}`}
        style={at(200)}
      />
      <ellipse
        cx={x + middle}
        cy={y}
        rx={middle}
        ry={DISC}
        className={`fill-blue/20 stroke-blue/25 ${FADE}`}
        style={at(200)}
      />
      <FigureText x={x + middle} y={y + 34} anchor='middle' delay={300}>
        The data model
      </FigureText>
      <FigureText x={x + middle} y={y + 54} kind='note' anchor='middle' delay={300}>
        in a database
      </FigureText>
    </g>
  );
};

const ROW = 30;
const DAY_WIDE = 44;

const CalendarList = ({ spot, rows }: { spot: Point; rows: Listed[] }) =>
  rows.map(({ day, short }, index) => (
    <g key={short}>
      <FigureText x={spot.x} y={spot.y + index * ROW} delay={200 + index * 120}>
        {day}
      </FigureText>
      <FigureText x={spot.x + DAY_WIDE} y={spot.y + index * ROW} kind='note' delay={200 + index * 120}>
        {short}
      </FigureText>
    </g>
  ));

const AGENT_DAY_DROP = 62;

const PlannedDay = ({ plan, box }: { plan: Plan; box: Box }) => {
  const spot = { x: box.x + box.width - CARD_INSET, y: box.y + AGENT_DAY_DROP };
  const day = (text: Day) => (
    <FigureText {...spot} anchor='end' delay={200}>
      {text}
    </FigureText>
  );

  return (
    <>
      <Part steps={[WRITE_STEP]} until={plan.changedTo && CHANGE_STEP}>
        {day(plan.day)}
      </Part>
      {plan.changedTo && <Part steps={[CHANGE_STEP]}>{day(plan.changedTo)}</Part>}
    </>
  );
};

const PlannedDots = ({ plan, box, track }: { plan: Plan; box: Box; track: Track }) => {
  const spot = spotOn(track, shareOf(plan.day));
  const from = { x: box.x + box.width - 34, y: box.y + AGENT_DAY_DROP };

  return (
    <>
      <Part steps={[WRITE_STEP]} until={plan.changedTo && CHANGE_STEP}>
        <Travel from={from} to={spot} delay={500} lift={10}>
          <Dot {...spot} />
        </Travel>
      </Part>
      {plan.changedTo && (
        <Part steps={[CHANGE_STEP]}>
          <Travel from={spot} to={spotOn(track, shareOf(plan.changedTo))} delay={700} lift={26}>
            <Dot {...spotOn(track, shareOf(plan.changedTo))} />
          </Travel>
        </Part>
      )}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { agents, track, calendar, surface } = layout;

  return (
    <>
      <Pools pools={layout.pools} />
      <Card box={calendar} name='One calendar' note='everything stands in it' steps={[BASE_STEP]}>
        <line
          x1={track.x}
          x2={track.x + track.width}
          y1={track.y}
          y2={track.y}
          strokeWidth='2'
          strokeLinecap='round'
          className={`stroke-ink/18 ${FADE}`}
        />
        {DAYS.map((day, index) => (
          <DotLabel key={day} {...spotOn(track, shareOf(day))} text={day} delay={300 + index * 60} />
        ))}
        <Database {...layout.database} />
      </Card>
      {PLANS.map((plan, index) => {
        const box = agents[index];
        return (
          box && (
            <AgentCard
              key={plan.place}
              box={box}
              name={plan.place}
              note={plan.work}
              steps={[WRITE_STEP]}
              delay={index * 120}
            >
              <PlannedDay plan={plan} box={box} />
            </AgentCard>
          )
        );
      })}
      {layout.writes.map((line, index) => (
        <Flow key={index} {...line} owner='agent' steps={[WRITE_STEP]} delay={300} phase={index * 300} />
      ))}
      {layout.reads.map((line, index) => (
        <Flow key={index} {...line} owner='engine' steps={[READ_STEP]} phase={index * 300} />
      ))}
      <Card box={surface} name='The surface' note='what you see' steps={[SEE_STEP]}>
        <Part steps={[SEE_STEP]} until={CHANGE_STEP}>
          <CalendarList spot={layout.list} rows={LISTED} />
        </Part>
        <Part steps={[CHANGE_STEP]}>
          <CalendarList spot={layout.list} rows={LISTED_AFTER} />
        </Part>
      </Card>
      <User {...layout.user} steps={[SEE_STEP]} />
      <Flow {...layout.sees} owner='engine' steps={[SEE_STEP]} />
      <Part steps={[CHANGE_STEP]}>
        <Bubble box={{ ...layout.change, ...bubbleSize(CHANGE) }} by='user' lines={CHANGE} />
      </Part>
      <Flow {...layout.changes} owner='user' steps={[CHANGE_STEP]} delay={300} />
      {PLANS.map((plan, index) => {
        const box = agents[index];
        return box && <PlannedDots key={plan.place} plan={plan} box={box} track={track} />;
      })}
      {layout.words.map(({ label, text, anchor }, index) => (
        <Part key={text} steps={[WORD_STEPS[index] ?? BASE_STEP]}>
          <FigureText {...label} kind='note' anchor={anchor} delay={300}>
            {text}
          </FigureText>
        </Part>
      ))}
    </>
  );
};

const widePlaces = (): Layout => {
  const agents = PLANS.map((_, index) => ({ x: 16, y: 16 + index * 92, width: 238, height: 80 }));
  const middles = agents.map(({ y, height }) => y + height / 2);
  const calendar = { x: 318, y: 16, width: 300, height: 264 };
  const surface = { x: 682, y: 16, width: 200, height: 264 };
  const [left, right] = [calendar.x - 7, calendar.x + calendar.width];

  return {
    width: WIDE_WIDTH,
    height: 296,
    agents,
    calendar,
    track: { x: 334, y: 128, width: 268 },
    database: { x: 340, y: 192, width: 256, height: 66 },
    surface,
    list: { x: 700, y: 108 },
    change: { x: 694, y: 222 },
    user: { x: 912, y: 148 },
    writes: middles.map(y => straight({ x: 259, y: y - 9 }, { x: left, y: y - 9 })),
    reads: middles.map(y => straight({ x: left + 2, y: y + 11 }, { x: 261, y: y + 11 })),
    sees: straight({ x: right + 5, y: 118 }, { x: surface.x - 7, y: 118 }),
    changes: straight({ x: surface.x - 5, y: 241 }, { x: right + 7, y: 241 }),
    words: [
      { label: { x: 286, y: 36 }, text: 'write', anchor: 'middle' },
      { label: { x: 286, y: 88 }, text: 'read', anchor: 'middle' },
      { label: { x: 650, y: 106 }, text: 'see', anchor: 'middle' },
      { label: { x: 650, y: 229 }, text: 'change', anchor: 'middle' },
    ],
    pools: [
      { at: { x: 470, y: 150 }, r: 260, colour: 'mint' },
      { at: { x: 160, y: 90 }, r: 220, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const size = { x: 6, width: TALL_WIDTH - 12 };
  const agents = PLANS.map((_, index) => ({ ...size, y: 16 + index * 82, height: 72 }));
  const calendar = { ...size, y: 306, height: 226 };
  const surface = { ...size, y: 576, height: 180 };
  const calendarEnd = calendar.y + calendar.height;

  return {
    width: TALL_WIDTH,
    height: 772,
    agents,
    calendar,
    track: { x: 30, y: 396, width: 300 },
    database: { x: 40, y: 452, width: 280, height: 62 },
    surface,
    list: { x: 24, y: 660 },
    change: { x: 168, y: 700 },
    user: { x: 318, y: 608 },
    writes: [straight({ x: 150, y: 257 }, { x: 150, y: 299 })],
    reads: [straight({ x: 210, y: 301 }, { x: 210, y: 259 })],
    sees: straight({ x: 150, y: calendarEnd + 5 }, { x: 150, y: surface.y - 7 }),
    changes: straight({ x: 210, y: surface.y - 5 }, { x: 210, y: calendarEnd + 7 }),
    words: [
      { label: { x: 138, y: 283 }, text: 'write', anchor: 'end' },
      { label: { x: 222, y: 283 }, text: 'read', anchor: 'start' },
      { label: { x: 138, y: 559 }, text: 'see', anchor: 'end' },
      { label: { x: 222, y: 559 }, text: 'change', anchor: 'start' },
    ],
    pools: [
      { at: { x: 180, y: 420 }, r: 220, colour: 'mint' },
      { at: { x: 180, y: 120 }, r: 200, colour: 'cyan' },
    ],
  };
};

const WIDE = widePlaces();
const TALL = tallPlaces();

export const OneCalendar = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

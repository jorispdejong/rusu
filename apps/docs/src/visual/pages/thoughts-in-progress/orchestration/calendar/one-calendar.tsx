import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { Card } from './data-model/card';
import { Database } from './database';
import { Dot } from './lane';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from './lane-layout';
import { YEAR, YEAR_MONTHS } from './month-grid';
import { DAYS, type Day } from './week';
import { Zoom } from './zoom';

const LABEL =
  'One calendar. It starts as the data model, which is kept in a database. The same data shows as a year. March opens up into a month, and the week of 8 to 14 March opens up out of that. In that week stand two reminders. One comes once: book the dentist, on Tuesday at 10:00. One comes on a schedule, every day at 8:00, and it is for an agent: check the orders. A reminder is a moment and takes no time. Then two events, which block time: the dentist on Thursday from 14:00 to 15:00, and a visit to a flat on Saturday from 10:00 to 13:00.';

const SUMMARY = 'a reminder is a moment in the calendar, and an event blocks time';

const STEPS: FigureStep[] = [
  { text: 'the calendar is data in a database' },
  { text: 'the same data as a year' },
  { text: 'one month of that year' },
  { text: 'one week of that month' },
  { text: 'a reminder at one moment' },
  { text: 'a reminder on a schedule, here for an agent' },
  { text: 'an event blocks time' },
];

const DATA_STEP = 1;
const YEAR_STEP = 2;
const MONTH_STEP = 3;
const WEEK_STEP = 4;
const ONCE_STEP = 5;
const SCHEDULE_STEP = 6;
const EVENT_STEP = 7;

const MONTH_INDEX = 2;
const WEEK_ROW = 1;
const MONTH = YEAR_MONTHS[MONTH_INDEX] ?? { name: '', days: [] };
const WEEK_DAYS = MONTH.days.filter(({ row }) => row === WEEK_ROW);

const FIRST_HOUR = 7;
const LAST_HOUR = 19;
const HOURS = [8, 12, 16];
const CHECK_HOUR = 8;
const CHECK = 'check orders';
const ONCE = { day: 'Tue', hour: 10, text: 'book dentist' } as const;
const EVENTS: { day: Day; from: number; to: number; text: string }[] = [
  { day: 'Thu', from: 14, to: 15, text: 'Dentist' },
  { day: 'Sat', from: 10, to: 13, text: 'Visit a flat' },
];

const clock = (hour: number): string => `${hour}:00`;
const hourShare = (hour: number): number => (hour - FIRST_HOUR) / (LAST_HOUR - FIRST_HOUR);

type Crumb = { text: string; x: number; step: number };

type Grid = { columns: number; cell: Point; dot: number; nameDrop: number };

type WeekPlaces = {
  days: Box[];
  names: Point[];
  moment: (day: Day, hour: number) => Point;
  block: (day: Day, from: number, to: number) => Box;
  hours: { hour: number; label: Point; line: { x1: number; x2: number; y1: number; y2: number } }[];
  eventLabel: (box: Box) => Point;
  isLabelInside: boolean;
  checkLabels: readonly Day[];
};

type Layout = {
  width: number;
  height: number;
  card: Box;
  stage: Box;
  crumbs: Crumb[];
  crumbY: number;
  database: Box;
  year: Grid;
  week: WeekPlaces;
  pools: PoolSpot[];
};

const CRUMB_GAP = 16;

const Crumbs = ({ crumbs, y }: { crumbs: Crumb[]; y: number }) =>
  crumbs.map(({ text, x, step }) => (
    <Part key={text} steps={[step]}>
      {step > DATA_STEP && (
        <FigureText x={x - CRUMB_GAP} y={y} kind='note'>
          ›
        </FigureText>
      )}
      <FigureText x={x} y={y}>
        {text}
      </FigureText>
    </Part>
  ));

const HIGHLIGHT_INSET = 8;

const monthBox = (stage: Box, { columns, cell }: Grid, index: number): Box => ({
  x: stage.x + (index % columns) * cell.x,
  y: stage.y + Math.floor(index / columns) * cell.y,
  width: cell.x - HIGHLIGHT_INSET,
  height: cell.y - HIGHLIGHT_INSET,
});

const Highlight = ({ box, delay }: { box: Box; delay: number }) => (
  <rect {...box} rx='12' className={`fill-mint/35 stroke-mint ${FADE}`} style={at(delay)} />
);

const MONTH_INSET = 12;

const YearView = ({ stage, grid }: { stage: Box; grid: Grid }) =>
  YEAR_MONTHS.map(({ name, days }, index) => {
    const box = monthBox(stage, grid, index);
    const isOpened = index === MONTH_INDEX;

    return (
      <g key={name}>
        {isOpened && <Highlight box={box} delay={900} />}
        <FigureText x={box.x + MONTH_INSET} y={box.y + 22} kind={isOpened ? 'name' : 'note'} delay={index * 40}>
          {name}
        </FigureText>
        <path
          d={days
            .map(
              ({ column, row }) =>
                `M ${box.x + MONTH_INSET + 4 + column * grid.dot} ${box.y + grid.nameDrop + row * grid.dot} h 0`,
            )
            .join(' ')}
          strokeWidth='6'
          strokeLinecap='round'
          className={`${isOpened ? 'stroke-ink/70' : 'stroke-ink/25'} ${FADE}`}
          style={at(index * 40)}
        />
      </g>
    );
  });

const WEEKDAY_HIGH = 34;
const MONTH_ROWS = 5;

const monthCell = (stage: Box, column: number, row: number): Box => {
  const width = stage.width / DAYS.length;
  const height = (stage.height - WEEKDAY_HIGH) / MONTH_ROWS;
  return { x: stage.x + column * width, y: stage.y + WEEKDAY_HIGH + row * height, width, height };
};

const weekRow = (stage: Box): Box => {
  const first = monthCell(stage, 0, WEEK_ROW);
  return { x: stage.x, y: first.y + 2, width: stage.width, height: first.height - 4 };
};

const MonthView = ({ stage }: { stage: Box }) => (
  <>
    {DAYS.map((day, column) => (
      <FigureText key={day} x={monthCell(stage, column, 0).x + 12} y={stage.y + 20} kind='note'>
        {day}
      </FigureText>
    ))}
    <Highlight box={weekRow(stage)} delay={900} />
    {MONTH.days.map(({ day, column, row }) => {
      const box = monthCell(stage, column, row);
      return (
        <FigureText key={day} x={box.x + 12} y={box.y + 26} kind={row === WEEK_ROW ? 'name' : 'note'}>
          {day}
        </FigureText>
      );
    })}
  </>
);

const WeekView = ({ week }: { week: WeekPlaces }) => (
  <>
    {DAYS.map((day, index) => {
      const [box, name] = [week.days[index], week.names[index]];
      return (
        box &&
        name && (
          <g key={day}>
            <rect {...box} rx='10' className='fill-ink/4' />
            <FigureText {...name}>{`${day} ${WEEK_DAYS[index]?.day ?? ''}`}</FigureText>
          </g>
        )
      );
    })}
    {week.hours.map(({ hour, label, line }) => (
      <g key={hour}>
        <line {...line} strokeWidth='1' className='stroke-ink/10' />
        <FigureText {...label} kind='note' anchor='middle'>
          {clock(hour)}
        </FigureText>
      </g>
    ))}
  </>
);

const DOT_LABEL_GAP = 11;

const Moment = ({
  spot,
  text,
  owner,
  delay,
}: {
  spot: Point;
  text?: string;
  owner: 'user' | 'agent';
  delay: number;
}) => (
  <>
    <Dot {...spot} owner={owner} delay={delay} />
    {text && (
      <FigureText x={spot.x + DOT_LABEL_GAP} y={spot.y + 5} kind='note' delay={delay + 100}>
        {text}
      </FigureText>
    )}
  </>
);

const Filled = ({ week }: { week: WeekPlaces }) => (
  <>
    <Part steps={[ONCE_STEP]}>
      <Moment spot={week.moment(ONCE.day, ONCE.hour)} text={ONCE.text} owner='user' delay={200} />
    </Part>
    <Part steps={[SCHEDULE_STEP]}>
      {DAYS.map((day, index) => (
        <Moment
          key={day}
          spot={week.moment(day, CHECK_HOUR)}
          text={week.checkLabels.includes(day) ? CHECK : undefined}
          owner='agent'
          delay={200 + index * 130}
        />
      ))}
    </Part>
    <Part steps={[EVENT_STEP]}>
      {EVENTS.map(({ day, from, to, text }, index) => {
        const box = week.block(day, from, to);
        return (
          <g key={text}>
            <rect {...box} rx='7' className={`fill-ink ${FADE}`} style={at(200 + index * 400)} />
            <FigureText
              {...week.eventLabel(box)}
              className={week.isLabelInside ? 'fill-surface' : undefined}
              delay={400 + index * 400}
            >
              {text}
            </FigureText>
          </g>
        );
      })}
    </Part>
  </>
);

const drawingOf = ({ card, stage, crumbs, crumbY, database, year, week, pools }: Layout) => {
  const opened = monthBox(stage, year, MONTH_INDEX);

  return (
    <>
      <Pools pools={pools} />
      <Card box={card} name='' steps={[DATA_STEP]} />
      <Crumbs crumbs={crumbs} y={crumbY} />
      <Zoom step={DATA_STEP} until={YEAR_STEP} stage={stage} goesInto={database}>
        <Database box={database} name='The data model' note='in a database' />
      </Zoom>
      <Zoom step={YEAR_STEP} until={MONTH_STEP} stage={stage} cameFrom={database} goesInto={opened}>
        <YearView stage={stage} grid={year} />
      </Zoom>
      <Zoom step={MONTH_STEP} until={WEEK_STEP} stage={stage} cameFrom={opened} goesInto={weekRow(stage)}>
        <MonthView stage={stage} />
      </Zoom>
      <Zoom step={WEEK_STEP} stage={stage} cameFrom={weekRow(stage)}>
        <WeekView week={week} />
      </Zoom>
      <Filled week={week} />
    </>
  );
};

const crumbsAt = (places: [number, number, number, number]): Crumb[] =>
  ['Data model', `${YEAR}`, MONTH.name, `8 to 14 ${MONTH.name}`].map((text, index) => ({
    text,
    x: places[index] ?? 0,
    step: DATA_STEP + index,
  }));

const DAY_GAP = 6;

const wideWeek = (stage: Box): WeekPlaces => {
  const left = stage.x + 54;
  const step = (stage.x + stage.width - left) / DAYS.length;
  const top = stage.y + 32;
  const high = stage.height - 32;
  const columnOf = (day: Day): number => left + DAYS.indexOf(day) * step;
  const yOf = (hour: number): number => top + hourShare(hour) * high;

  return {
    days: DAYS.map(day => ({ x: columnOf(day), y: top, width: step - DAY_GAP, height: high })),
    names: DAYS.map(day => ({ x: columnOf(day) + 4, y: stage.y + 20 })),
    moment: (day, hour) => ({ x: columnOf(day) + 10, y: yOf(hour) }),
    block: (day, from, to) => ({
      x: columnOf(day) + 4,
      y: yOf(from),
      width: step - DAY_GAP - 8,
      height: yOf(to) - yOf(from),
    }),
    hours: HOURS.map(hour => ({
      hour,
      label: { x: stage.x + 22, y: yOf(hour) + 5 },
      line: { x1: left, x2: stage.x + stage.width - DAY_GAP, y1: yOf(hour), y2: yOf(hour) },
    })),
    eventLabel: ({ x, y }) => ({ x: x + 10, y: y + 20 }),
    isLabelInside: true,
    checkLabels: DAYS,
  };
};

const tallWeek = (stage: Box): WeekPlaces => {
  const left = stage.x + 64;
  const wide = stage.x + stage.width - left;
  const high = (stage.height - 28) / DAYS.length;
  const rowOf = (day: Day): number => stage.y + 28 + DAYS.indexOf(day) * high;
  const middleOf = (day: Day): number => rowOf(day) + (high - DAY_GAP) / 2;
  const xOf = (hour: number): number => left + hourShare(hour) * wide;

  return {
    days: DAYS.map(day => ({ x: left, y: rowOf(day), width: wide, height: high - DAY_GAP })),
    names: DAYS.map(day => ({ x: stage.x, y: middleOf(day) + 5 })),
    moment: (day, hour) => ({ x: xOf(hour), y: middleOf(day) }),
    block: (day, from, to) => ({
      x: xOf(from),
      y: rowOf(day) + 6,
      width: xOf(to) - xOf(from),
      height: high - DAY_GAP - 12,
    }),
    hours: HOURS.map(hour => ({
      hour,
      label: { x: xOf(hour), y: stage.y + 16 },
      line: { x1: xOf(hour), x2: xOf(hour), y1: stage.y + 28, y2: stage.y + stage.height - DAY_GAP },
    })),
    eventLabel: ({ x, y, width, height }) => ({ x: x + width + 8, y: y + height / 2 + 5 }),
    isLabelInside: false,
    checkLabels: ['Mon'],
  };
};

const widePlaces = (): Layout => {
  const card = { x: 16, y: 16, width: WIDE_WIDTH - 32, height: 450 };
  const stage = { x: 40, y: 76, width: 860, height: 372 };

  return {
    width: WIDE_WIDTH,
    height: 482,
    card,
    stage,
    crumbs: crumbsAt([40, 150, 218, 296]),
    crumbY: 50,
    database: { x: 320, y: 180, width: 300, height: 130 },
    year: { columns: 6, cell: { x: 860 / 6, y: 186 }, dot: 17, nameDrop: 46 },
    week: wideWeek(stage),
    pools: [
      { at: { x: 640, y: 260 }, r: 290, colour: 'mint' },
      { at: { x: 200, y: 160 }, r: 250, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const card = { x: 6, y: 16, width: TALL_WIDTH - 12, height: 560 };
  const stage = { x: 22, y: 72, width: 316, height: 488 };

  return {
    width: TALL_WIDTH,
    height: 592,
    card,
    stage,
    crumbs: crumbsAt([22, 122, 178, 240]),
    crumbY: 48,
    database: { x: 60, y: 260, width: 240, height: 110 },
    year: { columns: 3, cell: { x: 316 / 3, y: 122 }, dot: 12.5, nameDrop: 40 },
    week: tallWeek(stage),
    pools: [
      { at: { x: 180, y: 380 }, r: 220, colour: 'mint' },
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

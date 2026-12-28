import { Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

import { Database } from './database';
import { Dot } from './lane';
import { MONTH_INDEX } from './month-grid';
import { type Crumb, type Layout, TALL, WIDE, type WeekPlaces } from './one-calendar-layout';
import { MonthView, WeekView, YearView, monthBox, weekRow } from './one-calendar-views';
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

const CHECK_HOUR = 8;
const CHECK = 'check orders';
const ONCE = { day: 'Tue', hour: 10, text: 'book dentist' } as const;
const EVENTS: { day: Day; from: number; to: number; text: string }[] = [
  { day: 'Thu', from: 14, to: 15, text: 'Dentist' },
  { day: 'Sat', from: 10, to: 13, text: 'Visit a flat' },
];

const CRUMB_GAP = 16;

const Crumbs = ({ crumbs, y }: { crumbs: Crumb[]; y: number }) =>
  crumbs.map(({ text, x }, index) => (
    <Part key={text} steps={[DATA_STEP + index]}>
      {index > 0 && (
        <FigureText x={x - CRUMB_GAP} y={y} kind='note'>
          ›
        </FigureText>
      )}
      <FigureText x={x} y={y}>
        {text}
      </FigureText>
    </Part>
  ));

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

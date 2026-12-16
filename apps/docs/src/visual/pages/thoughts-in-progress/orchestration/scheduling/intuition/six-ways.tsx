import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { APPEAR, DRAW, at, drawable } from '@/figure/look/motion';
import { Arc, Dot, DotLabel, Dots, Lane } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type LanePlace,
  TALL_LANE,
  TALL_WIDTH,
  type Track,
  WIDE_LANE,
  WIDE_WIDTH,
  along,
  lanesHeight,
  spotOn,
  tallLane,
  wideLane,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';
import { NowLine } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/now-line';

const LABEL =
  'Six ways to know when something happens, each on its own line of time. Once: the dentist, on 14 March at 9:00. By the calendar: the rent, on the first of every month. Since last time: a haircut, 6 weeks after the one before, whenever that was. When something happens: the plants get water each time the soil is dry. When somebody says so: the bins go out on the days of a list that arrives. A number of times: the gym, 3 times in every week, on any day.';

const SUMMARY = 'what is scheduled differs in how you know when it happens';

const STEPS: FigureStep[] = [
  { text: 'once, at a moment that is set' },
  { text: 'by the calendar, on fixed dates' },
  { text: 'since last time, counted from when it was done' },
  { text: 'when something happens, without a date' },
  { text: 'when somebody says so, once the dates arrive' },
  { text: 'a number of times, at any moment' },
];

const ONCE = [0.52];
const CALENDAR = [0.06, 0.28, 0.5, 0.72, 0.94];
const MONTHS = ['1 Mar', '1 Apr', '1 May', '1 Jun', '1 Jul'];
const SINCE = [0.06, 0.29, 0.6, 0.83];
const SIGNS = [0.24, 0.62, 0.88];
const LIST_AT = 0.2;
const LISTED = [0.4, 0.52, 0.76, 0.9];
const WEEKS = [0.01, 0.26, 0.51, 0.76];
const WEEK = 0.23;
const VISITS = [0.03, 0.09, 0.2, 0.31, 0.39, 0.45, 0.53, 0.62, 0.71, 0.79, 0.88, 0.95];

const SIGN_HIGH = 15;
const ENVELOPE = { width: 32, height: 22 };

const SoilCurve = ({ track }: { track: Track }) => {
  const high = track.y - SIGN_HIGH;
  const stretches = [0, ...SIGNS].map((from, index) => ({ from, to: SIGNS[index] ?? 1 }));
  const d = stretches
    .map(({ from, to }, index) => {
      const isLast = index === SIGNS.length;
      const [start, end] = [along(track, from), along(track, to)];
      const floor = isLast ? track.y - SIGN_HIGH / 2 : track.y;
      return `${index === 0 ? 'M' : 'L'} ${start} ${high} C ${start + (end - start) * 0.5} ${high} ${start + (end - start) * 0.7} ${floor} ${end} ${floor}`;
    })
    .join(' ');

  return (
    <path
      d={d}
      {...drawable}
      fill='none'
      strokeWidth='2'
      strokeLinejoin='round'
      className={cn('stroke-blue/70', DRAW)}
      style={at(300)}
    />
  );
};

const Envelope = ({ track }: { track: Track }) => {
  const x = along(track, LIST_AT) - ENVELOPE.width / 2;
  const y = track.y - ENVELOPE.height / 2;

  return (
    <g className={APPEAR} style={at(350)}>
      <rect
        x={x}
        y={y}
        {...ENVELOPE}
        rx='5'
        strokeWidth='1.5'
        strokeDasharray='4 3'
        className='fill-surface stroke-ink/60'
      />
      <path
        d={`M ${x + 5} ${y + 6} L ${x + ENVELOPE.width / 2} ${y + 14} L ${x + ENVELOPE.width - 5} ${y + 6}`}
        fill='none'
        strokeWidth='1.5'
        className='stroke-ink/60'
      />
    </g>
  );
};

const Weeks = ({ track }: { track: Track }) =>
  WEEKS.map((week, index) => (
    <g key={week} className={APPEAR} style={at(250 + index * 120)}>
      <rect
        x={along(track, week)}
        y={track.y - 14}
        width={track.width * WEEK}
        height='28'
        rx='14'
        className='fill-blue/10 stroke-blue/30'
      />
    </g>
  ));

const WAYS: { name: string; example: string; reached: number[]; draw: (track: Track) => ReactNode }[] = [
  {
    name: 'Once',
    example: 'see the dentist',
    reached: ONCE,
    draw: track => <Dot {...spotOn(track, 0.52)} label='14 March, 9:00' delay={400} />,
  },
  {
    name: 'By the calendar',
    example: 'pay the rent',
    reached: CALENDAR,
    draw: track => <Dots track={track} shares={CALENDAR} labels={MONTHS} />,
  },
  {
    name: 'Since last time',
    example: 'get a haircut',
    reached: SINCE,
    draw: track => (
      <>
        <Arc track={track} span={{ from: 0.06, to: 0.25 }} label='6 weeks' delay={500} />
        <Arc track={track} span={{ from: 0.29, to: 0.48 }} label='6 weeks' delay={800} />
        <Arc track={track} span={{ from: 0.6, to: 0.79 }} label='6 weeks' delay={1100} />
        <Dots track={track} shares={SINCE} delay={400} />
      </>
    ),
  },
  {
    name: 'When something happens',
    example: 'water the plants',
    reached: SIGNS,
    draw: track => (
      <>
        <SoilCurve track={track} />
        <Dots track={track} shares={SIGNS} labels={['dry', 'dry', 'dry']} delay={700} />
      </>
    ),
  },
  {
    name: 'When somebody says so',
    example: 'put the bins out',
    reached: LISTED,
    draw: track => (
      <>
        <Envelope track={track} />
        <DotLabel {...spotOn(track, LIST_AT)} text='the list arrives' delay={500} />
        <Dots track={track} shares={LISTED} delay={1000} />
      </>
    ),
  },
  {
    name: 'A number of times',
    example: 'go to the gym',
    reached: VISITS,
    draw: track => (
      <>
        <Weeks track={track} />
        <Dots track={track} shares={VISITS} delay={500} />
        {WEEKS.map(week => (
          <DotLabel key={week} {...spotOn(track, week + WEEK / 2)} y={track.y + 5} text='3 a week' delay={900} />
        ))}
      </>
    ),
  },
];

const drawingOf = (laneAt: (index: number) => LanePlace, height: number, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {WAYS.map(({ name, example, draw }, index) => {
      const place = laneAt(index);
      return (
        <Lane key={name} place={place} name={name} example={example} steps={[index + 1]}>
          {draw(place.track)}
        </Lane>
      );
    })}
    <NowLine
      track={laneAt(0).track}
      top={10}
      bottom={height - 10}
      stepCount={STEPS.length}
      reached={WAYS.map(({ reached }, index) => ({ track: laneAt(index).track, shares: reached }))}
    />
  </>
);

const WIDE_HEIGHT = lanesHeight(WAYS.length, WIDE_LANE);
const TALL_HEIGHT = lanesHeight(WAYS.length, TALL_LANE);

export const SixWays = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(wideLane, WIDE_HEIGHT, [
        { at: { x: 620, y: 150 }, r: 280, colour: 'mint' },
        { at: { x: 260, y: 380 }, r: 240, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(tallLane, TALL_HEIGHT, [
        { at: { x: 180, y: 200 }, r: 250, colour: 'mint' },
        { at: { x: 180, y: 600 }, r: 230, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

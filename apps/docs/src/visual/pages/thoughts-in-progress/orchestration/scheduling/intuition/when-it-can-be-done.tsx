import { useId } from 'react';

import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FADE, at } from '@/figure/look/motion';
import { Dot, DotLabel, Lane } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane';
import {
  type LanePlace,
  type Span,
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

const LABEL =
  'When something can be done, in four forms. At a moment: the yoga class, on Tuesday at 19:00. From a date, which is a reminder: change the water filter, any time from 1 May on. Before a date, which is a deadline: pay the rent, any time up to the 1st. Between two dates: file the tax return, from 1 March to 1 May.';

const SUMMARY = 'a reminder opens the time, and a deadline closes it';

const STEPS: FigureStep[] = [
  { text: 'at a moment' },
  { text: 'from a date, which is a reminder' },
  { text: 'before a date, which is a deadline' },
  { text: 'between two dates' },
];

const HALF = 13;
const MOMENT = 0.5;

interface OpenTimeProps {
  track: Track;
  span: Span;
  opens?: string;
  closes?: string;
}

const OpenTime = ({ track, span, opens, closes }: OpenTimeProps) => {
  const fadeId = useId();
  const [from, to] = [along(track, span.from), along(track, span.to)];
  const edges = [
    { x: from, label: opens },
    { x: to, label: closes },
  ].filter(edge => edge.label);

  return (
    <g>
      <defs>
        <linearGradient id={fadeId}>
          <stop offset='0' stopColor='var(--color-mint)' stopOpacity={opens ? 0.9 : 0} />
          <stop offset='0.4' stopColor='var(--color-mint)' stopOpacity='0.75' />
          <stop offset='0.6' stopColor='var(--color-mint)' stopOpacity='0.75' />
          <stop offset='1' stopColor='var(--color-mint)' stopOpacity={closes ? 0.9 : 0} />
        </linearGradient>
      </defs>
      <rect
        data-act=''
        x={from}
        y={track.y - HALF}
        width={to - from}
        height={HALF * 2}
        rx='6'
        fill={`url(#${fadeId})`}
        className='origin-left [transform-box:fill-box]'
        style={{ animation: 'figure-grow 1200ms var(--ease-settle) 400ms both' }}
      />
      {edges.map(({ x, label }) => (
        <g key={label}>
          <line
            x1={x}
            x2={x}
            y1={track.y - HALF - 3}
            y2={track.y + HALF + 1}
            strokeWidth='4'
            strokeLinecap='round'
            className={`stroke-ink ${FADE}`}
            style={at(500)}
          />
          <DotLabel x={x} y={track.y + 5} text={label ?? ''} delay={600} />
        </g>
      ))}
    </g>
  );
};

const FORMS = [
  { name: 'At a moment', example: 'go to yoga class' },
  { name: 'From a date', example: 'a reminder: change the water filter', opens: '1 May', span: { from: 0.36, to: 1 } },
  { name: 'Before a date', example: 'a deadline: pay the rent', closes: 'the 1st', span: { from: 0, to: 0.64 } },
  {
    name: 'Between two dates',
    example: 'file the tax return',
    opens: '1 March',
    closes: '1 May',
    span: { from: 0.26, to: 0.74 },
  },
];

const WIDE_HIGH = 84;

const drawingOf = (laneAt: (index: number) => LanePlace, height: number, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {FORMS.map(({ name, example, span, opens, closes }, index) => {
      const place = laneAt(index);
      return (
        <Lane key={name} place={place} name={name} example={example} steps={[index + 1]}>
          {span ? (
            <OpenTime track={place.track} span={span} opens={opens} closes={closes} />
          ) : (
            <Dot {...spotOn(place.track, MOMENT)} label='Tuesday, 19:00' delay={400} />
          )}
        </Lane>
      );
    })}
    <NowLine
      track={laneAt(0).track}
      top={10}
      bottom={height - 10}
      stepCount={STEPS.length}
      reached={[{ track: laneAt(0).track, shares: [MOMENT] }]}
    />
  </>
);

const WIDE_HEIGHT = lanesHeight(FORMS.length, WIDE_HIGH);
const TALL_HEIGHT = lanesHeight(FORMS.length, TALL_LANE);

export const WhenItCanBeDone = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HEIGHT,
      drawing: drawingOf(index => wideLane(index, WIDE_HIGH), WIDE_HEIGHT, [
        { at: { x: 620, y: 200 }, r: 280, colour: 'cyan' },
        { at: { x: 200, y: 120 }, r: 220, colour: 'mint', strength: 0.6 },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HEIGHT,
      drawing: drawingOf(tallLane, TALL_HEIGHT, [
        { at: { x: 180, y: 160 }, r: 220, colour: 'cyan' },
        { at: { x: 180, y: 420 }, r: 220, colour: 'mint', strength: 0.6 },
      ]),
    }}
    isNarrated={false}
  />
);

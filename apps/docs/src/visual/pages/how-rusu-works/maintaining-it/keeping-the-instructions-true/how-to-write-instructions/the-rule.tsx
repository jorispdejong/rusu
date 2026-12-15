import { Fragment, useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Leg, type Route } from '@/figure/agent/route';
import { Ping, ReadSweep } from '@/figure/drawings/effects';
import { HoldsCheck } from '@/figure/drawings/folder-row';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { SoftShadow } from '@/figure/look/depth';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

const LABEL =
  'A rule drawn as a wall of six courses, each closing one way a rule fails: a property of the good result, a reason that names what breaks, the wrong action quoted, a test for a judgement call, the excuse closed, and a strength that matches the stakes. The wall starts as six gaps. The least willing reader, an agent that wants to skip the rule in the middle of a task, slips through each gap with its excuse, such as "tidying up is not deleting". The part that closes that gap lands, the excuse is struck, and the rule is written out beside the wall: a deleted file stays for its full term, because a mistaken delete is for good; not "cleared old files to free space"; ask: might its owner want it back?; even when it looks like a duplicate; never empty another user\'s trash.';

const SUMMARY = 'a rule is built from parts; each part closes one way it fails';

const PARTS = [
  {
    name: 'a property of the good result',
    excuse: '"nothing says what to keep"',
    text: 'a deleted file stays for its full term',
    step: 'slipped through: nothing said what to keep; the good result closed it',
  },
  {
    name: 'a reason naming what breaks',
    excuse: '"this rule is only for safety"',
    text: 'because a mistaken delete is for good',
    step: 'slipped through: "only for safety"; the reason closed it',
  },
  {
    name: 'the wrong action, quoted',
    excuse: '"tidying up is not deleting"',
    text: 'not "cleared old files to free space"',
    step: 'slipped through: "tidying up is not deleting"; the quote closed it',
  },
  {
    name: 'a test for a judgement call',
    excuse: '"it looked safe to me"',
    text: 'ask: might its owner want it back?',
    step: 'slipped through: "it looked safe"; the test closed it',
  },
  {
    name: 'the excuse, closed',
    excuse: '"this one is only a duplicate"',
    text: 'even when it looks like a duplicate',
    step: 'slipped through: "only a duplicate"; the closed excuse stopped it',
  },
  {
    name: 'strength to match the stakes',
    excuse: '"it only said should"',
    text: "never empty another user's trash",
    step: 'slipped through: "it only said should"; "never" closed it',
  },
];

const STEPS: FigureStep[] = PARTS.map(part => ({ agent: 'a7f2', text: part.step }));

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const HIDDEN_IN_STORY = STEP_STOPS.map(() => ABSENT);

const ACTORS = ['skipper', 'prober'];

const GAP_REACH = 0.45;

type Layout = {
  width: number;
  height: number;
  wall: { x: number; top: number; width: number; course: number; gap: number };
  wallCaps: Point;
  rule: { x: number; y: number; width: number; height: number };
  rowAt: (index: number, middle: number) => Point;
  hasNumbers: boolean;
  readerX: number;
  readerNote: Point;
  from: Point;
  exit: Point;
  tag: 'right' | 'above';
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const courseTop = (layout: Layout, index: number): number =>
  layout.wall.top + index * (layout.wall.course + layout.wall.gap);

const courseMiddle = (layout: Layout, index: number): number => courseTop(layout, index) + layout.wall.course / 2;

const WIDE_TOP = 64;

const WIDE: Layout = {
  width: 940,
  height: 440,
  wall: { x: 150, top: WIDE_TOP, width: 320, course: 46, gap: 10 },
  wallCaps: { x: 150, y: 40 },
  rule: { x: 516, y: WIDE_TOP - 54, width: 408, height: 6 * 56 + 54 + 6 },
  rowAt: (_index, middle) => ({ x: 544, y: middle + 5 }),
  hasNumbers: false,
  readerX: 112,
  readerNote: { x: 24, y: 420 },
  from: { x: 112, y: -50 },
  exit: { x: 112, y: 500 },
  tag: 'right',
  pools: [
    { at: { x: 310, y: 220 }, r: 300, colour: 'cyan', strength: 0.7 },
    { at: { x: 720, y: 220 }, r: 300, colour: 'mint', strength: 1 },
  ],
};

const TALL_SHEET_TOP = 346;

const TALL: Layout = {
  width: 360,
  height: 610,
  wall: { x: 56, top: 52, width: 290, course: 38, gap: 6 },
  wallCaps: { x: 56, y: 32 },
  rule: { x: 12, y: TALL_SHEET_TOP, width: 336, height: 50 + 6 * 34 + 14 },
  rowAt: index => ({ x: 64, y: TALL_SHEET_TOP + 50 + 10 + index * 34 + 16 }),
  hasNumbers: true,
  readerX: 26,
  readerNote: { x: 16, y: 334 },
  from: { x: 26, y: -50 },
  exit: { x: -50, y: 300 },
  tag: 'above',
  pools: [
    { at: { x: 190, y: 170 }, r: 240, colour: 'cyan', strength: 0.7 },
    { at: { x: 180, y: 450 }, r: 220, colour: 'mint', strength: 1 },
  ],
};

const routeOf = (layout: Layout, reach: number): Route => {
  const stops = PARTS.map((_, index) => ({ x: layout.readerX, y: courseMiddle(layout, index) }));
  const legs: Leg[] = stops.map((to, index) => {
    const from = stops[index - 1] ?? layout.from;
    return { to, via: { x: 2 * reach - layout.readerX, y: 1.5 * to.y - 0.5 * from.y } };
  });
  return { from: layout.from, legs, exit: layout.exit, exitVia: { x: layout.readerX, y: layout.exit.y - 30 } };
};

interface CourseProps {
  layout: Layout;
  index: number;
}

const Course = ({ layout, index }: CourseProps) => {
  const shadowId = useId();
  const faceId = useId();
  const part = PARTS[index];
  if (!part) return null;
  const { x, width, course } = layout.wall;
  const y = courseTop(layout, index);
  const middle = y + course / 2;

  return (
    <>
      <StepGate from={0} until={index + 1}>
        <rect
          x={x}
          y={y}
          width={width}
          height={course}
          rx='12'
          strokeWidth='1.5'
          strokeDasharray='5 6'
          className={cn('fill-ink/[0.025] stroke-ink/30', FADE)}
          style={at(100 + index * 70)}
        />
      </StepGate>
      <Part steps={[index + 1]}>
        <g className={APPEAR} style={at(150)}>
          <defs>
            <SoftShadow id={shadowId} lift={10} blur={12} />
            <linearGradient id={faceId} x1='0' y1='0' x2='1' y2='1'>
              <stop offset='0' stopColor='var(--color-cyan)' stopOpacity='0.1' />
              <stop offset='1' stopColor='var(--color-cyan)' stopOpacity='0.32' />
            </linearGradient>
          </defs>
          <rect
            x={x}
            y={y}
            width={width}
            height={course}
            rx='12'
            filter={`url(#${shadowId})`}
            className='fill-surface stroke-ink/6 dark:stroke-ink/12'
          />
          <rect x={x} y={y} width={width} height={course} rx='12' fill={`url(#${faceId})`} />
          <rect x={x} y={y + course - 5} width={width} height='5' rx='2.5' className='fill-cyan/35' />
          {layout.hasNumbers && (
            <text x={x + 16} y={middle + 5} className='fill-ink/45 font-code text-[13.5px] font-semibold'>
              {index + 1}
            </text>
          )}
          <text
            x={x + (layout.hasNumbers ? 36 : 20)}
            y={middle + 5}
            className='fill-ink font-text text-[15px] font-semibold'
          >
            {part.name}
          </text>
          <HoldsCheck x={x + width - 22} y={middle - 1} />
        </g>
      </Part>
    </>
  );
};

interface RuleRowProps {
  layout: Layout;
  index: number;
}

const RuleRow = ({ layout, index }: RuleRowProps) => {
  const part = PARTS[index];
  if (!part) return null;
  const row = layout.rowAt(index, courseMiddle(layout, index));

  return (
    <Part steps={[index + 1]}>
      {layout.hasNumbers && (
        <text x={row.x - 24} y={row.y} className='fill-ink/45 font-code text-[13.5px] font-semibold'>
          {index + 1}
        </text>
      )}
      <OnStep at={[index + 1]}>
        <Rewrite x={row.x} y={row.y} before={part.excuse} after={part.text} look='text' delay={350} />
      </OnStep>
      <StepGate from={index + 2}>
        <text x={row.x} y={row.y} className='fill-ink font-text text-[14px] font-medium'>
          {part.text}
        </text>
      </StepGate>
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const { rule, wall } = layout;
  const throughGap = routeOf(layout, wall.x + wall.width * GAP_REACH);
  const alongWall = routeOf(layout, wall.x - 8);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={pool.colour}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <FigureText x={layout.wallCaps.x} y={layout.wallCaps.y} kind='caps' className='fill-ink/60' delay={100}>
        one rule, six parts
      </FigureText>
      <Sheet {...rule} owner='project' caps='the rule' delay={200}>
        {PARTS.map((part, index) => (
          <RuleRow key={part.name} layout={layout} index={index} />
        ))}
      </Sheet>
      {PARTS.map((part, index) => (
        <Course key={part.name} layout={layout} index={index} />
      ))}
      <FigureText x={layout.readerNote.x} y={layout.readerNote.y} kind='note' delay={600}>
        the least willing reader
      </FigureText>
      {PARTS.map((part, index) => {
        const middle = courseMiddle(layout, index);
        const row = layout.rowAt(index, middle);
        return (
          <Fragment key={part.name}>
            {ACTORS.map(actor => (
              <OnArrival key={actor} actor={actor} stop={index}>
                <Ping x={wall.x + wall.width - 22} y={middle - 1} r={14} colour='holds' delay={250} />
                <ReadSweep
                  x={row.x - 12}
                  y={row.y - 19}
                  width={rule.x + rule.width - row.x - 4}
                  height={28}
                  corner={9}
                />
              </OnArrival>
            ))}
          </Fragment>
        );
      })}
      <Actor
        id='skipper'
        route={throughGap}
        stepStops={STEP_STOPS}
        restStop={ABSENT}
        rest='stay'
        names={['a7f2']}
        tag={layout.tag}
      />
      <Actor id='prober' route={alongWall} stepStops={HIDDEN_IN_STORY} names={['a7f2']} tag={layout.tag} />
    </>
  );
};

export const TheRule = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

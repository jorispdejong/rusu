import type { ReactNode } from 'react';

import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';
import {
  PlansBeside,
  TreeChange,
  type TreeStates,
  capsuleIn,
} from '@/visual/pages/for-humans/maintaining-it/keeping-the-plans-true/memory/plans-beside';
import type { Box } from '@/visual/pages/for-humans/parts';

const LABEL =
  'What a question blocks. The tree of plans is in progress, with sign-in done. Question q-7f3a, does a refund have a limit?, has the path _rusu/plans/payments/refunds.md, and points at the plan refunds. Agent a7f2 marks refunds blocked itself, and the marker travels up the tree to payments. The root stays in progress, because account is still open, and a7f2 goes on with account. Question q-2b91, should Rust get a convention?, has no path. It points at no plan and blocks none, and its problem says what each answer leads to: if yes, a convention is written for Rust, and if no, Rust follows no convention.';

const SUMMARY = 'a question with a path blocks that plan, and a question without one blocks none';

const STEPS: FigureStep[] = [
  { text: 'q-7f3a has a path, and points at refunds' },
  { agent: 'a7f2', text: 'marks refunds [!] itself' },
  { agent: 'a7f2', text: 'lets the marker travel up, to payments' },
  { agent: 'a7f2', text: 'goes on with account, which the question does not block' },
  { text: 'q-2b91 has no path, blocks no plan, and says what each answer leads to' },
];

const POINTS_STEP = 1;
const MARK_STEP = 2;
const UP_STEP = 3;
const ALONE_STEP = 5;

const MARKER = 'marker';
const MARKER_STOPS = [ABSENT, 0, 0, 1, 1];

const IN_PROGRESS: TreeStates = {
  root: 'started',
  website: 'started',
  payments: 'started',
  signIn: 'done',
  account: 'started',
  refunds: 'started',
};

const BLOCKED: TreeStates = { ...IN_PROGRESS, payments: 'blocked', refunds: 'blocked' };

const PATH = '_rusu/plans/payments/refunds.md';

const ROWS = { question: 78, path: 106, first: 136, second: 160 };
const KEY_INSET = 30;
const SLOT = { height: 26, width: 120, lift: 18 };
const CAPSULE_CORNER = 15;

type Layout = {
  width: number;
  height: number;
  valueInset: number;
  outline: Box;
  blocking: Box;
  alone: Box;
  points: Bend;
  marker: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' }>;
};

const WIDE: Layout = {
  width: 940,
  height: 380,
  valueInset: 80,
  outline: { x: 54, y: 40, width: 316, height: 186 },
  blocking: { x: 440, y: 24, width: 420, height: 128 },
  alone: { x: 440, y: 176, width: 420, height: 186 },
  points: { from: { x: 440, y: 130 }, to: { x: 354, y: 197 }, via: { x: 390, y: 190 } },
  marker: {
    from: { x: -40, y: 300 },
    legs: [
      { to: { x: 306, y: 250 }, via: { x: 160, y: 300 }, tag: 'right' },
      { to: { x: 210, y: 266 }, orbit: { x: 210, y: 250 }, tag: 'right' },
    ],
  },
  pools: [
    { at: { x: 210, y: 140 }, r: 220, colour: 'mint' },
    { at: { x: 650, y: 200 }, r: 260, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 624,
  valueInset: 70,
  outline: { x: 22, y: 14, width: 316, height: 186 },
  blocking: { x: 6, y: 252, width: 348, height: 128 },
  alone: { x: 6, y: 404, width: 348, height: 186 },
  points: { from: { x: 274, y: 252 }, to: { x: 274, y: 188 }, via: { x: 274, y: 220 } },
  marker: {
    from: { x: 400, y: 226 },
    legs: [
      { to: { x: 318, y: 226 }, tag: 'below' },
      { to: { x: 178, y: 236 }, orbit: { x: 178, y: 220 }, tag: 'left' },
    ],
  },
  pools: [
    { at: { x: 180, y: 110 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 440 }, r: 240, colour: 'cyan' },
  ],
};

interface PathRowProps {
  card: Box;
  children: ReactNode;
}

const PathRow = ({ card, children }: PathRowProps) => (
  <>
    <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.path} kind='mono' className='fill-ink/50'>
      path
    </FigureText>
    {children}
  </>
);

interface CardProps {
  card: Box;
  valueInset: number;
}

const Blocking = ({ card, valueInset }: CardProps) => (
  <Sheet {...card} name='q-7f3a' owner='agent' delay={100} steps={[POINTS_STEP]}>
    <Part steps={[POINTS_STEP]}>
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.question} delay={250}>
        Does a refund have a limit?
      </FigureText>
      <PathRow card={card}>
        <FigureText x={card.x + valueInset} y={card.y + ROWS.path} kind='mono' delay={350}>
          {PATH}
        </FigureText>
      </PathRow>
    </Part>
  </Sheet>
);

const Alone = ({ card, valueInset }: CardProps) => (
  <Added step={ALONE_STEP} box={card} corner={20}>
    <Sheet {...card} name='q-2b91' owner='agent'>
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.question}>
        Should Rust get a convention?
      </FigureText>
      <PathRow card={card}>
        <rect
          x={card.x + valueInset - 10}
          y={card.y + ROWS.path - SLOT.lift}
          width={SLOT.width}
          height={SLOT.height}
          rx='9'
          fill='none'
          strokeWidth='1.4'
          strokeDasharray={OUTSIDE_DASH}
          className='stroke-ink/40'
        />
      </PathRow>
      <line
        x1={card.x + 16}
        x2={card.x + card.width - 16}
        y1={card.y + ROWS.path + 14}
        y2={card.y + ROWS.path + 14}
        className='stroke-ink/8'
      />
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.first + 8} kind='note'>
        if yes, a convention is written for Rust
      </FigureText>
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.second + 8} kind='note'>
        if no, Rust follows no convention
      </FigureText>
    </Sheet>
  </Added>
);

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={`${pool.at.x}-${pool.at.y}`} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    <PlansBeside outline={layout.outline} states={IN_PROGRESS} steps={[POINTS_STEP]} />
    <Part steps={[MARK_STEP]}>
      <TreeChange outline={layout.outline} ids={['refunds']} states={BLOCKED} step={MARK_STEP} />
    </Part>
    <Part steps={[UP_STEP]}>
      <TreeChange outline={layout.outline} ids={['payments']} states={BLOCKED} step={UP_STEP} />
    </Part>
    <Blocking card={layout.blocking} valueInset={layout.valueInset} />
    <Flow {...layout.points} owner='agent' delay={500} steps={[POINTS_STEP]} />
    <Part steps={[ALONE_STEP]}>
      <Alone card={layout.alone} valueInset={layout.valueInset} />
    </Part>
    <OnArrival actor={MARKER} stop={1}>
      <Flash {...capsuleIn(layout.outline, 'account')} corner={CAPSULE_CORNER} />
    </OnArrival>
    <Actor id={MARKER} route={layout.marker} stepStops={MARKER_STOPS} rest='stay' names={['a7f2']} />
  </>
);

export const WhatAQuestionBlocks = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

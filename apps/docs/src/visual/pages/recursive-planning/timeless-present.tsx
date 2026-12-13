import type { ReactNode } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Commit, type LabelSide, Landing, Rail } from '@/figure/history';
import { FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';
import { Travel } from '@/figure/travel';
import { TypedLine } from '@/figure/typed-line';

import { type Phase, StepPhases } from './step-phases';

const LABEL =
  'The timeless present. Four commits change one plan, users.md: add name, add nickname, rename name, drop nickname. Git keeps every version, and each one sinks into the history as a faded copy, so the history only grows. The plan itself is one file that holds only what is true now. Its line name is renamed to full_name in place, and nickname is struck out and gone. At the last commit one line reaches MEMORY.md, the reason nickname must not come back: it duplicates full_name.';

const SUMMARY = 'git keeps every version; the plan holds only what is true now';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'added name: git records it, and the plan holds name' },
  { agent: 'a7f2', text: 'added nickname: git grows, and the plan holds both' },
  { agent: 'a7f2', text: 'renamed name: the plan holds full_name, and name is gone' },
  { agent: 'a7f2', text: 'dropped nickname: the plan forgets it, and memory keeps why' },
];

const STEP_STOPS = [0, 1, 2, 3];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7'];

const COMMITS = ['add name', 'add nickname', 'rename name', 'drop nickname'];

const VERSIONS = [['name'], ['name', 'nickname'], ['full_name', 'nickname'], ['full_name']];

const LINE_SIZE = 15;
const LINE_GAP = 32;
const SNAPSHOT_ROW = 20;
const SNAPSHOT_HEAD = 30;
const TEXT_X = 44;

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  bands: Array<{ at: Point; text: string }>;
  rail: string;
  commits: Point[];
  labelSide: LabelSide;
  snapshots: Point[];
  snapshotWidth: number;
  plan: Box;
  memory: Box;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const lineY = (plan: Box, line: number): number => plan.y + 86 + line * LINE_GAP;

const WIDE_PLAN: Box = { x: 330, y: 250, width: 270, height: 128 };
const WIDE_MEMORY: Box = { x: 650, y: 304, width: 262, height: 92 };
const WIDE_XS = [220, 410, 600, 790];

const WIDE: Layout = {
  width: 940,
  height: 420,
  bands: [
    { at: { x: 30, y: 105 }, text: 'git' },
    { at: { x: 30, y: 330 }, text: 'plan' },
  ],
  rail: 'M 110 100 H 900',
  commits: WIDE_XS.map(x => ({ x, y: 100 })),
  labelSide: 'above',
  snapshots: WIDE_XS.map(x => ({ x: x - 75, y: 132 })),
  snapshotWidth: 150,
  plan: WIDE_PLAN,
  memory: WIDE_MEMORY,
  route: {
    from: { x: 200, y: 520 },
    legs: [
      { to: { x: 304, y: lineY(WIDE_PLAN, 0) - 5 }, via: { x: 220, y: 400 }, tag: 'left' },
      { to: { x: 304, y: lineY(WIDE_PLAN, 1) - 5 } },
      { to: { x: 304, y: lineY(WIDE_PLAN, 0) - 5 } },
      { to: { x: 630, y: WIDE_MEMORY.y + 64 }, via: { x: 470, y: 450 }, tag: 'above' },
    ],
    exit: { x: 980, y: 460 },
    exitVia: { x: 800, y: 470 },
  },
  pools: [
    { at: { x: 470, y: 320 }, r: 300, colour: 'mint' },
    { at: { x: 500, y: 120 }, r: 280, colour: 'cyan' },
  ],
};

const TALL_PLAN: Box = { x: 22, y: 452, width: 316, height: 120 };
const TALL_MEMORY: Box = { x: 22, y: 592, width: 316, height: 92 };
const TALL_YS = [80, 170, 260, 350];

const TALL: Layout = {
  width: 360,
  height: 694,
  bands: [
    { at: { x: 22, y: 34 }, text: 'git' },
    { at: { x: 22, y: 436 }, text: 'plan' },
  ],
  rail: 'M 36 54 V 396',
  commits: TALL_YS.map(y => ({ x: 36, y })),
  labelSide: 'right',
  snapshots: TALL_YS.map(y => ({ x: 192, y: y - 34 })),
  snapshotWidth: 146,
  plan: TALL_PLAN,
  memory: TALL_MEMORY,
  route: {
    from: { x: 420, y: 520 },
    legs: [
      { to: { x: 290, y: lineY(TALL_PLAN, 0) - 5 }, via: { x: 360, y: 480 }, tag: 'above' },
      { to: { x: 290, y: lineY(TALL_PLAN, 1) - 5 } },
      { to: { x: 290, y: lineY(TALL_PLAN, 0) - 5 } },
      { to: { x: 290, y: TALL_MEMORY.y + 64 }, via: { x: 340, y: 600 }, tag: 'above' },
    ],
    exit: { x: 420, y: 700 },
    exitVia: { x: 360, y: 720 },
  },
  pools: [
    { at: { x: 180, y: 520 }, r: 240, colour: 'mint' },
    { at: { x: 200, y: 200 }, r: 240, colour: 'cyan' },
  ],
};

interface LineProps {
  plan: Box;
  line: number;
  children: ReactNode;
}

const Line = ({ plan, line, children }: LineProps) => (
  <g>
    <circle cx={plan.x + 28} cy={lineY(plan, line) - 5} r='4.5' className='fill-cyan' />
    {children}
  </g>
);

const textOf = (plan: Box, line: number, text: string) => (
  <text
    x={plan.x + TEXT_X}
    y={lineY(plan, line)}
    className='fill-ink font-code font-medium'
    style={{ fontSize: LINE_SIZE }}
  >
    {text}
  </text>
);

const firstLine = (plan: Box): Phase[] => [
  {
    from: 1,
    still: (
      <Line plan={plan} line={0}>
        {textOf(plan, 0, 'name')}
      </Line>
    ),
    acted: (
      <Line plan={plan} line={0}>
        <TypedLine x={plan.x + TEXT_X} y={lineY(plan, 0)} text='name' size={LINE_SIZE} delay={200} />
      </Line>
    ),
  },
  {
    from: 3,
    still: (
      <Line plan={plan} line={0}>
        {textOf(plan, 0, 'full_name')}
      </Line>
    ),
    acted: (
      <Line plan={plan} line={0}>
        <Rewrite x={plan.x + TEXT_X} y={lineY(plan, 0)} before='name' after='full_name' size={LINE_SIZE} delay={200} />
      </Line>
    ),
  },
];

const secondLine = (plan: Box): Phase[] => [
  {
    from: 2,
    still: (
      <Line plan={plan} line={1}>
        {textOf(plan, 1, 'nickname')}
      </Line>
    ),
    acted: (
      <Line plan={plan} line={1}>
        <TypedLine x={plan.x + TEXT_X} y={lineY(plan, 1)} text='nickname' size={LINE_SIZE} delay={200} />
      </Line>
    ),
  },
  {
    from: 4,
    still: null,
    acted: (
      <g data-act='' style={{ animation: 'figure-gone 500ms var(--ease-settle) 1500ms both' }}>
        <Line plan={plan} line={1}>
          <Rewrite x={plan.x + TEXT_X} y={lineY(plan, 1)} before='nickname' after='' size={LINE_SIZE} delay={200} />
        </Line>
      </g>
    ),
  },
];

const snapshotHeight = (rows: number): number => SNAPSHOT_HEAD + rows * SNAPSHOT_ROW + 8;

interface SnapshotProps {
  at: Point;
  width: number;
  rows: string[];
}

const Snapshot = ({ at: spot, width, rows }: SnapshotProps) => (
  <g opacity='0.62'>
    <rect
      x={spot.x}
      y={spot.y}
      width={width}
      height={snapshotHeight(rows.length)}
      rx='12'
      className='fill-surface/80 stroke-ink/12'
    />
    <text x={spot.x + 14} y={spot.y + 21} className='fill-ink/60 font-code text-[13.5px] font-semibold'>
      users.md
    </text>
    {rows.map((row, order) => (
      <text
        key={row}
        x={spot.x + 14}
        y={spot.y + SNAPSHOT_HEAD + 13 + order * SNAPSHOT_ROW}
        className='fill-ink/80 font-code text-[13.5px] font-medium'
      >
        {row}
      </text>
    ))}
  </g>
);

interface VersionProps {
  layout: Layout;
  index: number;
}

const Version = ({ layout, index }: VersionProps) => {
  const commit = layout.commits[index] ?? { x: 0, y: 0 };
  const snapshot = layout.snapshots[index] ?? commit;
  const from = { x: layout.plan.x + 30, y: layout.plan.y + 10 };

  return (
    <Part steps={[index + 1]}>
      <Commit {...commit} label={COMMITS[index]} side={layout.labelSide} delay={300} />
      <Travel from={from} to={snapshot} delay={700}>
        <Snapshot at={snapshot} width={layout.snapshotWidth} rows={VERSIONS[index] ?? []} />
      </Travel>
      {layout.labelSide === 'above' && (
        <g aria-hidden='true' className={FADE} style={at(1200)}>
          <line
            x1={commit.x}
            y1={commit.y + 18}
            x2={commit.x}
            y2={snapshot.y}
            strokeWidth='1.5'
            strokeDasharray='2 4'
            className='stroke-ink/25'
          />
        </g>
      )}
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const { plan, memory } = layout;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      {layout.bands.map(band => (
        <FigureText key={band.text} x={band.at.x} y={band.at.y} kind='caps' className='fill-ink/50' delay={200}>
          {band.text}
        </FigureText>
      ))}
      <Rail d={layout.rail} delay={200} />
      {COMMITS.map((_, index) => (
        <Version key={index} layout={layout} index={index} />
      ))}
      <Sheet {...plan} name='users.md' owner='project' note='now' hasGlow delay={200}>
        <StepPhases phases={firstLine(plan)} />
        <StepPhases phases={secondLine(plan)} />
      </Sheet>
      <Part steps={[4]}>
        <Sheet {...memory} name='MEMORY.md' owner='project' delay={300}>
          <FigureText x={memory.x + 26} y={memory.y + 74} kind='note' className='fill-ink/80' delay={500}>
            nickname duplicates full_name
          </FigureText>
        </Sheet>
      </Part>
      {[0, 1, 2].map(stop => (
        <OnArrival key={stop} actor='agent' stop={stop}>
          <Flash x={plan.x + 12} y={lineY(plan, stop === 1 ? 1 : 0) - 22} width={plan.width - 24} height={30} />
        </OnArrival>
      ))}
      <OnArrival actor='agent' stop={3}>
        <ReadSweep x={memory.x} y={memory.y} width={memory.width} height={memory.height} corner={20} />
      </OnArrival>
      {layout.commits.map((commit, index) => (
        <OnArrival key={index} actor='agent' stop={index}>
          <Landing from={{ x: plan.x + plan.width / 2, y: plan.y }} to={commit} />
        </OnArrival>
      ))}
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const TimelessPresent = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

import { useId } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { SoftShadow } from '@/figure/depth';
import { Flash, Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Mark } from '@/figure/flip';
import { Flow } from '@/figure/flow';
import { BEAD, Commit, Pointer, Rail } from '@/figure/history';
import { APPEAR, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import { OnStep, StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, chipBox, markOf } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip, WorkGroup } from '@/visual/pages/how-rusu-works/work-group';

import { CODE_NAMES, COMMITS, PLAN_NAMES, StampChip } from './scene';

const LABEL =
  'Bound through coverage. The project holds payments with the code files refunds.ts and rules.ts. The plan folders hold payments with its README.md and refunds.md, which describes that code, and the history of commits runs under both. coverage.json pops into the plan folder payments, drawn open at the centre: it serves the plan refunds.md. Its rows tie the plan to its code files, refunds.ts and rules.ts. Each row carries a stamp, the commit a0ac at which plan and file last agreed, and a line runs from each stamp to that commit on the history, so the binding is held in git. Only a plan file is bound to code: the README of payments covers none. Agent a7f2 writes coverage.json with the command rusu coverage add, never by hand.';

const SUMMARY = 'coverage.json binds a plan to its code files, each stamped with a commit in the history';

const STEPS: FigureStep[] = [
  { text: 'the code of payments, its plans, and the history of commits under them' },
  { text: 'coverage.json pops into payments, and serves refunds.md' },
  { text: 'its rows tie refunds.md to its code files: refunds.ts and rules.ts' },
  { text: 'each with a stamp: the commit in the history where plan and file last agreed' },
  { text: 'only a plan file is bound to code, and a README covers none' },
  { agent: 'a7f2', text: 'writes it with a command, never by hand' },
];

const GROUND_STEP = 1;
const FILE_STEP = 2;
const TIE_STEP = 3;
const STAMP_STEP = 4;
const README_STEP = 5;
const COMMAND_STEP = 6;

const WRITER = 'writer';
const COMMAND_STOP = 0;
const WRITER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, COMMAND_STOP];

const STAMPED = 1;
const COMMAND = 'rusu coverage add';

const SHEET_NAME = 'coverage.json';
const HEAD_BASELINE = 31;
const DIVIDER = 46;
const KEY_ROW = 70;
const ENTRY_ROWS = [102, 130];
const ROW_INSET = 20;
const ENTRY_INSET = 38;
const PILL_WIDTH = 52;
const PILL_HEIGHT = 22;
const PILL_INSET = 18;

type Covered = 'refunds' | 'rules';
const COVERED: Covered[] = ['refunds', 'rules'];

type Layout = {
  width: number;
  height: number;
  project: Box;
  code: Box;
  codeName?: Point;
  plansName?: Point;
  chips: Record<Covered, Point>;
  outline: Box;
  plans: Box;
  sheet: Box;
  refunds: Point;
  readme: Point;
  keyTie: { from: Point; to: Point; via?: Point };
  codeTies: Record<Covered, { from: Point; to: Point; via?: Point }>;
  rail: { label: Point; y: number; from: number; to: number; xs: number[] };
  command: Point;
  writer: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 404,
  project: { x: 20, y: 30, width: 240, height: 236 },
  code: { x: 34, y: 76, width: 212, height: 176 },
  codeName: { x: 48, y: 102 },
  plansName: { x: 318, y: 102 },
  chips: { refunds: { x: 78, y: 124 }, rules: { x: 78, y: 184 } },
  outline: { x: 290, y: 30, width: 630, height: 236 },
  plans: { x: 304, y: 76, width: 602, height: 176 },
  sheet: { x: 404, y: 88, width: 300, height: 152 },
  refunds: { x: 772, y: 120 },
  readme: { x: 772, y: 186 },
  keyTie: { from: { x: 704, y: 153 }, to: { x: 768, y: 135 } },
  codeTies: {
    refunds: { from: { x: 404, y: 190 }, to: { x: 183, y: 139 } },
    rules: { from: { x: 404, y: 218 }, to: { x: 168, y: 199 } },
  },
  rail: { label: { x: 28, y: 316 }, y: 340, from: 28, to: 912, xs: [220, 520] },
  command: { x: 690, y: 33 },
  writer: { from: { x: 600, y: -40 }, legs: [{ to: { x: 672, y: 53 }, tag: 'left' }], exit: { x: 980, y: 20 } },
  pools: [
    { at: { x: 140, y: 160 }, r: 170, colour: 'cyan' },
    { at: { x: 554, y: 160 }, r: 260, colour: 'mint' },
    { at: { x: 470, y: 340 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 600,
  project: { x: 6, y: 6, width: 348, height: 120 },
  code: { x: 16, y: 54, width: 328, height: 56 },
  chips: { refunds: { x: 108, y: 67 }, rules: { x: 219, y: 67 } },
  outline: { x: 16, y: 150, width: 328, height: 292 },
  plans: { x: 26, y: 186, width: 308, height: 242 },
  plansName: { x: 38, y: 212 },
  sheet: { x: 110, y: 196, width: 216, height: 152 },
  refunds: { x: 225, y: 384 },
  readme: { x: 110, y: 384 },
  keyTie: { from: { x: 275, y: 348 }, to: { x: 275, y: 382 } },
  codeTies: {
    refunds: { from: { x: 180, y: 196 }, to: { x: 158, y: 99 } },
    rules: { from: { x: 260, y: 196 }, to: { x: 262, y: 99 } },
  },
  rail: { label: { x: 20, y: 518 }, y: 540, from: 20, to: 340, xs: [80, 230] },
  command: { x: 16, y: 452 },
  writer: { from: { x: 400, y: 472 }, legs: [{ to: { x: 254, y: 472 }, tag: 'right' }], exit: { x: 400, y: 440 } },
  pools: [
    { at: { x: 180, y: 70 }, r: 160, colour: 'cyan' },
    { at: { x: 200, y: 290 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 540 }, r: 180, colour: 'cyan', strength: 0.6 },
  ],
};

const beadAt = (layout: Layout, index: number): Point => ({ x: layout.rail.xs[index] ?? 0, y: layout.rail.y });

const entryY = (layout: Layout, order: number): number => layout.sheet.y + (ENTRY_ROWS[order] ?? 0);

const pillBox = (layout: Layout, order: number): Box => ({
  x: layout.sheet.x + layout.sheet.width - PILL_INSET - PILL_WIDTH,
  y: entryY(layout, order) - PILL_HEIGHT / 2 - 5,
  width: PILL_WIDTH,
  height: PILL_HEIGHT,
});

interface SheetProps {
  sheet: Box;
}

const SheetFrame = ({ sheet }: SheetProps) => {
  const shadowId = useId();
  return (
    <g>
      <defs>
        <SoftShadow id={shadowId} lift={10} blur={14} />
      </defs>
      <rect {...sheet} rx='18' filter={`url(#${shadowId})`} className='fill-surface stroke-ink/6 dark:stroke-ink/12' />
      <rect
        {...sheet}
        rx='18'
        fill='none'
        strokeWidth='2'
        className='stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'
      />
      <text
        x={sheet.x + ROW_INSET}
        y={sheet.y + HEAD_BASELINE}
        className='fill-ink font-code text-[16px] font-semibold'
      >
        {SHEET_NAME}
      </text>
      <line
        x1={sheet.x + 14}
        x2={sheet.x + sheet.width - 14}
        y1={sheet.y + DIVIDER}
        y2={sheet.y + DIVIDER}
        strokeWidth='1'
        className='stroke-ink/10'
      />
      <text x={sheet.x + ROW_INSET} y={sheet.y + KEY_ROW} className='fill-ink font-code text-[14.5px] font-medium'>
        {PLAN_NAMES.refunds}
      </text>
    </g>
  );
};

const drawingOf = (layout: Layout) => {
  const { sheet } = layout;
  const refundsPlan = chipBox(layout.refunds, PLAN_NAMES.refunds);
  const readme = chipBox(layout.readme, PLAN_NAMES.readme);
  const stamp = beadAt(layout, STAMPED);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Place {...layout.project} name='project' delay={100} steps={[GROUND_STEP]} />
      <WorkGroup {...layout.code} name='payments' nameAt={layout.codeName} delay={200} steps={[GROUND_STEP]} />
      {COVERED.map((file, order) => (
        <WorkChip
          key={file}
          {...layout.chips[file]}
          name={CODE_NAMES[file]}
          delay={300 + order * 80}
          steps={[GROUND_STEP]}
        />
      ))}
      <OwnerOutline {...layout.outline} owner='plans' label='plan folders' delay={150} steps={[GROUND_STEP]} />
      <WorkGroup {...layout.plans} name='payments' nameAt={layout.plansName} delay={250} steps={[GROUND_STEP]} />
      <WorkChip {...layout.readme} name={PLAN_NAMES.readme} delay={400} steps={[GROUND_STEP]} />
      <WorkChip {...layout.refunds} name={PLAN_NAMES.refunds} delay={450} steps={[GROUND_STEP]} />
      <Rail
        d={`M ${layout.rail.from} ${layout.rail.y} H ${layout.rail.to}`}
        comets={1}
        periodMs={7000}
        delay={300}
        steps={[GROUND_STEP]}
      />
      <Part steps={[GROUND_STEP]}>
        <FigureText x={layout.rail.label.x} y={layout.rail.label.y} kind='caps' className='fill-ink/50' delay={400}>
          history
        </FigureText>
        <Commit {...beadAt(layout, 0)} label={COMMITS[0]} delay={600} />
        <StepGate from={GROUND_STEP} until={STAMP_STEP}>
          <Commit {...stamp} label={COMMITS[STAMPED]} delay={700} />
        </StepGate>
        <StepGate from={STAMP_STEP}>
          <Commit {...stamp} kind='stamp' label={COMMITS[STAMPED]} />
        </StepGate>
      </Part>
      <Part steps={[FILE_STEP]}>
        <Added step={FILE_STEP} box={sheet} corner={18}>
          <SheetFrame sheet={sheet} />
        </Added>
        <Flow {...layout.keyTie} owner='project' delay={900} />
      </Part>
      <Part steps={[TIE_STEP]}>
        {COVERED.map((file, order) => (
          <g key={file} className={APPEAR} style={at(200 + order * 150)}>
            <text
              x={sheet.x + ENTRY_INSET}
              y={entryY(layout, order)}
              className='fill-ink font-code text-[14.5px] font-medium'
            >
              {CODE_NAMES[file]}
            </text>
          </g>
        ))}
        {COVERED.map((file, order) => (
          <Flow key={file} {...layout.codeTies[file]} owner='project' delay={600 + order * 200} phase={order * 500} />
        ))}
      </Part>
      <OnStep at={[TIE_STEP]}>
        {COVERED.map((file, order) => {
          const box = chipBox(layout.chips[file], CODE_NAMES[file]);
          return (
            <Ping
              key={file}
              x={box.x + box.width / 2}
              y={box.y + box.height / 2}
              r={box.width / 2 + 8}
              colour='holds'
              delay={1200 + order * 200}
            />
          );
        })}
      </OnStep>
      <Part steps={[STAMP_STEP]}>
        {COVERED.map((file, order) => {
          const pill = pillBox(layout, order);
          const from = { x: pill.x + pill.width, y: pill.y + pill.height / 2 };
          const to = { x: stamp.x + 16, y: stamp.y - BEAD - 14 };
          return (
            <g key={file}>
              <g className={APPEAR} style={at(200 + order * 150)}>
                <StampChip box={pill} stamp={COMMITS[STAMPED]} />
              </g>
              <Pointer from={from} to={to} via={{ x: from.x + 34, y: to.y - 24 }} delay={700 + order * 200} />
            </g>
          );
        })}
      </Part>
      <Part steps={[README_STEP]}>
        <g className={APPEAR} style={at(200)}>
          <Mark {...markOf(readme)} kind='open' />
        </g>
        <g className={APPEAR} style={at(500)}>
          <Mark {...markOf(refundsPlan)} kind='holds' />
        </g>
      </Part>
      <CommandChip {...layout.command} command={COMMAND} delay={200} steps={[COMMAND_STEP]} />
      <OnArrival actor={WRITER} stop={COMMAND_STOP}>
        <Flash {...sheet} corner={18} />
      </OnArrival>
      <Actor id={WRITER} route={layout.writer} stepStops={WRITER_STOPS} names={['a7f2', '3c9e', 'e41b']} />
    </>
  );
};

export const Coverage = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

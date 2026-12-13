import type { ReactNode } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { Flash, ReadSweep, Toast } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { BEAD, Commit, type CommitKind, Landing, Pointer, Rail } from '@/figure/history';
import { APPEAR, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';

import { type Phase, StepPhases } from './step-phases';

const LABEL =
  'A plan bound to its code. coverage.json ties the plan refunds.md to the code files src/refund.ts and src/rules.ts, each with a stamp, the commit a0ac911 at which plan and code last agreed. In the history of src/refund.ts two later commits change the file, and the detector writes DRIFT.md. An agent reads DRIFT.md, then the plan, then the code. They agree, so it stamps src/refund.ts again at 9f3b7a1, the newest commit, and DRIFT.md is deleted. src/rules.ts did not change and keeps its stamp.';

const SUMMARY = 'a stamp records where plan and code agreed; a change calls an agent to stamp again';

const STEPS: FigureStep[] = [
  { text: 'coverage.json ties refunds.md to its code, stamped at a0ac911' },
  { text: 'two later commits changed src/refund.ts' },
  { text: 'the detector wrote DRIFT.md' },
  { agent: 'a7f2', text: 'read DRIFT.md before anything else' },
  { agent: 'a7f2', text: 'read refunds.md, the intent' },
  { agent: 'a7f2', text: 'read src/refund.ts against it' },
  { agent: 'a7f2', text: 'found that they agree, and stamped src/refund.ts at 9f3b7a1' },
];

const STEP_STOPS = [ABSENT, ABSENT, ABSENT, 0, 1, 2, 3];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7'];

const STAMPED_AT = 7;

const OLD_STAMP = 'a0ac911';

const NEW_STAMP = '9f3b7a1';

const CODE = ['src/rules.ts', 'src/refund.ts'];

const RESTAMPED = 1;

type HistoryCommit = { label: string; kinds: Array<{ from: number; kind: CommitKind | null }>; note?: string };

const HISTORY: HistoryCommit[] = [
  { label: '3e8a1f0', kinds: [{ from: 1, kind: 'work' }] },
  {
    label: OLD_STAMP,
    kinds: [
      { from: 1, kind: 'stamp' },
      { from: STAMPED_AT, kind: 'work' },
    ],
  },
  {
    label: 'c41d2e0',
    kinds: [
      { from: 2, kind: 'changed' },
      { from: STAMPED_AT, kind: 'work' },
    ],
  },
  {
    label: NEW_STAMP,
    kinds: [
      { from: 2, kind: 'changed' },
      { from: STAMPED_AT, kind: 'stamp' },
    ],
  },
];

const ROW_GAP = 40;
const CHIP_WIDTH = 86;
const CARD_HEIGHT = 44;

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  plan: Point;
  sheet: Box;
  code: Point[];
  history: { caps: Point; y: number; from: number; to: number; xs: number[] };
  changedLabel: Point;
  drift: Point;
  toast: Point;
  hasPointer: boolean;
  flows: Array<{ from: Point; to: Point; via?: Point }>;
  driftFlow: { from: Point; to: Point; via: Point };
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const chipOf = (sheet: Box, row: number): Point => ({
  x: sheet.x + sheet.width - 24 - CHIP_WIDTH,
  y: sheet.y + 86 + row * ROW_GAP - 19,
});

const WIDE_SHEET: Box = { x: 262, y: 34, width: 300, height: 146 };

const WIDE: Layout = {
  width: 940,
  height: 470,
  plan: { x: 30, y: 84 },
  sheet: WIDE_SHEET,
  code: [
    { x: 700, y: 62 },
    { x: 700, y: 128 },
  ],
  history: { caps: { x: 50, y: 262 }, y: 330, from: 50, to: 900, xs: [120, 330, 580, 790] },
  changedLabel: { x: 685, y: 284 },
  drift: { x: 440, y: 396 },
  toast: { x: 412, y: 216 },
  hasPointer: true,
  flows: [
    { from: { x: 163, y: 106 }, to: { x: 262, y: 106 } },
    { from: { x: 562, y: 115 }, to: { x: 700, y: 84 } },
    { from: { x: 562, y: 155 }, to: { x: 700, y: 150 } },
  ],
  driftFlow: { from: { x: 685, y: 350 }, to: { x: 562, y: 418 }, via: { x: 680, y: 412 } },
  route: {
    from: { x: 300, y: 520 },
    legs: [
      { to: { x: 410, y: 418 }, via: { x: 330, y: 460 }, tag: 'left' },
      { to: { x: 96, y: 48 }, via: { x: 150, y: 260 }, tag: 'right' },
      { to: { x: 884, y: 150 }, via: { x: 640, y: 0 }, tag: 'above' },
      { to: { x: 596, y: 52 }, via: { x: 760, y: 10 }, tag: 'above' },
    ],
    exit: { x: 420, y: -60 },
    exitVia: { x: 520, y: -10 },
  },
  pools: [
    { at: { x: 420, y: 130 }, r: 300, colour: 'mint' },
    { at: { x: 640, y: 380 }, r: 220, colour: 'cyan' },
  ],
};

const TALL_SHEET: Box = { x: 22, y: 92, width: 316, height: 146 };

const TALL: Layout = {
  width: 360,
  height: 606,
  plan: { x: 22, y: 18 },
  sheet: TALL_SHEET,
  code: [
    { x: 22, y: 264 },
    { x: 192, y: 264 },
  ],
  history: { caps: { x: 22, y: 344 }, y: 420, from: 22, to: 338, xs: [48, 128, 220, 306] },
  changedLabel: { x: 263, y: 386 },
  drift: { x: 22, y: 512 },
  toast: { x: 190, y: 558 },
  hasPointer: false,
  flows: [{ from: { x: 42, y: 62 }, to: { x: 42, y: 92 } }],
  driftFlow: { from: { x: 263, y: 440 }, to: { x: 144, y: 532 }, via: { x: 263, y: 524 } },
  route: {
    from: { x: 420, y: 560 },
    legs: [
      { to: { x: 196, y: 534 }, via: { x: 320, y: 584 }, tag: 'above' },
      { to: { x: 200, y: 40 }, via: { x: 360, y: 300 }, tag: 'right' },
      { to: { x: 268, y: 336 }, via: { x: 120, y: 200 }, tag: 'right' },
      { to: { x: 300, y: 112 }, via: { x: 330, y: 240 }, tag: 'above' },
    ],
    exit: { x: 420, y: 40 },
    exitVia: { x: 380, y: 60 },
  },
  pools: [
    { at: { x: 180, y: 180 }, r: 250, colour: 'mint' },
    { at: { x: 180, y: 500 }, r: 220, colour: 'cyan' },
  ],
};

interface ChipProps {
  at: Point;
  children: ReactNode;
}

const Chip = ({ at: spot, children }: ChipProps) => (
  <g>
    <rect x={spot.x} y={spot.y} width={CHIP_WIDTH} height='26' rx='13' className='fill-cyan/25 stroke-cyan/60' />
    {children}
  </g>
);

const stampText = (spot: Point, stamp: string) => (
  <text
    x={spot.x + CHIP_WIDTH / 2}
    y={spot.y + 18}
    textAnchor='middle'
    className='fill-ink font-code text-[13.5px] font-semibold'
  >
    {stamp}
  </text>
);

const restampPhases = (spot: Point): Phase[] => {
  const textX = spot.x + 13;
  return [
    { from: 1, still: <Chip at={spot}>{stampText(spot, OLD_STAMP)}</Chip> },
    {
      from: STAMPED_AT,
      still: <Chip at={spot}>{stampText(spot, NEW_STAMP)}</Chip>,
      acted: (
        <Chip at={spot}>
          <Rewrite
            x={textX}
            y={spot.y + 18}
            before={OLD_STAMP}
            after={NEW_STAMP}
            size={13.5}
            delay={200}
            className='font-semibold'
          />
        </Chip>
      ),
    },
  ];
};

interface CoverageProps {
  sheet: Box;
}

const Coverage = ({ sheet }: CoverageProps) => (
  <Sheet {...sheet} name='coverage.json' owner='project' delay={300} steps={[1, STAMPED_AT]}>
    {CODE.map((path, row) => {
      const chip = chipOf(sheet, row);
      return (
        <g key={path} className={APPEAR} style={at(500 + row * 100)}>
          <text x={sheet.x + 24} y={chip.y + 18} className='fill-ink font-code text-[14px] font-medium'>
            {path}
          </text>
          {row === RESTAMPED ? (
            <StepPhases phases={restampPhases(chip)} />
          ) : (
            <Chip at={chip}>{stampText(chip, OLD_STAMP)}</Chip>
          )}
        </g>
      );
    })}
  </Sheet>
);

interface HistoryProps {
  layout: Layout;
}

const History = ({ layout }: HistoryProps) => {
  const { history } = layout;
  const at = (index: number): Point => ({ x: history.xs[index] ?? 0, y: history.y });

  return (
    <>
      <Part steps={[1]}>
        <FigureText x={history.caps.x} y={history.caps.y} kind='caps' className='fill-ink/50' delay={600}>
          history of
        </FigureText>
        <FigureText x={history.caps.x} y={history.caps.y + 22} kind='mono' className='font-medium' delay={600}>
          src/refund.ts
        </FigureText>
        <Rail d={`M ${history.from} ${history.y} H ${history.to}`} delay={600} />
      </Part>
      {HISTORY.map((commit, index) => {
        const spot = at(index);
        const first = commit.kinds[0]?.from ?? 1;
        return (
          <Part key={commit.label} steps={[first]}>
            <StepPhases
              phases={commit.kinds.map(({ from, kind }) => ({
                from,
                still: kind && <Commit {...spot} kind={kind} delay={from === first ? 800 + index * 120 : 0} />,
              }))}
            />
            <FigureText
              x={spot.x}
              y={spot.y + 48}
              kind='mono'
              anchor='middle'
              className='font-medium'
              delay={800 + index * 120}
            >
              {commit.label}
            </FigureText>
          </Part>
        );
      })}
      <StepPhases
        phases={[
          {
            from: 2,
            still: (
              <FigureText
                x={layout.changedLabel.x}
                y={layout.changedLabel.y}
                anchor='middle'
                className='fill-coral'
                delay={1200}
              >
                changed after its stamp
              </FigureText>
            ),
          },
          { from: STAMPED_AT, still: null },
        ]}
      />
      {[1, 3].map(index => (
        <StepPhases
          key={index}
          phases={[
            { from: index === 1 ? 1 : STAMPED_AT, still: <StampNote at={at(index)} /> },
            ...(index === 1 ? [{ from: STAMPED_AT, still: null }] : []),
          ]}
        />
      ))}
    </>
  );
};

interface StampNoteProps {
  at: Point;
}

const StampNote = ({ at: spot }: StampNoteProps) => (
  <FigureText x={spot.x} y={spot.y + 69} kind='note' anchor='middle'>
    stamp
  </FigureText>
);

interface StampPointerProps {
  layout: Layout;
}

const StampPointer = ({ layout }: StampPointerProps) => {
  const chip = chipOf(layout.sheet, RESTAMPED);
  const from = { x: chip.x + CHIP_WIDTH / 2, y: chip.y + 30 };
  const toward = (index: number) => {
    const x = layout.history.xs[index] ?? 0;
    return { to: { x, y: layout.history.y - BEAD - 12 }, via: { x: (from.x + x) / 2, y: layout.history.y - 60 } };
  };

  return (
    <StepPhases
      phases={[
        { from: 1, still: <Pointer from={from} {...toward(1)} delay={1200} /> },
        { from: STAMPED_AT, still: <Pointer from={from} {...toward(3)} delay={900} /> },
      ]}
    />
  );
};

const drawingOf = (layout: Layout) => {
  const { sheet, drift } = layout;
  const driftWidth = fileWidth('DRIFT.md');
  const newStamp = { x: layout.history.xs[3] ?? 0, y: layout.history.y };
  const chip = chipOf(sheet, RESTAMPED);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <FileCard
        x={layout.plan.x}
        y={layout.plan.y}
        name='refunds.md'
        owner='project'
        note='the plan'
        delay={200}
        steps={[1, 5]}
      />
      <Coverage sheet={sheet} />
      {CODE.map((path, order) => (
        <FileCard
          key={path}
          x={layout.code[order]?.x ?? 0}
          y={layout.code[order]?.y ?? 0}
          name={path}
          owner='project'
          delay={400 + order * 100}
          steps={order === RESTAMPED ? [1, 2, 6] : [1]}
        />
      ))}
      <Part steps={[1]}>
        {layout.flows.map((flow, order) => (
          <Flow key={order} {...flow} owner='project' delay={500 + order * 150} phase={order * 500} />
        ))}
      </Part>
      <History layout={layout} />
      {layout.hasPointer && <StampPointer layout={layout} />}
      <StepPhases
        phases={[
          {
            from: 3,
            still: (
              <>
                <Flow {...layout.driftFlow} owner='agent' delay={300} />
                <FileCard x={drift.x} y={drift.y} name='DRIFT.md' owner='engine' delay={500} />
                <Call x={drift.x + driftWidth + 16} y={drift.y + CARD_HEIGHT / 2} delay={700} />
              </>
            ),
          },
          {
            from: STAMPED_AT,
            still: (
              <FileCard
                x={drift.x}
                y={drift.y}
                name='DRIFT.md'
                owner='engine'
                state='struck'
                note='deleted, no drift left'
              />
            ),
          },
        ]}
      />
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={drift.x} y={drift.y} width={driftWidth} height={CARD_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep x={layout.plan.x} y={layout.plan.y} width={fileWidth('refunds.md')} height={CARD_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <ReadSweep
          x={layout.code[RESTAMPED]?.x ?? 0}
          y={layout.code[RESTAMPED]?.y ?? 0}
          width={fileWidth(CODE[RESTAMPED] ?? '')}
          height={CARD_HEIGHT}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <Flash x={sheet.x + 12} y={chip.y - 8} width={sheet.width - 24} height={42} />
        <Landing from={{ x: chip.x + CHIP_WIDTH / 2, y: chip.y + 30 }} to={newStamp} isStamp />
        <Toast x={layout.toast.x} y={layout.toast.y} anchor='middle'>
          plan and code agree
        </Toast>
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const BoundToCode = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

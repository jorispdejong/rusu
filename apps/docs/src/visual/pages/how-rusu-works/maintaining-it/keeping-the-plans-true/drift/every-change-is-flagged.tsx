import { cn } from '@rusu/ui/class-names';

import { Mark } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { Flow, flowPath } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { APPEAR, FADE, at, drawable } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { KeptMark } from '@/visual/pages/how-rusu-works/kept-mark';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, chipBox, markOf } from '@/visual/pages/how-rusu-works/parts';
import { WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import { StaleRing } from './scene';

const LABEL =
  'Every change is flagged. On one side stands the project with its code files, sign-in.ts, account.ts and refunds.ts. On the other side stand the plan folders with the plans sign-in.md, account.md and refunds.md. A boundary takes in all the code of the project, so no file is left out. Every file inside the boundary is bound to a plan, and each plan holds. Agent a7f2 changes refunds.ts. Because the file is bound, the change is flagged at its plan, refunds.md, and a label reads: the flag is certain. The agent then brings the plan in line with the code, and the plan holds again. A second label reads: the fix is cheap. Agent after agent changes a file somewhere inside the boundary, and every change is flagged at its plan and brought in line.';

const SUMMARY = 'every change inside the boundary is flagged at its plan, and an agent brings the plan in line';

const STEPS: FigureStep[] = [
  { text: 'the code of the project, and the plans beside it' },
  { text: 'a boundary takes in all the code' },
  { text: 'every file inside it is bound to a plan' },
  { agent: 'a7f2', text: 'changes refunds.ts, and the change is flagged at its plan' },
  { agent: 'a7f2', text: 'brings the plan in line with the code, which is cheap' },
];

const GROUND_STEP = 1;
const BOUNDARY_STEP = 2;
const BIND_STEP = 3;
const CHANGE_STEP = 4;
const SYNC_STEP = 5;

const KEEPER = 'keeper';
const CODE_STOP = 0;
const PLAN_STOP = 1;
const NEXT_CODE_STOP = 2;
const NEXT_PLAN_STOP = 3;
const KEEPER_STOPS = [ABSENT, ABSENT, ABSENT, CODE_STOP, PLAN_STOP];

const LINK_WIDTH = 3;
const LINK_END_GAP = 4;
const CODE_STAND_GAP = 14;
const PLAN_STAND_GAP = 22;
const CHIP_CORNER = 9;
const FLAG_RUN_MS = 650;
const FLAG_AFTER_MS = 250;
const FLAG_STAYS_MS = 1500;

const FILES = ['signIn', 'account', 'refunds'] as const;

type File = (typeof FILES)[number];

const CODE_NAMES: Record<File, string> = { signIn: 'sign-in.ts', account: 'account.ts', refunds: 'refunds.ts' };
const PLAN_NAMES: Record<File, string> = { signIn: 'sign-in.md', account: 'account.md', refunds: 'refunds.md' };

const CHANGED: File = 'refunds';

type Side = 'across' | 'down';

type Layout = {
  width: number;
  height: number;
  side: Side;
  project: Box;
  boundary: Box;
  plans: Box;
  code: Record<File, Point>;
  plan: Record<File, Point>;
  next: File;
  flagVerdict: Point;
  fixVerdict: Point;
  keeper: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE_CODE: Record<File, Point> = {
  signIn: { x: 84, y: 118 },
  account: { x: 84, y: 170 },
  refunds: { x: 84, y: 222 },
};

const WIDE_PLAN: Record<File, Point> = {
  signIn: { x: 680, y: 118 },
  account: { x: 680, y: 170 },
  refunds: { x: 680, y: 222 },
};

const TALL_CODE: Record<File, Point> = {
  signIn: { x: 34, y: 142 },
  account: { x: 117, y: 84 },
  refunds: { x: 200, y: 142 },
};

const TALL_PLAN: Record<File, Point> = {
  signIn: { x: 34, y: 316 },
  account: { x: 117, y: 374 },
  refunds: { x: 200, y: 316 },
};

const standBy = (spot: Point, name: string, gap: number): Point => {
  const box = chipBox(spot, name);
  return { x: box.x + box.width + gap, y: box.y + box.height / 2 };
};

const WIDE: Layout = {
  width: 940,
  height: 330,
  flagVerdict: { x: 485, y: 106 },
  fixVerdict: { x: 485, y: 272 },
  side: 'across',
  project: { x: 30, y: 20, width: 290, height: 282 },
  boundary: { x: 54, y: 92, width: 242, height: 186 },
  plans: { x: 650, y: 92, width: 260, height: 186 },
  code: WIDE_CODE,
  plan: WIDE_PLAN,
  next: 'signIn',
  keeper: {
    from: { x: 260, y: -40 },
    legs: [
      { to: standBy(WIDE_CODE.refunds, CODE_NAMES.refunds, CODE_STAND_GAP), tag: 'below' },
      { to: standBy(WIDE_PLAN.refunds, PLAN_NAMES.refunds, PLAN_STAND_GAP), via: { x: 500, y: 350 }, tag: 'right' },
      { to: standBy(WIDE_CODE.signIn, CODE_NAMES.signIn, CODE_STAND_GAP), via: { x: 500, y: -60 }, tag: 'above' },
      { to: standBy(WIDE_PLAN.signIn, PLAN_NAMES.signIn, PLAN_STAND_GAP), via: { x: 500, y: -10 }, tag: 'right' },
    ],
    exit: { x: 980, y: 60 },
  },
  pools: [
    { at: { x: 175, y: 165 }, r: 200, colour: 'cyan' },
    { at: { x: 480, y: 185 }, r: 220, colour: 'mint', strength: 0.6 },
    { at: { x: 780, y: 185 }, r: 200, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 470,
  flagVerdict: { x: 180, y: 254 },
  fixVerdict: { x: 180, y: 452 },
  side: 'down',
  project: { x: 6, y: 6, width: 348, height: 198 },
  boundary: { x: 16, y: 66, width: 328, height: 126 },
  plans: { x: 6, y: 296, width: 348, height: 130 },
  code: TALL_CODE,
  plan: TALL_PLAN,
  next: 'account',
  keeper: {
    from: { x: 400, y: 240 },
    legs: [
      { to: standBy(TALL_CODE.refunds, CODE_NAMES.refunds, CODE_STAND_GAP), tag: 'above' },
      { to: standBy(TALL_PLAN.refunds, PLAN_NAMES.refunds, PLAN_STAND_GAP), via: { x: 346, y: 244 }, tag: 'below' },
      { to: standBy(TALL_CODE.account, CODE_NAMES.account, CODE_STAND_GAP), via: { x: 336, y: 230 }, tag: 'right' },
      { to: standBy(TALL_PLAN.account, PLAN_NAMES.account, PLAN_STAND_GAP), via: { x: 384, y: 244 }, tag: 'right' },
    ],
    exit: { x: 400, y: 440 },
  },
  pools: [
    { at: { x: 180, y: 110 }, r: 190, colour: 'cyan' },
    { at: { x: 180, y: 250 }, r: 170, colour: 'mint', strength: 0.6 },
    { at: { x: 180, y: 360 }, r: 190, colour: 'mint' },
  ],
};

const codeBox = (layout: Layout, file: File): Box => chipBox(layout.code[file], CODE_NAMES[file]);

const planBox = (layout: Layout, file: File): Box => chipBox(layout.plan[file], PLAN_NAMES[file]);

const linkEnds = (layout: Layout, file: File): { from: Point; to: Point; via: Point } => {
  const code = codeBox(layout, file);
  const plan = planBox(layout, file);
  const from =
    layout.side === 'across'
      ? { x: code.x + code.width, y: code.y + code.height / 2 }
      : { x: code.x + code.width / 2, y: code.y + code.height };
  const to =
    layout.side === 'across'
      ? { x: plan.x - LINK_END_GAP, y: plan.y + plan.height / 2 }
      : { x: plan.x + plan.width / 2, y: plan.y - LINK_END_GAP };
  return { from, to, via: { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 } };
};

interface TakenInProps {
  box: Box;
  delay: number;
}

const TakenIn = ({ box, delay }: TakenInProps) => (
  <rect
    aria-hidden='true'
    data-act=''
    x={box.x - 5}
    y={box.y - 5}
    width={box.width + 10}
    height={box.height + 10}
    rx={CHIP_CORNER + 5}
    strokeWidth='2'
    className='fill-mint/30 stroke-mint'
    style={{ animation: `figure-flash 1800ms ease-out ${delay}ms both` }}
  />
);

interface FlagRunProps {
  from: Point;
  to: Point;
  via: Point;
}

const FlagRun = ({ from, to, via }: FlagRunProps) => (
  <path
    aria-hidden='true'
    data-act=''
    d={flowPath(from, to, via)}
    {...drawable}
    fill='none'
    strokeWidth={LINK_WIDTH + 1}
    strokeLinecap='round'
    className='stroke-coral'
    style={{
      animation: `figure-draw ${FLAG_RUN_MS}ms var(--ease-settle) ${FLAG_AFTER_MS}ms both, figure-gone 500ms ease-in ${FLAG_AFTER_MS + FLAG_RUN_MS + FLAG_STAYS_MS}ms forwards`,
    }}
  />
);

const VERDICT_TONES = {
  certain: 'fill-[color-mix(in_oklab,var(--color-mint)_45%,var(--color-ink))]',
  cheap: 'fill-[color-mix(in_oklab,var(--color-coral)_82%,var(--color-ink))]',
} as const;

const VERDICT_SIZE = 13.5;
const VERDICT_CAPS_UNIT = 0.8;
const VERDICT_ROOM = 10;
const VERDICT_AFTER_MS = 900;

interface VerdictProps {
  spot: Point;
  text: string;
  tone: keyof typeof VERDICT_TONES;
  step: number;
}

const Verdict = ({ spot, text, tone, step }: VerdictProps) => {
  const width = text.length * VERDICT_SIZE * VERDICT_CAPS_UNIT + VERDICT_ROOM * 2;

  return (
    <Part steps={[step]}>
      <g className={FADE} style={at(VERDICT_AFTER_MS)}>
        <rect x={spot.x - width / 2} y={spot.y - 15} width={width} height='22' rx='11' className='fill-surface' />
        <text
          x={spot.x}
          y={spot.y}
          textAnchor='middle'
          className={cn('font-text text-[13.5px] font-bold tracking-[0.13em] uppercase', VERDICT_TONES[tone])}
        >
          {text}
        </text>
      </g>
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const changedPlan = planBox(layout, CHANGED);
  const nextPlan = planBox(layout, layout.next);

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
      {FILES.map((file, order) => (
        <Flow
          key={file}
          {...linkEnds(layout, file)}
          owner='project'
          width={LINK_WIDTH}
          delay={200 + order * 250}
          phase={order * 500}
          steps={[BIND_STEP]}
        />
      ))}
      <OwnerOutline {...layout.boundary} owner='plans' label='boundary' delay={100} steps={[BOUNDARY_STEP]} />
      <OwnerOutline {...layout.plans} owner='plans' label='plan folders' delay={200} steps={[GROUND_STEP]} />
      {FILES.map((file, order) => (
        <WorkChip
          key={file}
          {...layout.code[file]}
          name={CODE_NAMES[file]}
          delay={300 + order * 80}
          steps={[GROUND_STEP]}
        />
      ))}
      {FILES.map((file, order) => (
        <WorkChip
          key={file}
          {...layout.plan[file]}
          name={PLAN_NAMES[file]}
          delay={450 + order * 80}
          steps={[GROUND_STEP]}
        />
      ))}
      <OnStep at={[BOUNDARY_STEP]}>
        {FILES.map((file, order) => (
          <TakenIn key={file} box={codeBox(layout, file)} delay={500 + order * 180} />
        ))}
      </OnStep>
      <Part steps={[BIND_STEP]}>
        {FILES.map((file, order) => (
          <g key={file} className={APPEAR} style={at(1100 + order * 250)}>
            <Mark {...markOf(planBox(layout, file))} kind='holds' />
          </g>
        ))}
      </Part>
      {[
        { stop: CODE_STOP, file: CHANGED },
        { stop: NEXT_CODE_STOP, file: layout.next },
      ].map(({ stop, file }) => (
        <OnArrival key={stop} actor={KEEPER} stop={stop}>
          <Flash {...codeBox(layout, file)} corner={CHIP_CORNER} />
          <FlagRun {...linkEnds(layout, file)} />
        </OnArrival>
      ))}
      <Part steps={[CHANGE_STEP]}>
        <StepGate from={CHANGE_STEP} until={SYNC_STEP}>
          <StaleRing box={changedPlan} delay={FLAG_AFTER_MS + FLAG_RUN_MS - 100} />
        </StepGate>
        <StepGate from={SYNC_STEP}>
          <KeptMark
            actor={KEEPER}
            stop={PLAN_STOP}
            behindAt={CODE_STOP}
            box={changedPlan}
            corner={CHIP_CORNER}
            mark={markOf(changedPlan)}
          />
        </StepGate>
      </Part>
      <Part steps={[SYNC_STEP]}>
        <KeptMark
          actor={KEEPER}
          stop={NEXT_PLAN_STOP}
          behindAt={NEXT_CODE_STOP}
          box={nextPlan}
          corner={CHIP_CORNER}
          mark={markOf(nextPlan)}
        />
      </Part>
      <Verdict spot={layout.flagVerdict} text='the flag is certain' tone='certain' step={CHANGE_STEP} />
      <Verdict spot={layout.fixVerdict} text='the fix is cheap' tone='cheap' step={SYNC_STEP} />
      <Actor id={KEEPER} route={layout.keeper} stepStops={KEEPER_STOPS} names={['a7f2', '3c9e', 'e41b']} />
    </>
  );
};

export const EveryChangeIsFlagged = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

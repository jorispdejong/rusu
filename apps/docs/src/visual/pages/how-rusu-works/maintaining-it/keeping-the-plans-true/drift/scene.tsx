import type { ReactNode } from 'react';

import { Mark } from '@/figure/acts/flip';
import { Rewrite } from '@/figure/acts/rewrite';
import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { BEAD, Commit, type CommitKind, Pointer, Rail } from '@/figure/drawings/history';
import { Place } from '@/figure/drawings/place';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, chipBox, markOf } from '@/visual/pages/how-rusu-works/parts';
import { CHIP_HEIGHT, WorkChip, WorkGroup } from '@/visual/pages/how-rusu-works/work-group';

export type CodeFile = 'refunds' | 'rules' | 'fees';

export type PlanFile = 'root' | 'signIn' | 'account' | 'readme' | 'refunds' | 'coverage' | 'fees' | 'drift';

export const CODE_NAMES: Record<CodeFile, string> = { refunds: 'refunds.ts', rules: 'rules.ts', fees: 'fees.ts' };

export const PLAN_NAMES: Record<PlanFile, string> = {
  root: 'README.md',
  signIn: 'sign-in.md',
  account: 'account.md',
  readme: 'README.md',
  refunds: 'refunds.md',
  coverage: 'coverage.json',
  fees: 'fees.md',
  drift: 'DRIFT.md',
};

export const TO_CARD_CODE = "to: 'card'";
export const TO_CREDIT_CODE = "to: 'credit'";
export const TO_CARD_PLAN = 'refunds go to the card';
export const TO_CREDIT_PLAN = 'refunds go to store credit';

export const COMMITS = ['3e8a', 'a0ac', 'c41d', '7b2e', 'e5f0', '9d14', 'b3a7'] as const;

const LINE_SIZE = 13.5;
const LINE_INSET = 8;
const LINE_BASELINE = 20;
const STAMP_WIDTH = 52;
const STAMP_HEIGHT = 22;
const STAMP_OFFSET = 90;
const ENTRY_BASELINE = 16;
const STALE_GAP = 4;
const CARRY_LEAVES_MS = 240;

export const BEAD_AFTER_MS = TRAVEL_MS + 150;

export type Layout = {
  width: number;
  height: number;
  project: Box;
  work: { website: Box; payments: Box };
  workChips: { signIn: Point; account: Point };
  code: Record<CodeFile, Point>;
  codeLine: Box;
  outline: Box;
  plans: { website: Box; payments: Box };
  planChips: Record<PlanFile, Point>;
  planLine: Box;
  entries: Record<CodeFile, Point>;
  history: { label: Point; d: string; y: number; xs: number[] };
  command: Point;
  oneWay: { from: Point; to: Point; via?: Point };
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

export const WIDE_BASE = {
  width: 940,
  height: 410,
  project: { x: 14, y: 20, width: 370, height: 270 },
  work: {
    website: { x: 28, y: 88, width: 342, height: 44 },
    payments: { x: 28, y: 144, width: 342, height: 132 },
  },
  workChips: { signIn: { x: 120, y: 95 }, account: { x: 211, y: 95 } },
  code: { refunds: { x: 120, y: 152 }, rules: { x: 235, y: 152 }, fees: { x: 120, y: 234 } },
  codeLine: { x: 120, y: 190, width: 126, height: 30 },
  outline: { x: 414, y: 20, width: 512, height: 270 },
  plans: {
    website: { x: 428, y: 88, width: 484, height: 44 },
    payments: { x: 428, y: 144, width: 484, height: 132 },
  },
  planChips: {
    root: { x: 432, y: 44 },
    drift: { x: 542, y: 44 },
    signIn: { x: 514, y: 95 },
    account: { x: 629, y: 95 },
    readme: { x: 514, y: 152 },
    refunds: { x: 621, y: 152 },
    coverage: { x: 745, y: 152 },
    fees: { x: 621, y: 234 },
  },
  planLine: { x: 518, y: 190, width: 227, height: 30 },
  entries: { refunds: { x: 753, y: 192 }, rules: { x: 753, y: 218 }, fees: { x: 753, y: 244 } },
  history: { label: { x: 28, y: 324 }, d: 'M 28 348 H 912', y: 348, xs: [110, 230, 350, 470, 590, 710, 830] },
  command: { x: 690, y: 36 },
  oneWay: { from: { x: 254, y: 214 }, to: { x: 514, y: 222 }, via: { x: 384, y: 292 } },
  pools: [
    { at: { x: 200, y: 160 }, r: 200, colour: 'cyan' },
    { at: { x: 670, y: 160 }, r: 240, colour: 'mint' },
    { at: { x: 470, y: 350 }, r: 220, colour: 'cyan', strength: 0.6 },
  ],
} satisfies Layout;

export const TALL_BASE = {
  width: 360,
  height: 724,
  project: { x: 6, y: 6, width: 348, height: 244 },
  work: {
    website: { x: 16, y: 54, width: 328, height: 44 },
    payments: { x: 16, y: 110, width: 328, height: 128 },
  },
  workChips: { signIn: { x: 108, y: 61 }, account: { x: 199, y: 61 } },
  code: { refunds: { x: 108, y: 118 }, rules: { x: 223, y: 118 }, fees: { x: 108, y: 198 } },
  codeLine: { x: 108, y: 156, width: 126, height: 30 },
  outline: { x: 10, y: 278, width: 340, height: 330 },
  plans: {
    website: { x: 20, y: 342, width: 320, height: 44 },
    payments: { x: 20, y: 398, width: 320, height: 200 },
  },
  planChips: {
    root: { x: 30, y: 298 },
    drift: { x: 137, y: 298 },
    signIn: { x: 104, y: 349 },
    account: { x: 219, y: 349 },
    readme: { x: 104, y: 406 },
    refunds: { x: 211, y: 406 },
    coverage: { x: 111, y: 482 },
    fees: { x: 249, y: 482 },
  },
  planLine: { x: 100, y: 444, width: 226, height: 30 },
  entries: { refunds: { x: 116, y: 520 }, rules: { x: 116, y: 546 }, fees: { x: 116, y: 572 } },
  history: { label: { x: 20, y: 630 }, d: 'M 20 666 H 340', y: 666, xs: [32, 82, 132, 182, 232, 282, 332] },
  command: { x: 120, y: 292 },
  oneWay: { from: { x: 310, y: 242 }, to: { x: 310, y: 292 } },
  pools: [
    { at: { x: 180, y: 130 }, r: 190, colour: 'cyan' },
    { at: { x: 180, y: 440 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 660 }, r: 190, colour: 'cyan', strength: 0.6 },
  ],
} satisfies Layout;

export const codeBox = (layout: Layout, file: CodeFile): Box => chipBox(layout.code[file], CODE_NAMES[file]);

export const planBox = (layout: Layout, file: PlanFile): Box => chipBox(layout.planChips[file], PLAN_NAMES[file]);

export const commitAt = (layout: Layout, index: number): Point => ({
  x: layout.history.xs[index] ?? 0,
  y: layout.history.y,
});

export const stampBox = (layout: Layout, file: CodeFile): Box => ({
  x: layout.entries[file].x + STAMP_OFFSET,
  y: layout.entries[file].y,
  width: STAMP_WIDTH,
  height: STAMP_HEIGHT,
});

export const beside = (box: Box, gap = 16): Point => ({ x: box.x + box.width + gap, y: box.y + box.height / 2 });

export const under = (box: Box, gap = 16): Point => ({ x: box.x + box.width / 2, y: box.y + box.height + gap });

export const underPlanLine = (layout: Layout, shift = 0): Point => ({
  x: layout.planLine.x + layout.planLine.width - 28 + shift,
  y: layout.planLine.y + layout.planLine.height + 14,
});

export const overBead = (layout: Layout, index: number): Point => ({
  x: commitAt(layout, index).x,
  y: layout.history.y - BEAD - 16,
});

const stampEnd = (layout: Layout, index: number): Point => ({
  x: commitAt(layout, index).x + 16,
  y: layout.history.y - BEAD - 14,
});

interface PoolsProps {
  layout: Layout;
}

export const Pools = ({ layout }: PoolsProps) => (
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
  </>
);

interface GroundProps {
  layout: Layout;
  steps?: number[];
}

export const Ground = ({ layout, steps = [1] }: GroundProps) => (
  <>
    <Pools layout={layout} />
    <Place {...layout.project} name='project' delay={100} steps={steps} />
    <WorkGroup {...layout.work.website} name='website' delay={200} steps={steps} />
    <WorkChip {...layout.workChips.signIn} name='sign-in' delay={300} steps={steps} />
    <WorkChip {...layout.workChips.account} name='account' delay={350} steps={steps} />
    <WorkGroup {...layout.work.payments} name='payments' delay={250} steps={steps} />
    <WorkChip {...layout.code.refunds} name={CODE_NAMES.refunds} delay={400} steps={steps} />
    <WorkChip {...layout.code.rules} name={CODE_NAMES.rules} delay={450} steps={steps} />
    <OwnerOutline {...layout.outline} owner='plans' label='plan folders' delay={150} steps={steps} />
    <WorkChip {...layout.planChips.root} name={PLAN_NAMES.root} delay={350} steps={steps} />
    <WorkGroup {...layout.plans.website} name='website' delay={250} steps={steps} />
    <WorkChip {...layout.planChips.signIn} name={PLAN_NAMES.signIn} delay={400} steps={steps} />
    <WorkChip {...layout.planChips.account} name={PLAN_NAMES.account} delay={450} steps={steps} />
    <WorkGroup {...layout.plans.payments} name='payments' delay={300} steps={steps} />
    <WorkChip {...layout.planChips.readme} name={PLAN_NAMES.readme} delay={500} steps={steps} />
    <WorkChip {...layout.planChips.refunds} name={PLAN_NAMES.refunds} delay={550} steps={steps} />
  </>
);

interface LineBoxProps {
  box: Box;
  children: ReactNode;
}

const LineBox = ({ box, children }: LineBoxProps) => (
  <g>
    <rect {...box} rx='9' className='fill-ink/[0.045] dark:fill-ink/[0.08]' />
    {children}
  </g>
);

interface ChangingLineProps {
  box: Box;
  before: string;
  after: string;
  changeAt?: number;
}

const lineText = (box: Box, text: string) => (
  <text
    x={box.x + LINE_INSET}
    y={box.y + LINE_BASELINE}
    className='fill-ink font-code font-medium'
    style={{ fontSize: LINE_SIZE }}
  >
    {text}
  </text>
);

export const ChangingLine = ({ box, before, after, changeAt }: ChangingLineProps) => {
  if (changeAt === undefined) return <LineBox box={box}>{lineText(box, before)}</LineBox>;

  return (
    <LineBox box={box}>
      <StepGate from={1} until={changeAt}>
        {lineText(box, before)}
      </StepGate>
      <OnStep at={[changeAt]}>
        <Rewrite
          x={box.x + LINE_INSET}
          y={box.y + LINE_BASELINE}
          before={before}
          after={after}
          size={LINE_SIZE}
          delay={300}
          className='fill-ink'
        />
      </OnStep>
      <StepGate from={changeAt + 1}>{lineText(box, after)}</StepGate>
    </LineBox>
  );
};

interface LinesProps {
  layout: Layout;
  code: { before: string; after?: string; changeAt?: number };
  plan: { before: string; after?: string; changeAt?: number };
  steps?: number[];
}

export const Lines = ({ layout, code, plan, steps = [1] }: LinesProps) => (
  <Part steps={steps}>
    <g className={APPEAR} style={at(600)}>
      <ChangingLine
        box={layout.codeLine}
        before={code.before}
        after={code.after ?? code.before}
        changeAt={code.changeAt}
      />
      <ChangingLine
        box={layout.planLine}
        before={plan.before}
        after={plan.after ?? plan.before}
        changeAt={plan.changeAt}
      />
    </g>
  </Part>
);

interface StampChipProps {
  box: Box;
  stamp: string;
  restamp?: { to: string; at: number };
}

const stampText = (box: Box, stamp: string) => (
  <text
    x={box.x + box.width / 2}
    y={box.y + ENTRY_BASELINE}
    textAnchor='middle'
    className='fill-ink font-code text-[13.5px] font-semibold'
  >
    {stamp}
  </text>
);

export const StampChip = ({ box, stamp, restamp }: StampChipProps) => (
  <g>
    <rect
      {...box}
      rx={box.height / 2}
      className='fill-mint/30 stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'
    />
    {restamp ? (
      <>
        <StepGate from={1} until={restamp.at}>
          {stampText(box, stamp)}
        </StepGate>
        <OnStep at={[restamp.at]}>
          <Rewrite
            x={box.x + 8}
            y={box.y + ENTRY_BASELINE}
            before={stamp}
            after={restamp.to}
            size={13.5}
            delay={300}
            className='font-semibold'
          />
        </OnStep>
        <StepGate from={restamp.at + 1}>{stampText(box, restamp.to)}</StepGate>
      </>
    ) : (
      stampText(box, stamp)
    )}
  </g>
);

export type Entry = { file: CodeFile; stamp: string; restamp?: { to: string; at: number }; steps?: number[] };

interface EntriesProps {
  layout: Layout;
  entries: Entry[];
  isStampShown?: boolean;
}

export const Entries = ({ layout, entries, isStampShown = true }: EntriesProps) => (
  <>
    {entries.map((entry, order) => {
      const spot = layout.entries[entry.file];
      return (
        <Part key={entry.file} steps={entry.steps}>
          <g className={APPEAR} style={at(200 + order * 120)}>
            <text x={spot.x} y={spot.y + ENTRY_BASELINE} className='fill-ink font-code text-[13.5px] font-medium'>
              {CODE_NAMES[entry.file]}
            </text>
          </g>
          {isStampShown && (
            <g className={APPEAR} style={at(400 + order * 120)}>
              <StampChip box={stampBox(layout, entry.file)} stamp={entry.stamp} restamp={entry.restamp} />
            </g>
          )}
        </Part>
      );
    })}
  </>
);

interface StampLineProps {
  layout: Layout;
  file: CodeFile;
  commit: number;
  delay?: number;
}

export const StampLine = ({ layout, file, commit, delay = 0 }: StampLineProps) => {
  const stamp = stampBox(layout, file);
  const from = { x: stamp.x + stamp.width, y: stamp.y + stamp.height / 2 };
  const to = stampEnd(layout, commit);
  const via = { x: from.x + 34, y: to.y - 24 };

  return <Pointer from={from} to={to} via={via} delay={delay} />;
};

export type HistoryCommit = {
  index: number;
  kinds: Array<{ from: number; kind: CommitKind }>;
};

interface HistoryProps {
  layout: Layout;
  commits: HistoryCommit[];
  steps?: number[];
}

export const History = ({ layout, commits, steps = [1] }: HistoryProps) => (
  <>
    <Rail d={layout.history.d} comets={1} periodMs={7000} delay={300} steps={steps} />
    <Part steps={steps}>
      <FigureText x={layout.history.label.x} y={layout.history.label.y} kind='caps' className='fill-ink/50' delay={400}>
        history
      </FigureText>
    </Part>
    {commits.map(commit => {
      const spot = commitAt(layout, commit.index);
      const first = commit.kinds[0]?.from ?? 1;
      const isLanding = first > 1;
      return (
        <Part key={commit.index} steps={[first]}>
          {commit.kinds.map((phase, order) => {
            const next = commit.kinds[order + 1]?.from;
            return (
              <StepGate key={phase.from} from={phase.from} until={next}>
                <Commit
                  {...spot}
                  kind={phase.kind}
                  label={COMMITS[commit.index]}
                  delay={order === 0 ? (isLanding ? BEAD_AFTER_MS : 600 + commit.index * 120) : 0}
                />
              </StepGate>
            );
          })}
        </Part>
      );
    })}
  </>
);

interface CarryProps {
  from: Point;
  to: Point;
  name: string;
  delay?: number;
}

export const Carry = ({ from, to, name, delay = 0 }: CarryProps) => {
  const width = chipBox(from, name).width;
  const landed = { x: to.x - width / 2, y: to.y - CHIP_HEIGHT / 2 };

  return (
    <Travel from={from} to={landed} delay={delay}>
      <g
        data-act=''
        style={{ animation: `figure-gone ${CARRY_LEAVES_MS}ms ease-in ${delay + TRAVEL_MS + 120}ms both` }}
      >
        <WorkChip {...landed} name={name} />
      </g>
    </Travel>
  );
};

interface StaleRingProps {
  box: Box;
  delay?: number;
}

export const StaleRing = ({ box, delay = 0 }: StaleRingProps) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: `figure-pop 600ms var(--ease-spring) ${delay}ms both` }}
  >
    <rect
      x={box.x - STALE_GAP}
      y={box.y - STALE_GAP}
      width={box.width + STALE_GAP * 2}
      height={box.height + STALE_GAP * 2}
      rx={9 + STALE_GAP}
      fill='none'
      strokeWidth='1.6'
      strokeDasharray='4 5'
      className='stroke-coral'
    />
    <Mark {...markOf(box)} kind='stale' />
  </g>
);

interface NewChipProps {
  at: Point;
  name: string;
  step: number;
  until?: number;
  delay?: number;
}

export const NewChip = ({ at: spot, name, step, until, delay = 0 }: NewChipProps) => (
  <Part steps={[step]} until={until}>
    {step > 1 ? (
      <Added step={step} box={chipBox(spot, name)} corner={9}>
        <WorkChip {...spot} name={name} delay={delay} />
      </Added>
    ) : (
      <WorkChip {...spot} name={name} delay={delay + 500} />
    )}
  </Part>
);

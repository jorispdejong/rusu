import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Commit, HoldsRing, type LabelSide, Landing, Pointer, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { RestRepeat } from '@/figure/rest-loop';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { TRAVEL_MS, Travel } from '@/figure/travel';

import { GhostCommit, GhostRail, LostLink, MiniBead, PopIn } from './replaced';

const LABEL =
  'A branch off main. Agent a7f2 commits the code and the plan on it, the plan at commit 9b05, and stamps last: the stamp names 9b05. A squash would replace the three commits with one new commit, c81a. Commit 9b05 would be gone, and the stamp would name a commit that no longer exists, so DRIFT.md reports a lost stamp. So the branch is merged with a merge commit instead, which keeps every commit of the branch. 9b05 is still in the history, and the stamp still holds.';

const SUMMARY = 'a merge commit keeps every commit of the branch, so every stamp still names a real commit';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'committed the code and its plan on a branch; the plan is commit 9b05' },
  { agent: 'a7f2', text: 'stamped last; the stamp names 9b05' },
  { text: 'a squash would replace the three commits with one new commit, c81a' },
  { text: 'the stamp would name 9b05, which is gone: DRIFT.md reports a lost stamp' },
  { agent: 'a7f2', text: 'merged the branch with a merge commit instead' },
  { text: 'every commit of the branch is kept; 9b05 is still there, and the stamp holds' },
];

const SQUASH = [3, 4];

const MERGED = 5;

const STEP_STOPS = [1, 2, 2, 2, 3, 3];

const NAMES = ['a7f2', 'e41b', 'c2d7', '0e8c', '51fa'];

const COMMITS = [
  { label: 'code', note: '4e1c' },
  { label: 'plan', note: '9b05' },
  { label: 'stamp', note: 'names 9b05' },
] as const;

const PLAN = 1;

type Place = { at: Point; anchor: 'start' | 'middle' | 'end' };

type Layout = {
  width: number;
  height: number;
  main: string;
  branch: string;
  mainLabel: Place;
  branchLabel: Place;
  commits: Point[];
  side: LabelSide;
  ghostLabel: Place;
  pointer: { from: Point; to: Point; via: Point };
  squash: { at: Point; side: LabelSide };
  lost: string;
  drift: { x: number; y: number; width: number };
  call: Point;
  merge: { at: Point; side: LabelSide };
  kept: Array<{ at: Point; text: string }>;
  keptAnchor: 'start' | 'middle';
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 430,
  main: 'M 30 360 H 910',
  branch: 'M 110 360 C 170 360, 160 180, 230 180 H 560 C 630 180, 620 360, 690 360',
  mainLabel: { at: { x: 30, y: 332 }, anchor: 'start' },
  branchLabel: { at: { x: 196, y: 156 }, anchor: 'end' },
  commits: [
    { x: 270, y: 180 },
    { x: 390, y: 180 },
    { x: 510, y: 180 },
  ],
  side: 'below',
  ghostLabel: { at: { x: 390, y: 228 }, anchor: 'middle' },
  pointer: { from: { x: 494, y: 160 }, to: { x: 406, y: 160 }, via: { x: 450, y: 108 } },
  squash: { at: { x: 450, y: 360 }, side: 'below' },
  lost: 'M 450 340 C 440 290, 400 260, 392 202',
  drift: { x: 620, y: 24, width: 290 },
  call: { x: 896, y: 38 },
  merge: { at: { x: 690, y: 360 }, side: 'below' },
  kept: [{ at: { x: 390, y: 290 }, text: 'every commit of the branch stays in the history' }],
  keptAnchor: 'middle',
  route: {
    from: { x: -40, y: 50 },
    legs: [
      { to: { x: 270, y: 82 }, via: { x: 130, y: 36 } },
      { to: { x: 390, y: 82 }, via: { x: 330, y: 50 } },
      { to: { x: 510, y: 82 }, via: { x: 450, y: 50 } },
      { to: { x: 750, y: 296 }, via: { x: 700, y: 110 } },
    ],
    exit: { x: 820, y: 480 },
    exitVia: { x: 800, y: 380 },
  },
  pools: [
    { at: { x: 400, y: 210 }, r: 290, colour: 'cyan' },
    { at: { x: 700, y: 320 }, r: 220, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 740,
  main: 'M 60 50 V 720',
  branch: 'M 60 90 C 60 150, 210 120, 210 180 V 430 C 210 490, 60 470, 60 540',
  mainLabel: { at: { x: 60, y: 34 }, anchor: 'middle' },
  branchLabel: { at: { x: 226, y: 150 }, anchor: 'start' },
  commits: [
    { x: 210, y: 220 },
    { x: 210, y: 315 },
    { x: 210, y: 410 },
  ],
  side: 'left',
  ghostLabel: { at: { x: 176, y: 320 }, anchor: 'end' },
  pointer: { from: { x: 228, y: 398 }, to: { x: 228, y: 327 }, via: { x: 268, y: 362 } },
  squash: { at: { x: 60, y: 352 }, side: 'right' },
  lost: 'M 78 342 C 120 344, 170 340, 196 328',
  drift: { x: 96, y: 556, width: 252 },
  call: { x: 334, y: 570 },
  merge: { at: { x: 60, y: 540 }, side: 'right' },
  kept: [
    { at: { x: 94, y: 600 }, text: 'every commit of the branch' },
    { at: { x: 94, y: 621 }, text: 'stays in the history' },
  ],
  keptAnchor: 'start',
  route: {
    from: { x: 330, y: -40 },
    legs: [
      { to: { x: 310, y: 220 }, via: { x: 340, y: 100 } },
      { to: { x: 310, y: 300 }, via: { x: 336, y: 260 } },
      { to: { x: 310, y: 420 }, via: { x: 336, y: 360 } },
      { to: { x: 130, y: 680 }, via: { x: 300, y: 620 } },
    ],
    exit: { x: 410, y: 720 },
    exitVia: { x: 260, y: 740 },
  },
  pools: [
    { at: { x: 190, y: 300 }, r: 230, colour: 'cyan' },
    { at: { x: 110, y: 600 }, r: 200, colour: 'mint' },
  ],
};

const DRIFT_LINES = [
  { text: 'lost stamp  src/upload.ts', kind: 'mono' as const },
  { text: 'names 9b05, which is gone', kind: 'note' as const },
];

interface BranchProps {
  layout: Layout;
}

const Branch = ({ layout }: BranchProps) => (
  <>
    <Rail d={layout.branch} comets={2} periodMs={6000} delay={300} />
    {COMMITS.map((commit, order) => {
      const at = layout.commits[order];
      if (!at) return null;
      return (
        <Part key={commit.label} steps={order < 2 ? [1] : [2]}>
          <Commit
            x={at.x}
            y={at.y}
            kind={order === 2 ? 'stamp' : 'work'}
            label={commit.label}
            note={commit.note}
            side={layout.side}
            delay={500 + order * 160}
          />
        </Part>
      );
    })}
    <Pointer {...layout.pointer} delay={1200} steps={[2, 6]} />
  </>
);

const Replaced = ({ layout }: BranchProps) => (
  <>
    <GhostRail d={layout.branch} />
    {layout.commits.map((at, order) => (
      <GhostCommit
        key={`${at.x}-${at.y}`}
        x={at.x}
        y={at.y}
        label={order === PLAN ? '9b05' : undefined}
        labelAt={order === PLAN ? { ...layout.ghostLabel.at, anchor: layout.ghostLabel.anchor } : undefined}
      />
    ))}
  </>
);

const drawingOf = (layout: Layout) => {
  const plan = layout.commits[PLAN];
  const squash = layout.squash.at;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={0.7} />
      ))}
      <Rail d={layout.main} comets={2} periodMs={8000} delay={100} />
      <FigureText
        x={layout.mainLabel.at.x}
        y={layout.mainLabel.at.y}
        kind='mono'
        anchor={layout.mainLabel.anchor}
        className='fill-ink/60'
        delay={200}
      >
        main
      </FigureText>
      <Part steps={[1]}>
        <FigureText
          x={layout.branchLabel.at.x}
          y={layout.branchLabel.at.y}
          kind='mono'
          anchor={layout.branchLabel.anchor}
          className='fill-ink/60'
          delay={400}
        >
          upload-retry
        </FigureText>
        <StepGate at={SQUASH} otherwise={<Branch layout={layout} />}>
          <Replaced layout={layout} />
        </StepGate>
      </Part>
      <Part steps={SQUASH} until={MERGED}>
        {layout.commits.map((from, order) => (
          <Travel key={`${from.x}-${from.y}`} from={from} to={squash} delay={order * 140}>
            <MiniBead x={squash.x} y={squash.y} />
          </Travel>
        ))}
        <PopIn delay={TRAVEL_MS + 280}>
          <Commit x={squash.x} y={squash.y} kind='work' label='c81a' note='one new commit' side={layout.squash.side} />
        </PopIn>
      </Part>
      <Part steps={[4]} until={MERGED}>
        <LostLink d={layout.lost} />
        <Sheet
          x={layout.drift.x}
          y={layout.drift.y}
          width={layout.drift.width}
          owner='project'
          name='DRIFT.md'
          lines={DRIFT_LINES}
          delay={300}
        />
        <Call x={layout.call.x} y={layout.call.y} delay={600} />
      </Part>
      <Commit
        x={layout.merge.at.x}
        y={layout.merge.at.y}
        kind='merge'
        label='merge commit'
        side={layout.merge.side}
        delay={1100}
        steps={[MERGED]}
      />
      {plan && <HoldsRing x={plan.x} y={plan.y} delay={600} steps={[6]} />}
      <Part steps={[6]}>
        {layout.kept.map(line => (
          <FigureText key={line.text} x={line.at.x} y={line.at.y} kind='note' anchor={layout.keptAnchor} delay={700}>
            {line.text}
          </FigureText>
        ))}
        {plan && (
          <RestRepeat everyMs={5200}>
            <Ping x={plan.x} y={plan.y} r={24} colour='holds' delay={400} />
          </RestRepeat>
        )}
      </Part>
      {layout.route.legs.map(({ to: stop }, order) => {
        const target = order < COMMITS.length ? layout.commits[order] : layout.merge.at;
        if (!target) return null;
        return (
          <OnArrival key={order} actor='agent' stop={order}>
            <Landing from={stop} to={target} isStamp={order === 2} />
          </OnArrival>
        );
      })}
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const HistoryKept = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

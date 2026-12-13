import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { Bracket, Commit, type CommitKind, Landing, Pointer, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import type { Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { type Moment, Timeline } from '@/figure/timeline';

const LABEL =
  'The stamp comes last. The working tree holds the code and the plan of this agent, and a file of another agent. The agent commits its own paths by name, as commit 4e1a, and the other file stays out. Then it stamps coverage. The stamp writes coverage.json, which records 4e1a as the commit where the plan and its files last agreed, and the agent commits it as b7d2, the last commit. The stamp vouches for the commits before it. The agent confirms that no DRIFT.md remains. When the project pushes, the commits and the stamp go to the remote together. A later commit to src/trash.ts reads as changed until the next stamp.';

const SUMMARY = 'commit by named path, stamp last, check for drift, push the stamp with its commits';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'committed its code and its plan, by named path' },
  { agent: 'a7f2', text: 'stamped coverage at 4e1a, and committed it last' },
  { agent: 'a7f2', text: 'confirmed that no DRIFT.md remains' },
  { agent: 'a7f2', text: 'pushed the stamp with the commits it covers' },
  { text: 'a later commit to src/trash.ts reads as changed until the next stamp' },
];

const STEP_STOPS = [0, 1, 2, 3, 3];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa'];

const OWN_FILES = ['src/trash.ts', 'files/trash.md'];

const CARD_HEIGHT = 44;

const COMMITS: Array<{ kind: CommitKind; label: string; note: string; steps?: number[] }> = [
  { kind: 'work', label: '91d0', note: 'earlier' },
  { kind: 'work', label: '4e1a', note: 'its paths', steps: [1] },
  { kind: 'stamp', label: 'b7d2', note: 'the stamp', steps: [2] },
];

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  tree: Box;
  own: Point[];
  other: Point;
  rail: string;
  commits: Point[];
  later: Point;
  vouches: { from: Point; to: Point; label: Point; text: string };
  coverage: Point;
  records: { from: Point; via: Point } | null;
  recordsNote: Point;
  drift: Point;
  remote: Box;
  remoteNote: Point;
  remoteLine: { x: number; y: number; width: number; moments: Moment[] };
  push: { from: Point; to: Point; via: Point };
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const pushedAt = (offsets: [number, number]): Moment[] => [
  { offset: offsets[0], label: '4e1a' },
  { offset: offsets[1], label: 'b7d2', holds: true },
];

const WIDE: Layout = {
  width: 940,
  height: 460,
  tree: { x: 16, y: 20, width: 420, height: 196 },
  own: [
    { x: 40, y: 78 },
    { x: 40, y: 136 },
  ],
  other: { x: 240, y: 108 },
  rail: 'M 30 300 H 660',
  commits: [
    { x: 80, y: 300 },
    { x: 250, y: 300 },
    { x: 420, y: 300 },
  ],
  later: { x: 580, y: 300 },
  vouches: {
    from: { x: 80, y: 402 },
    to: { x: 250, y: 402 },
    label: { x: 165, y: 432 },
    text: 'the stamp vouches for these',
  },
  coverage: { x: 456, y: 222 },
  records: { from: { x: 464, y: 252 }, via: { x: 330, y: 226 } },
  recordsNote: { x: 466, y: 212 },
  drift: { x: 650, y: 96 },
  remote: { x: 690, y: 220, width: 234, height: 210 },
  remoteNote: { x: 714, y: 282 },
  remoteLine: { x: 726, y: 350, width: 150, moments: pushedAt([30, 120]) },
  push: { from: { x: 664, y: 300 }, to: { x: 712, y: 350 }, via: { x: 700, y: 310 } },
  route: {
    from: { x: -40, y: 250 },
    legs: [
      { to: { x: 250, y: 262 }, via: { x: 140, y: 240 } },
      { to: { x: 420, y: 262 }, via: { x: 335, y: 230 }, tag: 'left' },
      { to: { x: 790, y: 118 }, via: { x: 620, y: 200 }, tag: 'above' },
      { to: { x: 830, y: 312 }, via: { x: 860, y: 200 }, tag: 'above' },
    ],
    exit: { x: 980, y: 480 },
    exitVia: { x: 880, y: 440 },
  },
  pools: [
    { at: { x: 220, y: 130 }, r: 220, colour: 'cyan', strength: 0.6 },
    { at: { x: 340, y: 320 }, r: 240, colour: 'mint', strength: 1 },
    { at: { x: 800, y: 320 }, r: 170, colour: 'blue', strength: 0.3 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 756,
  tree: { x: 8, y: 8, width: 344, height: 250 },
  own: [
    { x: 28, y: 60 },
    { x: 28, y: 114 },
  ],
  other: { x: 28, y: 168 },
  rail: 'M 24 320 H 336',
  commits: [
    { x: 60, y: 320 },
    { x: 160, y: 320 },
    { x: 260, y: 320 },
  ],
  later: { x: 320, y: 320 },
  vouches: {
    from: { x: 60, y: 420 },
    to: { x: 160, y: 420 },
    label: { x: 32, y: 450 },
    text: 'the stamp vouches for these',
  },
  coverage: { x: 150, y: 468 },
  records: null,
  recordsNote: { x: 160, y: 532 },
  drift: { x: 28, y: 534 },
  remote: { x: 8, y: 604, width: 344, height: 144 },
  remoteNote: { x: 32, y: 664 },
  remoteLine: { x: 220, y: 680, width: 100, moments: pushedAt([10, 90]) },
  push: { from: { x: 336, y: 330 }, to: { x: 336, y: 600 }, via: { x: 356, y: 470 } },
  route: {
    from: { x: -40, y: 280 },
    legs: [
      { to: { x: 160, y: 282 }, via: { x: 90, y: 262 } },
      { to: { x: 260, y: 282 }, via: { x: 210, y: 262 } },
      { to: { x: 170, y: 556 }, via: { x: 330, y: 470 } },
      { to: { x: 300, y: 650 }, via: { x: 250, y: 600 }, tag: 'left' },
    ],
    exit: { x: 420, y: 780 },
    exitVia: { x: 380, y: 720 },
  },
  pools: [
    { at: { x: 180, y: 140 }, r: 200, colour: 'cyan', strength: 0.6 },
    { at: { x: 180, y: 380 }, r: 220, colour: 'mint', strength: 1 },
    { at: { x: 180, y: 660 }, r: 170, colour: 'blue', strength: 0.3 },
  ],
};

const drawingOf = (layout: Layout) => {
  const ownWidth = (name: string) => fileWidth(name);
  const [, its, stamp] = layout.commits;
  const coverageWidth = fileWidth('coverage.json', 'holds');

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.colour}-${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Part steps={[1]}>
        <Place {...layout.tree} name='working tree' delay={100} />
        {OWN_FILES.map((name, order) => {
          const spot = layout.own[order] ?? layout.tree;
          return <FileCard key={name} x={spot.x} y={spot.y} name={name} owner='project' delay={250 + order * 90} />;
        })}
        <FileCard
          x={layout.other.x}
          y={layout.other.y}
          name='src/search.ts'
          owner='agent'
          note="another agent's, stays out"
          delay={430}
        />
        <Rail d={layout.rail} delay={300} />
      </Part>
      {COMMITS.map((commit, order) => {
        const spot = layout.commits[order];
        if (!spot) return null;
        return (
          <Commit
            key={commit.label}
            x={spot.x}
            y={spot.y}
            kind={commit.kind}
            label={commit.label}
            note={commit.note}
            delay={order === 0 ? 400 : 700}
            steps={commit.steps ?? [1]}
          />
        );
      })}
      <Part steps={[2]}>
        <FileCard
          x={layout.coverage.x}
          y={layout.coverage.y}
          name='coverage.json'
          owner='project'
          state='holds'
          delay={300}
        />
        <FigureText x={layout.recordsNote.x} y={layout.recordsNote.y} kind='note' delay={900}>
          records 4e1a
        </FigureText>
        {its && layout.records && (
          <Pointer from={layout.records.from} to={{ x: its.x, y: its.y - 20 }} via={layout.records.via} delay={1100} />
        )}
        <Bracket
          from={layout.vouches.from}
          to={layout.vouches.to}
          label={layout.vouches.text}
          labelAt={layout.vouches.label}
          anchor={layout.vouches.label.x < layout.vouches.from.x ? 'start' : 'middle'}
          delay={1500}
        />
      </Part>
      <FileCard
        x={layout.drift.x}
        y={layout.drift.y}
        name='DRIFT.md'
        owner='agent'
        state='struck'
        note='none left'
        delay={300}
        steps={[3]}
      />
      <Part steps={[4]}>
        <Flow {...layout.push} owner='project' delay={300} />
        <Place {...layout.remote} name='remote' isOutside delay={200} />
        <FigureText x={layout.remoteNote.x} y={layout.remoteNote.y} kind='note' delay={400}>
          if the project pushes
        </FigureText>
        <Timeline {...layout.remoteLine} delay={800} />
      </Part>
      <Part steps={[5]} until={6}>
        <Commit
          x={layout.later.x}
          y={layout.later.y}
          kind='changed'
          label='c3e9'
          note='reads as changed'
          side={layout.later.x > layout.width - 80 ? 'above' : 'below'}
          delay={300}
        />
      </Part>
      <OnArrival actor='agent' stop={0}>
        {its && <Landing from={{ x: 120, y: layout.own[1]?.y ?? 0 }} to={its} />}
        {OWN_FILES.map((name, order) => {
          const spot = layout.own[order] ?? layout.tree;
          const width = ownWidth(name);
          return (
            <WriteMark
              key={name}
              x={spot.x}
              y={spot.y}
              width={width}
              height={CARD_HEIGHT}
              check={{ x: spot.x + width + 16, y: spot.y + CARD_HEIGHT / 2 }}
            />
          );
        })}
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        {stamp && (
          <Landing from={{ x: layout.coverage.x + 40, y: layout.coverage.y + CARD_HEIGHT }} to={stamp} isStamp />
        )}
        <WriteMark
          x={layout.coverage.x}
          y={layout.coverage.y}
          width={coverageWidth}
          height={CARD_HEIGHT}
          check={{ x: layout.coverage.x + coverageWidth - 20, y: layout.coverage.y + CARD_HEIGHT / 2 }}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <ReadSweep x={layout.drift.x} y={layout.drift.y} width={fileWidth('DRIFT.md')} height={CARD_HEIGHT} />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const StampComesLast = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

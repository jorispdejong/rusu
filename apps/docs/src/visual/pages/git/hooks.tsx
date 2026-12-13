import { useId } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { CommandChip } from '@/figure/command-chip';
import { type DiffLine, DiffLines } from '@/figure/diff-lines';
import { Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { HoldsCheck } from '@/figure/folder-row';
import { Gate } from '@/figure/gate';
import { Commit, Landing, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine } from '@/figure/typed-line';

import { PopIn } from './replaced';

const LABEL =
  'A commit passes two hooks. Agent a7f2 runs git commit -- src/upload.ts, and the pre-commit hook runs first, in three stages. Its stale-hook check finds a hook of the clone stale and aborts the commit. The agent runs rusu hooks install and commits again, and the check passes. The staged-file rules of the project format src/upload.ts, and the hook stages it again. The index guard finds the index as the hook left it. The commit is made, and the agent goes on at once. In the background, the post-commit hook runs rusu drift check, which writes DRIFT.md, because the code is committed and its stamp is still to come.';

const SUMMARY = 'the pre-commit hook guards each commit; the post-commit hook checks for drift in the background';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'ran git commit -- src/upload.ts; the pre-commit hook runs first' },
  { text: 'a hook of the clone is stale, so the commit is aborted' },
  { agent: 'a7f2', text: 'ran rusu hooks install and committed again; no hook is stale' },
  { agent: 'a7f2', text: 'passed the staged-file rules: src/upload.ts formatted and staged again' },
  { agent: 'a7f2', text: 'passed the index guard: no other process changed the index' },
  { agent: 'a7f2', text: 'made the commit and went on at once' },
  { text: 'post-commit ran rusu drift check in the background: DRIFT.md, until the stamp' },
];

const ABORTED = 2;

const INSTALLED = 3;

const STEP_STOPS = [0, 0, 0, 1, 2, 3, 4];

const NAMES = ['a7f2', 'c2d7', '3c9e', 'd36a'];

const GATES = [
  { lines: ['hooks', 'up to date?'], step: INSTALLED },
  { lines: ['staged-file', 'rules'], step: 4 },
  { lines: ['index', 'guard'], step: 5 },
];

const FORMAT: DiffLine[] = [
  { kind: 'remove', text: 'send(file,3)' },
  { kind: 'add', text: 'send(file, 3)' },
];

const DRIFT = 'DRIFT.md';

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  chip: Point;
  install: Point;
  pre: Box;
  gates: Point[];
  radius: number;
  aborted: { call: Point; lines: Point[]; anchor: 'start' | 'middle' };
  diff: { x: number; y: number; width: number };
  guard: { at: Point; anchor: 'start' | 'middle' };
  rail: string;
  railLabel: Point;
  commit: Point;
  toCheck: { from: Point; to: Point; via?: Point };
  postNote: Point;
  check: Point;
  toDrift: { from: Point; to: Point; via?: Point };
  drift: Point;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  chip: { x: 20, y: 18 },
  install: { x: 360, y: 44 },
  pre: { x: 16, y: 86, width: 596, height: 304 },
  gates: [
    { x: 120, y: 262 },
    { x: 314, y: 262 },
    { x: 508, y: 262 },
  ],
  radius: 62,
  aborted: {
    call: { x: 46, y: 352 },
    lines: [{ x: 64, y: 357 }],
    anchor: 'start',
  },
  diff: { x: 236, y: 330, width: 156 },
  guard: { at: { x: 508, y: 358 }, anchor: 'middle' },
  rail: 'M 640 230 H 920',
  railLabel: { x: 916, y: 206 },
  commit: { x: 700, y: 230 },
  toCheck: { from: { x: 700, y: 250 }, to: { x: 676, y: 330 }, via: { x: 704, y: 296 } },
  postNote: { x: 716, y: 290 },
  check: { x: 668, y: 352 },
  toDrift: { from: { x: 668, y: 372 }, to: { x: 690, y: 404 } },
  drift: { x: 640, y: 410 },
  route: {
    from: { x: -40, y: 160 },
    legs: [
      { to: { x: 120, y: 168 }, via: { x: 40, y: 150 } },
      { to: { x: 314, y: 168 }, via: { x: 217, y: 140 } },
      { to: { x: 508, y: 168 }, via: { x: 411, y: 140 } },
      { to: { x: 700, y: 172 }, via: { x: 610, y: 120 } },
      { to: { x: 820, y: 124 }, via: { x: 780, y: 130 } },
    ],
    exit: { x: 850, y: -40 },
    exitVia: { x: 850, y: 40 },
  },
  pools: [
    { at: { x: 314, y: 250 }, r: 290, colour: 'cyan' },
    { at: { x: 720, y: 360 }, r: 200, colour: 'blue' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 760,
  chip: { x: 12, y: 12 },
  install: { x: 24, y: 84 },
  pre: { x: 6, y: 104, width: 348, height: 404 },
  gates: [
    { x: 92, y: 214 },
    { x: 92, y: 326 },
    { x: 92, y: 438 },
  ],
  radius: 50,
  aborted: {
    call: { x: 168, y: 202 },
    lines: [
      { x: 186, y: 207 },
      { x: 186, y: 228 },
    ],
    anchor: 'start',
  },
  diff: { x: 154, y: 300, width: 140 },
  guard: { at: { x: 154, y: 443 }, anchor: 'start' },
  rail: 'M 20 556 H 340',
  railLabel: { x: 340, y: 536 },
  commit: { x: 92, y: 556 },
  toCheck: { from: { x: 92, y: 574 }, to: { x: 92, y: 630 } },
  postNote: { x: 112, y: 598 },
  check: { x: 92, y: 652 },
  toDrift: { from: { x: 92, y: 672 }, to: { x: 92, y: 700 } },
  drift: { x: 40, y: 704 },
  route: {
    from: { x: 400, y: 150 },
    legs: [
      { to: { x: 300, y: 214 }, via: { x: 360, y: 170 }, tag: 'above' },
      { to: { x: 300, y: 356 }, via: { x: 340, y: 290 }, tag: 'above' },
      { to: { x: 300, y: 438 }, via: { x: 340, y: 382 }, tag: 'above' },
      { to: { x: 170, y: 524 }, via: { x: 300, y: 520 }, tag: 'above' },
      { to: { x: 300, y: 640 }, via: { x: 260, y: 590 } },
    ],
    exit: { x: 400, y: 700 },
    exitVia: { x: 360, y: 660 },
  },
  pools: [
    { at: { x: 180, y: 320 }, r: 240, colour: 'cyan' },
    { at: { x: 120, y: 660 }, r: 180, colour: 'blue' },
  ],
};

const ABORT_LINES = ['aborted: a hook', 'of the clone is stale'];

const WIDE_ABORT_LINES = ['aborted: a hook of the clone is stale'];

const POST_NOTE = ['post-commit hook,', 'in the background'];

interface CheckProcessProps {
  x: number;
  y: number;
}

const CheckProcess = ({ x, y }: CheckProcessProps) => {
  const coreId = useId();

  return (
    <g>
      <defs>
        <radialGradient id={coreId} cx='0.35' cy='0.3' r='0.85'>
          <stop offset='0' stopColor='var(--color-white)' stopOpacity='0.6' />
          <stop offset='0.4' stopColor='var(--color-blue)' />
          <stop offset='1' stopColor='var(--color-blue)' />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r='20' className='fill-blue/10' />
      <circle
        cx={x}
        cy={y}
        r='15'
        fill='none'
        strokeWidth='2.5'
        strokeDasharray='8 6'
        strokeLinecap='round'
        data-alive=''
        className='origin-center animate-turn stroke-blue/70 [transform-box:fill-box]'
        style={{ animationDuration: '5s' }}
      />
      <circle cx={x} cy={y} r='7' fill={`url(#${coreId})`} />
      <text x={x + 28} y={y + 5} className='fill-ink font-code text-[14px] font-semibold'>
        rusu drift check
      </text>
    </g>
  );
};

const drawingOf = (layout: Layout) => {
  const { gates, radius } = layout;
  const commitStop = layout.route.legs[3]?.to;
  const abortLines = layout.aborted.lines.length > 1 ? ABORT_LINES : WIDE_ABORT_LINES;
  const driftWidth = fileWidth(DRIFT);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={0.7} />
      ))}
      <CommandChip x={layout.chip.x} y={layout.chip.y} command='git commit -- src/upload.ts' delay={200} steps={[1]} />
      <Part steps={[INSTALLED]}>
        <TypedLine x={layout.install.x} y={layout.install.y} text='$ rusu hooks install' delay={200} />
      </Part>
      <Place {...layout.pre} name='pre-commit hook' delay={100} steps={[1]} />
      {GATES.map((gate, order) => {
        const at = gates[order];
        if (!at) return null;
        return (
          <Part key={gate.lines.join(' ')} steps={[1]}>
            <Gate x={at.x} y={at.y} r={radius} lines={gate.lines} delay={300 + order * 140} />
            <Part steps={[gate.step]}>
              <PopIn delay={500}>
                <HoldsCheck x={at.x + radius * 0.72} y={at.y - radius * 0.72} />
              </PopIn>
            </Part>
          </Part>
        );
      })}
      <Part steps={[ABORTED]} until={INSTALLED}>
        <Call x={layout.aborted.call.x} y={layout.aborted.call.y} delay={100} />
        {abortLines.map((line, order) => {
          const at = layout.aborted.lines[order];
          if (!at) return null;
          return (
            <FigureText key={line} x={at.x} y={at.y} kind='note' anchor={layout.aborted.anchor} delay={200}>
              {line}
            </FigureText>
          );
        })}
      </Part>
      <Part steps={[4]}>
        <OnArrival
          actor='agent'
          stop={1}
          still={<DiffLines x={layout.diff.x} y={layout.diff.y} width={layout.diff.width} lines={FORMAT} />}
        >
          <DiffLines x={layout.diff.x} y={layout.diff.y} width={layout.diff.width} lines={FORMAT} delay={200} />
        </OnArrival>
      </Part>
      <Part steps={[5]}>
        <FigureText
          x={layout.guard.at.x}
          y={layout.guard.at.y}
          kind='mono'
          anchor={layout.guard.anchor}
          className='font-medium'
          delay={200}
        >
          index: entry = exit
        </FigureText>
      </Part>
      <Rail d={layout.rail} comets={1} periodMs={5000} delay={600} />
      <FigureText x={layout.railLabel.x} y={layout.railLabel.y} kind='mono' anchor='end' className='fill-ink/60'>
        main
      </FigureText>
      <Commit x={layout.commit.x} y={layout.commit.y} delay={200} steps={[6]} />
      <Part steps={[7]}>
        <Flow {...layout.toCheck} owner='engine' width={2.5} delay={100} />
        {POST_NOTE.map((line, order) => (
          <FigureText key={line} x={layout.postNote.x} y={layout.postNote.y + order * 20} kind='note' delay={200}>
            {line}
          </FigureText>
        ))}
        <CheckProcess x={layout.check.x} y={layout.check.y} />
        <Flow {...layout.toDrift} owner='engine' width={2.5} phase={600} delay={700} />
        <FileCard x={layout.drift.x} y={layout.drift.y} name={DRIFT} owner='project' delay={900} />
        <Call x={layout.drift.x + driftWidth + 18} y={layout.drift.y + 22} delay={1200} />
      </Part>
      {gates.map((at, order) => (
        <OnArrival key={`${at.x}-${at.y}`} actor='agent' stop={order}>
          <Ping x={at.x} y={at.y} r={radius - 6} delay={100} />
        </OnArrival>
      ))}
      {commitStop && (
        <OnArrival actor='agent' stop={3}>
          <Landing from={commitStop} to={layout.commit} />
        </OnArrival>
      )}
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const Hooks = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

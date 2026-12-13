import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { DIFF_ROW, type DiffLine, DiffLines, diffHeight } from '@/figure/diff-lines';
import { PopCheck } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow } from '@/figure/flow';
import { Commit, Landing, Rail } from '@/figure/history';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { SHEET_HEAD } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';

import { COMPATIBLE, ConflictRows, conflictHeight } from './conflict';

const LABEL =
  'Two branches change one concern. On branch retry, agent a7f2 adds a retry to the upload and rewrites the Approach of upload.md. On branch size-limit, agent 3c9e adds a size limit and rewrites the same Approach. Both are merged into main. The two changes edit different functions of src/upload.ts, so git merges the code without a conflict. Both rewrote the same lines of upload.md, so git reports the conflict there, and it makes someone check that the retry and the size limit work together.';

const SUMMARY = 'two changes to one concern meet in its plan, where git shows the conflict';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'added a retry to the upload, and rewrote the Approach of upload.md' },
  { agent: '3c9e', text: 'added a size limit to the upload, and rewrote the same Approach' },
  { text: 'git merges src/upload.ts without a conflict: two functions, one file' },
  { text: 'upload.md conflicts: both sides rewrote its Approach' },
  { text: 'the conflict is a signal: do the retry and the size limit work together?' },
];

const FIRST_STOPS = [0, 0, 0, 0, 0];

const SECOND_STOPS = [-1, 0, 0, 0, 0];

const NAMES = [
  ['a7f2', 'e41b', '9b05'],
  ['3c9e', 'c2d7', '51fa'],
];

const CODE: Array<DiffLine & { from?: string }> = [
  { kind: 'keep', text: 'function send(file) {' },
  { kind: 'add', text: '  retry(3)', from: 'retry' },
  { kind: 'keep', text: 'function accept(file) {' },
  { kind: 'add', text: '  limit(50 MB)', from: 'size-limit' },
];

type Lane = { d: string; label: string; labelAt: Point; anchor: 'start' | 'end'; commit: Point };

type Box = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  main: string;
  mainLabel: { at: Point; anchor: 'start' | 'end' };
  lanes: [Lane, Lane];
  merge: Point;
  code: Box;
  plan: Box;
  toCode: { from: Point; to: Point; via?: Point };
  toPlan: { from: Point; to: Point; via?: Point };
  question: { lines: Point[]; anchor: 'start' | 'middle' };
  routes: [Route, Route];
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  main: 'M 30 240 H 440',
  mainLabel: { at: { x: 30, y: 216 }, anchor: 'start' },
  lanes: [
    {
      d: 'M 60 240 C 110 240, 100 100, 150 100 H 290 C 340 100, 330 240, 380 240',
      label: 'retry',
      labelAt: { x: 252, y: 80 },
      anchor: 'start',
      commit: { x: 200, y: 100 },
    },
    {
      d: 'M 60 240 C 110 240, 100 380, 150 380 H 290 C 340 380, 330 240, 380 240',
      label: 'size-limit',
      labelAt: { x: 252, y: 412 },
      anchor: 'start',
      commit: { x: 200, y: 380 },
    },
  ],
  merge: { x: 380, y: 240 },
  code: { x: 470, y: 22, width: 440 },
  plan: { x: 470, y: 238, width: 440 },
  toCode: { from: { x: 396, y: 230 }, to: { x: 462, y: 112 }, via: { x: 420, y: 130 } },
  toPlan: { from: { x: 396, y: 250 }, to: { x: 462, y: 330 }, via: { x: 420, y: 330 } },
  question: {
    lines: [
      { x: 200, y: 300 },
      { x: 200, y: 322 },
    ],
    anchor: 'middle',
  },
  routes: [
    {
      from: { x: -40, y: 60 },
      legs: [{ to: { x: 200, y: 46 }, via: { x: 90, y: 30 } }],
      exit: { x: 470, y: -40 },
      exitVia: { x: 360, y: 20 },
    },
    {
      from: { x: -40, y: 430 },
      legs: [{ to: { x: 200, y: 434 }, via: { x: 90, y: 456 } }],
      exit: { x: 470, y: 510 },
      exitVia: { x: 360, y: 460 },
    },
  ],
  pools: [
    { at: { x: 690, y: 330 }, r: 240, colour: 'cyan' },
    { at: { x: 220, y: 240 }, r: 240, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 750,
  main: 'M 20 140 H 340',
  mainLabel: { at: { x: 340, y: 176 }, anchor: 'end' },
  lanes: [
    {
      d: 'M 30 140 C 60 140, 50 64, 90 64 H 210 C 260 64, 250 140, 300 140',
      label: 'retry',
      labelAt: { x: 190, y: 48 },
      anchor: 'start',
      commit: { x: 140, y: 64 },
    },
    {
      d: 'M 30 140 C 60 140, 50 216, 90 216 H 210 C 260 216, 250 140, 300 140',
      label: 'size-limit',
      labelAt: { x: 190, y: 246 },
      anchor: 'start',
      commit: { x: 140, y: 216 },
    },
  ],
  merge: { x: 300, y: 140 },
  code: { x: 12, y: 280, width: 336 },
  plan: { x: 12, y: 478, width: 336 },
  toCode: { from: { x: 300, y: 158 }, to: { x: 300, y: 272 }, via: { x: 304, y: 220 } },
  toPlan: { from: { x: 316, y: 150 }, to: { x: 340, y: 482 }, via: { x: 368, y: 320 } },
  question: {
    lines: [
      { x: 180, y: 712 },
      { x: 180, y: 734 },
    ],
    anchor: 'middle',
  },
  routes: [
    {
      from: { x: -40, y: 20 },
      legs: [{ to: { x: 72, y: 32 }, via: { x: 20, y: 10 } }],
      exit: { x: 220, y: -40 },
      exitVia: { x: 140, y: 0 },
    },
    {
      from: { x: -40, y: 262 },
      legs: [{ to: { x: 72, y: 250 }, via: { x: 20, y: 270 } }],
      exit: { x: -40, y: 180 },
      exitVia: { x: 0, y: 220 },
    },
  ],
  pools: [
    { at: { x: 180, y: 520 }, r: 240, colour: 'cyan' },
    { at: { x: 180, y: 140 }, r: 200, colour: 'mint' },
  ],
};

const QUESTION = ['do the retry and the size limit', 'work together?'];

const CODE_HEIGHT = SHEET_HEAD + 10 + diffHeight(CODE.length) + 14;

const drawingOf = (layout: Layout) => {
  const { code, plan } = layout;
  const diffBox = { x: code.x + 16, y: code.y + SHEET_HEAD + 10, width: code.width - 32 };

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={0.7} />
      ))}
      <Rail d={layout.main} comets={1} periodMs={6000} delay={100} />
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
      {layout.lanes.map((lane, order) => (
        <Part key={lane.label} steps={[order + 1]}>
          <Rail d={lane.d} comets={1} periodMs={5200} delay={100} />
          <FigureText
            x={lane.labelAt.x}
            y={lane.labelAt.y}
            kind='mono'
            anchor={lane.anchor}
            className='fill-ink/60'
            delay={200}
          >
            {lane.label}
          </FigureText>
          <Commit x={lane.commit.x} y={lane.commit.y} delay={400} />
        </Part>
      ))}
      <Part steps={[4]}>
        <Flow {...layout.toPlan} owner='project' width={2.5} delay={100} />
      </Part>
      <Part steps={[3]}>
        <Commit x={layout.merge.x} y={layout.merge.y} kind='merge' delay={100} />
        <Flow {...layout.toCode} owner='project' width={2.5} delay={300} />
        <Sheet
          x={code.x}
          y={code.y}
          width={code.width}
          height={CODE_HEIGHT}
          owner='project'
          name='src/upload.ts'
          delay={400}
        >
          <DiffLines x={diffBox.x} y={diffBox.y} width={diffBox.width} lines={CODE} delay={700} stagger={260} />
          {CODE.map((line, order) =>
            line.from ? (
              <text
                key={line.text}
                x={diffBox.x + diffBox.width - 12}
                y={diffBox.y + order * DIFF_ROW + 17.5}
                textAnchor='end'
                data-act=''
                className='fill-ink/50 font-code text-[13.5px] font-medium'
                style={{ animation: `figure-enter 520ms var(--ease-settle) ${900 + order * 260}ms both` }}
              >
                {line.from}
              </text>
            ) : null,
          )}
          <PopCheck x={code.x + code.width - 30} y={code.y + 25} delay={1900} />
        </Sheet>
      </Part>
      <Part steps={[4]}>
        <Sheet
          x={plan.x}
          y={plan.y}
          width={plan.width}
          height={conflictHeight()}
          owner='project'
          name='upload.md'
          delay={200}
        >
          <ConflictRows box={plan} sides={COMPATIBLE} delay={500} />
        </Sheet>
        <Call x={plan.x + plan.width - 30} y={plan.y + 25} delay={1300} />
      </Part>
      <Part steps={[5]}>
        {QUESTION.map((line, order) => {
          const at = layout.question.lines[order];
          if (!at) return null;
          return (
            <FigureText key={line} x={at.x} y={at.y} anchor={layout.question.anchor} delay={200 + order * 120}>
              {line}
            </FigureText>
          );
        })}
      </Part>
      {layout.lanes.map((lane, order) => {
        const stop = layout.routes[order]?.legs[0]?.to;
        if (!stop) return null;
        return (
          <OnArrival key={lane.label} actor={`agent-${order + 1}`} stop={0}>
            <Landing from={stop} to={lane.commit} />
          </OnArrival>
        );
      })}
      <Actor id='agent-1' route={layout.routes[0]} stepStops={FIRST_STOPS} names={NAMES[0]} />
      <Actor id='agent-2' route={layout.routes[1]} stepStops={SECOND_STOPS} names={NAMES[1]} />
    </>
  );
};

export const PlanConflict = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

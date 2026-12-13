import { Actor } from '@/figure/actor';
import { ByArrivals, OnArrival } from '@/figure/arrivals';
import { Ping, PopCheck, ReadSweep, Toast, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow, Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, HoldsCheck, ROW_HEIGHT } from '@/figure/folder-row';
import { Gate } from '@/figure/gate';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { type Route, orbitPath } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { noteHeight } from '@/figure/sheet-layout';
import { OnStep, StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'One change to _rusu, made by subagent 5d10 while agent a7f2 goes on with its own task. The brief says the user said "Use bun, never npm." The subagent first understands the problem: it reads conventions/tooling.md, where the rule lives, and PROJECT.md, which sends an agent there. Then it asks whether the next agent would make the same mistake. It would, so the change is worth making. The subagent rewrites the old rule in place, from "Install with npm install." to "Install with bun install.", so one rule remains. The change is one line, in the file an agent already reads.';

const SUMMARY = 'understand the problem, judge whether it is worth fixing, then make the small change';

const STEPS: FigureStep[] = [
  { agent: '5d10', text: 'read the brief: the user said “Use bun, never npm.”' },
  { agent: '5d10', text: 'read tooling.md, where the rule lives, and PROJECT.md, which leads there' },
  { agent: '5d10', text: 'asked whether the next agent would make the same mistake; it would' },
  { agent: '5d10', text: 'rewrote the old rule in place, so one rule remains' },
  { agent: '5d10', text: 'kept the change small: one line, in a file an agent already reads' },
];

const UNDERSTAND_FROM = 2;

const JUDGE_FROM = 3;

const CHANGE_FROM = 4;

const SMALL_AT = 5;

const AT_REST = STEPS.length + 1;

const HELPER_STOPS = [0, 2, 3, 4, 4];

const HELPER_NAMES = ['5d10', 'b871', '2f4c', 'e09a'];

const ROWS: Array<{ name: string; owner: Owner }> = [
  { name: 'PROJECT.md', owner: 'project' },
  { name: 'conventions/tooling.md', owner: 'project' },
  { name: 'plans/api.md', owner: 'project' },
  { name: 'docs/', owner: 'engine' },
];

const POINTING_ROW = 0;

const RULE_ROW = 1;

const ROW_GAP = 50;

const BEFORE = 'Install with npm install.';

const AFTER = 'Install with bun install.';

const RULE_SIZE = 14.5;

const SHEET_HEIGHT = 124;

const range = (first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, index) => first + index);

const ALL = range(1, STEPS.length);

type Box = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  brief: Box;
  task: Point;
  taskLabel: Point;
  worker: Point;
  folder: Box & { height: number };
  rows: Box;
  pointer: { from: Point; to: Point; via: Point };
  gate: Point & { r: number };
  question: Point;
  sheet: Box;
  toast?: Point;
  helper: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE_WORKER = { x: 90, y: 392 };

const WIDE: Layout = {
  width: 940,
  height: 480,
  brief: { x: 30, y: 40, width: 270 },
  task: { x: 150, y: 392 },
  taskLabel: { x: 150, y: 397 },
  worker: WIDE_WORKER,
  folder: { x: 330, y: 40, width: 300, height: 268 },
  rows: { x: 350, y: 88, width: 260 },
  pointer: { from: { x: 610, y: 108 }, to: { x: 610, y: 158 }, via: { x: 664, y: 133 } },
  gate: { x: 480, y: 394, r: 54 },
  question: { x: 550, y: 388 },
  sheet: { x: 676, y: 40, width: 250 },
  toast: { x: 690, y: 200 },
  helper: {
    from: { x: 150, y: 318 },
    legs: [
      { to: { x: 165, y: 152 }, via: { x: 120, y: 260 } },
      { to: { x: 312, y: 158 }, via: { x: 240, y: 170 }, tag: 'left' },
      { to: { x: 312, y: 108 }, via: { x: 300, y: 133 }, tag: 'left' },
      { to: { x: 400, y: 394 }, via: { x: 260, y: 300 }, tag: 'left' },
      { to: { x: 656, y: 186 }, via: { x: 720, y: 380 }, tag: 'below' },
    ],
    exit: { x: 990, y: 236 },
    exitVia: { x: 820, y: 250 },
  },
  pools: [
    { at: { x: 480, y: 190 }, r: 260, colour: 'cyan' },
    { at: { x: 800, y: 120 }, r: 220, colour: 'mint' },
  ],
};

const TALL_WORKER = { x: 264, y: 70 };

const TALL: Layout = {
  width: 360,
  height: 720,
  brief: { x: 20, y: 30, width: 230 },
  task: { x: 300, y: 70 },
  taskLabel: { x: 300, y: 128 },
  worker: TALL_WORKER,
  folder: { x: 20, y: 160, width: 320, height: 262 },
  rows: { x: 40, y: 208, width: 256 },
  pointer: { from: { x: 40, y: 228 }, to: { x: 40, y: 278 }, via: { x: 6, y: 253 } },
  gate: { x: 104, y: 498, r: 52 },
  question: { x: 172, y: 492 },
  sheet: { x: 20, y: 580, width: 320 },
  helper: {
    from: { x: 300, y: 26 },
    legs: [
      { to: { x: 150, y: 140 }, via: { x: 230, y: 130 } },
      { to: { x: 318, y: 278 }, via: { x: 350, y: 200 }, tag: 'above' },
      { to: { x: 318, y: 228 }, via: { x: 330, y: 253 }, tag: 'above' },
      { to: { x: 36, y: 452 }, via: { x: 200, y: 440 }, tag: 'below' },
      { to: { x: 318, y: 566 }, via: { x: 240, y: 530 }, tag: 'above' },
    ],
    exit: { x: 420, y: 566 },
    exitVia: { x: 380, y: 580 },
  },
  pools: [
    { at: { x: 180, y: 300 }, r: 240, colour: 'cyan' },
    { at: { x: 180, y: 660 }, r: 200, colour: 'mint' },
  ],
};

const rowY = (layout: Layout, order: number): number => layout.rows.y + order * ROW_GAP;

const drawingOf = (layout: Layout) => {
  const { brief, folder, rows, gate, sheet } = layout;
  const ruleY = rowY(layout, RULE_ROW);
  const ruleCheck = { x: rows.x + rows.width - 20, y: ruleY + ROW_HEIGHT / 2 };
  const gateMark = { x: gate.x + gate.r * 0.72, y: gate.y - gate.r * 0.72 };
  const ruleAt = { x: sheet.x + 30, y: sheet.y + 86 };
  const finalRule = (
    <text x={ruleAt.x} y={ruleAt.y} className='fill-ink font-text font-medium' style={{ fontSize: RULE_SIZE }}>
      {AFTER}
    </text>
  );
  const rewrite = <Rewrite x={ruleAt.x} y={ruleAt.y} before={BEFORE} after={AFTER} size={RULE_SIZE} look='text' />;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Track d={orbitPath(layout.worker, layout.task)} owner='agent' comets={2} periodMs={8000} delay={300} />
      <FigureText x={layout.taskLabel.x} y={layout.taskLabel.y} kind='note' anchor='middle' delay={300}>
        its own task
      </FigureText>
      <Sheet
        x={brief.x}
        y={brief.y}
        width={brief.width}
        height={noteHeight(2)}
        owner='agent'
        caps='the brief'
        lines={[
          { text: '“Use bun, never npm.”', kind: 'quote' },
          { text: 'what a7f2 saw', kind: 'note' },
        ]}
        delay={100}
        steps={ALL}
      />
      <FolderCard {...folder} name='_rusu/' delay={200} steps={ALL}>
        {ROWS.map((row, order) => (
          <FolderRow
            key={row.name}
            x={rows.x}
            y={rowY(layout, order)}
            width={rows.width}
            name={row.name}
            owner={row.owner}
            delay={300 + order * 90}
          />
        ))}
      </FolderCard>
      <Flow {...layout.pointer} owner='project' delay={200} steps={range(UNDERSTAND_FROM, STEPS.length)} />
      <StepGate from={SMALL_AT}>
        <HoldsCheck x={ruleCheck.x} y={ruleCheck.y} />
      </StepGate>
      <Part steps={range(JUDGE_FROM, STEPS.length)}>
        <Gate x={gate.x} y={gate.y} r={gate.r} lines={['worth', 'fixing?']} delay={100} />
        <FigureText x={layout.question.x} y={layout.question.y} kind='note' delay={300}>
          would the next agent
        </FigureText>
        <FigureText x={layout.question.x} y={layout.question.y + 22} kind='note' delay={400}>
          make the same mistake?
        </FigureText>
        <OnArrival actor='helper' stop={3} still={<HoldsCheck x={gateMark.x} y={gateMark.y} />}>
          <Ping x={gate.x} y={gate.y} r={gate.r - 6} />
          <PopCheck x={gateMark.x} y={gateMark.y} delay={500} />
        </OnArrival>
      </Part>
      <Sheet
        x={sheet.x}
        y={sheet.y}
        width={sheet.width}
        height={SHEET_HEIGHT}
        owner='project'
        name='conventions/tooling.md'
        hasGlow
        delay={100}
        steps={range(CHANGE_FROM, STEPS.length)}
      >
        <StepGate at={[CHANGE_FROM, SMALL_AT]}>
          <ByArrivals
            actor='helper'
            stop={4}
            items={[
              <text
                key='before'
                x={ruleAt.x}
                y={ruleAt.y}
                className='fill-ink/70 font-text font-medium'
                style={{ fontSize: RULE_SIZE }}
              >
                {BEFORE}
              </text>,
              <OnArrival key='after' actor='helper' stop={4}>
                {rewrite}
              </OnArrival>,
            ]}
          />
        </StepGate>
        <StepGate from={AT_REST}>
          <OnArrival actor='helper' stop={4} still={finalRule}>
            {rewrite}
          </OnArrival>
        </StepGate>
        <FigureText x={ruleAt.x} y={sheet.y + SHEET_HEIGHT - 16} kind='note'>
          one rule, rewritten in place
        </FigureText>
      </Sheet>
      <OnArrival actor='helper' stop={0}>
        <ReadSweep x={brief.x} y={brief.y} width={brief.width} height={noteHeight(2)} corner={20} />
      </OnArrival>
      <OnArrival actor='helper' stop={1}>
        <ReadSweep x={rows.x} y={ruleY} width={rows.width} height={ROW_HEIGHT} corner={12} />
      </OnArrival>
      <OnArrival actor='helper' stop={2}>
        <ReadSweep x={rows.x} y={rowY(layout, POINTING_ROW)} width={rows.width} height={ROW_HEIGHT} corner={12} />
      </OnArrival>
      <OnStep at={[SMALL_AT]}>
        <WriteMark x={rows.x} y={ruleY} width={rows.width} height={ROW_HEIGHT} check={ruleCheck} />
        {layout.toast && (
          <Toast x={layout.toast.x} y={layout.toast.y}>
            1 line changed
          </Toast>
        )}
      </OnStep>
      <Actor
        id='worker'
        route={{ from: layout.worker, legs: [{ to: layout.worker, orbit: layout.task }] }}
        rest='stay'
        names={['a7f2']}
        delay={300}
      />
      <Actor id='helper' route={layout.helper} stepStops={HELPER_STOPS} names={HELPER_NAMES} size='subagent' />
    </>
  );
};

export const ChangingIt = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

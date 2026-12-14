import { Actor } from '@/figure/actor';
import { ByArrivals, OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { ReadSweep, Toast, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow, Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, HoldsCheck, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route, orbitPath } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { noteHeight } from '@/figure/sheet-layout';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';

const LABEL =
  'Self-maintenance at work. The user tells agent a7f2 "Use bun, never npm.", which holds beyond the session. a7f2 spawns subagent 3c9e, hands it a brief of what it saw, and goes on with its own task. The subagent follows SELF_MAINTENANCE.md, a manual of the engine. It reads PROJECT.md, which leads an agent to conventions/tooling.md, where the rule lives. It rewrites that rule in place, from "Install with npm install." to "Install with bun install.", so one rule remains. One line of _rusu changed.';

const SUMMARY = 'the user says “Use bun, never npm.”, and a subagent rewrites the rule in _rusu/';

const STEPS: FigureStep[] = [
  { text: 'the user said “Use bun, never npm.”, which holds beyond this session' },
  { agent: 'a7f2', text: 'told a subagent what it saw, and went on with its own task' },
  { agent: '3c9e', text: 'followed SELF_MAINTENANCE.md, the manual of the engine' },
  { agent: '3c9e', text: 'read PROJECT.md, which leads to tooling.md, where the rule lives' },
  { agent: '3c9e', text: 'rewrote npm install to bun install in place, so one rule remains' },
];

const HAND_OFF_AT = 2;

const MANUAL_AT = 3;

const READ_AT = 4;

const REWRITE_AT = 5;

const AT_REST = STEPS.length + 1;

const BRIEF_STOP = 0;

const MANUAL_STOP = 1;

const POINTER_STOP = 2;

const RULE_STOP = 3;

const WORKER_STOPS = [0, 0, 0, 0, 0];

const HELPER_STOPS = [ABSENT, BRIEF_STOP, MANUAL_STOP, POINTER_STOP, RULE_STOP];

const HELPER_NAMES = ['3c9e', 'e41b', '9b05', '5d10'];

const QUOTE = '“Use bun, never npm.”';

const MANUAL = 'SELF_MAINTENANCE.md';

const RULE_FILE = 'conventions/tooling.md';

const BEFORE = 'Install with npm install.';

const AFTER = 'Install with bun install.';

const RULE_SIZE = 14.5;

const RULE_SHEET_HEIGHT = 124;

const QUOTE_HEIGHT = noteHeight(1);

const BRIEF_HEIGHT = noteHeight(2);

const range = (first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, index) => first + index);

const ALL = range(1, STEPS.length);

type Box = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  user: Point;
  quote: Box;
  said: { from: Point; via: Point };
  task: Point;
  call: Point;
  brief: Box;
  manual: Point;
  manualNote?: string;
  folder: Box & { height: number };
  pointing: Box;
  ruleSheet: Box;
  pointer: { from: Point; to: Point; via: Point };
  toast?: Point;
  worker: Route;
  helper: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE_TASK = { x: 160, y: 330 };

const WIDE_CALL = { x: 242, y: 330 };

const WIDE: Layout = {
  width: 940,
  height: 480,
  user: { x: 34, y: 89 },
  quote: { x: 70, y: 56, width: 256 },
  said: { from: { x: 198, y: 56 + QUOTE_HEIGHT }, via: { x: 250, y: 220 } },
  task: WIDE_TASK,
  call: WIDE_CALL,
  brief: { x: 330, y: 300, width: 230 },
  manual: { x: 350, y: 150 },
  manualNote: 'the manual it follows',
  folder: { x: 610, y: 60, width: 300, height: 330 },
  pointing: { x: 630, y: 108, width: 260 },
  ruleSheet: { x: 630, y: 184, width: 260 },
  pointer: { from: { x: 890, y: 128 }, to: { x: 890, y: 206 }, via: { x: 928, y: 167 } },
  toast: { x: 642, y: 350 },
  worker: {
    from: { x: 160, y: 540 },
    legs: [{ to: WIDE_CALL, via: { x: 110, y: 440 }, orbit: WIDE_TASK }],
  },
  helper: {
    from: WIDE_CALL,
    legs: [
      { to: { x: 360, y: 290 }, via: { x: 300, y: 300 }, tag: 'above' },
      { to: { x: 338, y: 172 }, via: { x: 310, y: 230 }, tag: 'above' },
      { to: { x: 596, y: 128 }, via: { x: 480, y: 110 }, tag: 'left' },
      { to: { x: 596, y: 266 }, via: { x: 570, y: 200 }, tag: 'left' },
    ],
    exit: { x: 760, y: 540 },
    exitVia: { x: 620, y: 470 },
  },
  pools: [
    { at: WIDE_TASK, r: 230, colour: 'cyan' },
    { at: { x: 760, y: 220 }, r: 260, colour: 'mint' },
  ],
};

const TALL_TASK = { x: 130, y: 190 };

const TALL_CALL = { x: 212, y: 190 };

const TALL: Layout = {
  width: 360,
  height: 756,
  user: { x: 26, y: 43 },
  quote: { x: 58, y: 10, width: 270 },
  said: { from: { x: 250, y: 10 + QUOTE_HEIGHT }, via: { x: 252, y: 130 } },
  task: TALL_TASK,
  call: TALL_CALL,
  brief: { x: 110, y: 300, width: 230 },
  manual: { x: 60, y: 420 },
  folder: { x: 20, y: 490, width: 320, height: 250 },
  pointing: { x: 40, y: 538, width: 256 },
  ruleSheet: { x: 40, y: 604, width: 256 },
  pointer: { from: { x: 40, y: 558 }, to: { x: 40, y: 626 }, via: { x: 8, y: 592 } },
  worker: {
    from: { x: 130, y: -40 },
    legs: [{ to: TALL_CALL, via: { x: 200, y: 90 }, orbit: TALL_TASK }],
  },
  helper: {
    from: TALL_CALL,
    legs: [
      { to: { x: 98, y: 344 }, via: { x: 150, y: 290 }, tag: 'left' },
      { to: { x: 290, y: 442 }, via: { x: 220, y: 420 }, tag: 'above' },
      { to: { x: 314, y: 558 }, via: { x: 330, y: 500 }, tag: 'above' },
      { to: { x: 314, y: 686 }, via: { x: 330, y: 620 }, tag: 'above' },
    ],
    exit: { x: 420, y: 760 },
    exitVia: { x: 380, y: 740 },
  },
  pools: [
    { at: { x: 140, y: 200 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 620 }, r: 220, colour: 'mint' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { quote, brief, folder, pointing, ruleSheet } = layout;
  const ruleAt = { x: ruleSheet.x + 30, y: ruleSheet.y + 86 };
  const ruleBand = { x: ruleSheet.x + 14, y: ruleAt.y - 26, width: ruleSheet.width - 28, height: 38 };
  const ruleCheck = { x: ruleBand.x + ruleBand.width - 16, y: ruleBand.y + ruleBand.height / 2 };
  const staleRule = (
    <text x={ruleAt.x} y={ruleAt.y} className='fill-ink/70 font-text font-medium' style={{ fontSize: RULE_SIZE }}>
      {BEFORE}
    </text>
  );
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
      <User x={layout.user.x} y={layout.user.y} label='user' delay={100} steps={[1]} />
      <Sheet
        x={quote.x}
        y={quote.y}
        width={quote.width}
        caps='the user says'
        lines={[{ text: QUOTE, kind: 'quote' }]}
        owner='user'
        delay={200}
        steps={[1]}
      />
      <Flow
        from={layout.said.from}
        to={{ x: layout.call.x, y: layout.call.y - 12 }}
        via={layout.said.via}
        owner='user'
        delay={700}
        steps={[1]}
      />
      <Part steps={ALL}>
        <Track d={orbitPath(layout.call, layout.task)} owner='agent' comets={2} periodMs={8000} delay={300} />
        <FigureText x={layout.task.x} y={layout.task.y - 2} anchor='middle' delay={400}>
          its own task
        </FigureText>
        <FigureText x={layout.task.x} y={layout.task.y + 20} kind='note' anchor='middle' delay={400}>
          keeps working
        </FigureText>
      </Part>
      <Call x={layout.call.x} y={layout.call.y} delay={900} steps={[1, HAND_OFF_AT]} />
      <Sheet
        x={brief.x}
        y={brief.y}
        width={brief.width}
        height={BRIEF_HEIGHT}
        caps='the brief'
        lines={[
          { text: QUOTE, kind: 'quote' },
          { text: 'only what no file holds', kind: 'note' },
        ]}
        owner='agent'
        delay={200}
        steps={[HAND_OFF_AT]}
      />
      <OnArrival actor='helper' stop={BRIEF_STOP}>
        <ReadSweep x={brief.x} y={brief.y} width={brief.width} height={BRIEF_HEIGHT} corner={20} />
      </OnArrival>
      <FileCard
        x={layout.manual.x}
        y={layout.manual.y}
        name={MANUAL}
        owner='engine'
        note={layout.manualNote}
        delay={200}
        steps={[MANUAL_AT]}
      />
      <OnArrival actor='helper' stop={MANUAL_STOP}>
        <ReadSweep x={layout.manual.x} y={layout.manual.y} width={fileWidth(MANUAL)} height={44} />
      </OnArrival>
      <FolderCard {...folder} name='_rusu/' delay={200} steps={ALL}>
        <FolderRow x={pointing.x} y={pointing.y} width={pointing.width} name='PROJECT.md' owner='project' delay={300} />
      </FolderCard>
      <Flow {...layout.pointer} owner='project' delay={200} steps={range(READ_AT, STEPS.length)} />
      <Sheet
        x={ruleSheet.x}
        y={ruleSheet.y}
        width={ruleSheet.width}
        height={RULE_SHEET_HEIGHT}
        owner='project'
        name={RULE_FILE}
        hasGlow
        delay={400}
        steps={ALL}
      >
        <StepGate until={REWRITE_AT}>{staleRule}</StepGate>
        <StepGate at={[REWRITE_AT]}>
          <ByArrivals
            actor='helper'
            stop={RULE_STOP}
            items={[
              <g key='before'>{staleRule}</g>,
              <OnArrival key='after' actor='helper' stop={RULE_STOP}>
                {rewrite}
              </OnArrival>,
            ]}
          />
        </StepGate>
        <StepGate from={AT_REST}>
          <OnArrival actor='helper' stop={RULE_STOP} still={finalRule}>
            {rewrite}
          </OnArrival>
        </StepGate>
        <StepGate from={REWRITE_AT}>
          <FigureText x={ruleAt.x} y={ruleSheet.y + RULE_SHEET_HEIGHT - 16} kind='note'>
            one rule, rewritten in place
          </FigureText>
        </StepGate>
      </Sheet>
      <StepGate from={REWRITE_AT}>
        <HoldsCheck x={ruleCheck.x} y={ruleCheck.y} />
      </StepGate>
      <OnArrival actor='helper' stop={POINTER_STOP}>
        <ReadSweep x={pointing.x} y={pointing.y} width={pointing.width} height={ROW_HEIGHT} corner={12} />
      </OnArrival>
      <OnArrival actor='helper' stop={RULE_STOP}>
        <WriteMark {...ruleBand} check={ruleCheck} />
        {layout.toast && (
          <Toast x={layout.toast.x} y={layout.toast.y}>
            1 line changed
          </Toast>
        )}
      </OnArrival>
      <Actor id='worker' route={layout.worker} stepStops={WORKER_STOPS} rest='stay' names={['a7f2']} tag='below' />
      <Actor id='helper' route={layout.helper} stepStops={HELPER_STOPS} names={HELPER_NAMES} size='subagent' />
    </>
  );
};

export const SelfMaintenanceAtWork = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

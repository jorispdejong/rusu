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
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';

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

const FROM_HAND_OFF = range(HAND_OFF_AT, STEPS.length);

type Box = { x: number; y: number; width: number };

type Bend = { from: Point; to: Point; via: Point };

type Layout = {
  width: number;
  height: number;
  user: Point;
  quote: Box;
  said: { from: Point; via: Point };
  task: Point;
  call: Point;
  starts: Box & { height: number };
  handOff: Bend;
  brief: Box;
  manual: Point;
  leads: Bend;
  manualNote?: string;
  folder: Box & { height: number };
  pointing: Box;
  ruleSheet: Box;
  pointer: Bend;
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
  starts: { x: 306, y: 140, width: 268, height: 258 },
  handOff: { from: { x: 252, y: 330 }, to: { x: 350, y: 338 }, via: { x: 300, y: 346 } },
  brief: { x: 350, y: 294, width: 212 },
  manual: { x: 350, y: 166 },
  manualNote: 'the manual it follows',
  leads: { from: { x: 350 + fileWidth(MANUAL), y: 188 }, to: { x: 630, y: 136 }, via: { x: 606, y: 188 } },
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
      { to: { x: 372, y: 284 }, via: { x: 300, y: 294 }, tag: 'above' },
      { to: { x: 329, y: 188 }, via: { x: 324, y: 240 }, tag: 'above' },
      { to: { x: 592, y: 112 }, via: { x: 470, y: 110 }, tag: 'above' },
      { to: { x: 596, y: 266 }, via: { x: 570, y: 200 }, tag: 'above' },
    ],
    exit: { x: 760, y: 540 },
    exitVia: { x: 620, y: 470 },
  },
  pools: [
    { at: WIDE_TASK, r: 230, colour: 'cyan' },
    { at: { x: 760, y: 220 }, r: 260, colour: 'mint' },
  ],
};

const TALL_TASK = { x: 130, y: 176 };

const TALL_CALL = { x: 212, y: 176 };

const TALL: Layout = {
  width: 360,
  height: 760,
  user: { x: 26, y: 43 },
  quote: { x: 58, y: 10, width: 270 },
  said: { from: { x: 250, y: 10 + QUOTE_HEIGHT }, via: { x: 252, y: 130 } },
  task: TALL_TASK,
  call: TALL_CALL,
  starts: { x: 24, y: 304, width: 312, height: 176 },
  handOff: { from: { x: 212, y: 186 }, to: { x: 220, y: 324 }, via: { x: 240, y: 258 } },
  brief: { x: 62, y: 324, width: 230 },
  manual: { x: 62, y: 424 },
  leads: { from: { x: 200, y: 468 }, to: { x: 200, y: 546 }, via: { x: 212, y: 506 } },
  folder: { x: 20, y: 498, width: 320, height: 250 },
  pointing: { x: 40, y: 546, width: 256 },
  ruleSheet: { x: 40, y: 612, width: 256 },
  pointer: { from: { x: 40, y: 566 }, to: { x: 40, y: 634 }, via: { x: 8, y: 600 } },
  worker: {
    from: { x: 130, y: -40 },
    legs: [{ to: TALL_CALL, via: { x: 200, y: 90 }, orbit: TALL_TASK }],
  },
  helper: {
    from: TALL_CALL,
    legs: [
      { to: { x: 314, y: 368 }, via: { x: 300, y: 250 }, tag: 'above' },
      { to: { x: 300, y: 446 }, via: { x: 322, y: 408 }, tag: 'above' },
      { to: { x: 314, y: 566 }, via: { x: 330, y: 504 }, tag: 'above' },
      { to: { x: 314, y: 694 }, via: { x: 330, y: 628 }, tag: 'above' },
    ],
    exit: { x: 420, y: 760 },
    exitVia: { x: 380, y: 740 },
  },
  pools: [
    { at: { x: 140, y: 186 }, r: 200, colour: 'cyan' },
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
      <OwnerOutline {...layout.starts} owner='agent' label='subagent' delay={100} steps={FROM_HAND_OFF} />
      <Flow {...layout.handOff} owner='agent' delay={100} steps={FROM_HAND_OFF} />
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
        delay={500}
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
      <Flow {...layout.leads} owner='engine' delay={500} steps={range(MANUAL_AT, STEPS.length)} />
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

import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { ByArrivals, OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route, orbitPath } from '@/figure/agent/route';
import { Call } from '@/figure/drawings/call';
import { Flash, ReadSweep, Toast, WriteMark } from '@/figure/drawings/effects';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { type Bend, Flow, Track } from '@/figure/drawings/flow';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { noteHeight } from '@/figure/drawings/sheet-layout';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { ReasonNote } from '@/visual/pages/for-humans/maintaining-it/keeping-the-plans-true/what-is-true-now/reason-note';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

const LABEL =
  'Self-maintenance at work. The user tells agent a7f2 "Use bun, never npm.", which holds beyond the session, while a chat is gone when its session ends. The same happens when the work changes how work is done here, or when an instruction turns out to be false. a7f2 spawns subagent 3c9e, hands it a brief of what it saw, and goes on with its own task. The subagent follows SELF_MAINTENANCE.md, a manual of the engine. It reads PROJECT.md, which leads an agent to conventions/tooling.md, where the rule lives, and where a rule lives is its own call. It judges the change worth making, because the next agent would run npm. In doubt it makes the small change, and rewrites that rule in place, from "Install with npm install." to "Install with bun install.", so one rule remains. A fresh clone installs with bun too, so it also rewrites the same step in SET_UP_THIS_PROJECT.md, the runbook of the project. Two lines of _rusu changed. The plans in _rusu/ are kept by the agent that works a plan, not by self-maintenance.';

const SUMMARY = 'the user says “Use bun, never npm.”, and a subagent rewrites the rule in _rusu/';

const STEPS: FigureStep[] = [
  { text: 'the user said “Use bun, never npm.”, which holds beyond this session' },
  { agent: 'a7f2', text: 'told a subagent what it saw, and went on with its own task' },
  { agent: '3c9e', text: 'followed SELF_MAINTENANCE.md, the manual of the engine' },
  { agent: '3c9e', text: 'read PROJECT.md, which leads to tooling.md, where the rule lives' },
  { agent: '3c9e', text: 'judged the change worth making, because the next agent would run npm' },
  { agent: '3c9e', text: 'rewrote npm install to bun install in place, so one rule remains' },
  { agent: '3c9e', text: 'rewrote the runbook too, because a fresh clone installs with bun' },
];

const SAID_AT = 1;

const HAND_OFF_AT = 2;

const MANUAL_AT = 3;

const READ_AT = 4;

const JUDGED_AT = 5;

const REWRITE_AT = 6;

const RUNBOOK_AT = 7;

const REASONS = [
  { step: SAID_AT, text: 'a chat is gone when its session ends', at: 'said' },
  { step: READ_AT, text: 'where a rule lives is its own call', at: 'rule' },
  { step: JUDGED_AT, text: 'worth it: the next agent would run npm', at: 'rule' },
  { step: REWRITE_AT, text: 'in doubt, the small change', at: 'rule' },
  { step: RUNBOOK_AT, text: 'a fresh clone installs with bun too', at: 'rule' },
] as const;

const OTHER_MOMENTS = ['the way of working changes', 'an instruction is false'];

const PLANS_NOTE = 'kept as plans are worked';

const AT_REST = STEPS.length + 1;

const BRIEF_STOP = 0;

const MANUAL_STOP = 1;

const POINTER_STOP = 2;

const RULE_STOP = 3;

const RUNBOOK_STOP = 4;

const WORKER_STOPS = [0, 0, 0, 0, 0, 0, 0];

const HELPER_STOPS = [ABSENT, BRIEF_STOP, MANUAL_STOP, POINTER_STOP, POINTER_STOP, RULE_STOP, RUNBOOK_STOP];

const HELPER_NAMES = ['3c9e', 'e41b', '9b05', '5d10'];

const QUOTE = '“Use bun, never npm.”';

const MANUAL = 'SELF_MAINTENANCE.md';

const RULE_FILE = 'conventions/tooling.md';

const RUNBOOK = 'SET_UP_THIS_PROJECT.md';

const BEFORE = 'Install with npm install.';

const AFTER = 'Install with bun install.';

const RULE_SIZE = 14.5;

const RULE_SHEET_HEIGHT = 124;

const QUOTE_HEIGHT = noteHeight(1);

const MOMENTS_HEIGHT = noteHeight(OTHER_MOMENTS.length);

const BRIEF_HEIGHT = noteHeight(2);

const range = (first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, index) => first + index);

const ALL = range(1, STEPS.length);

const FROM_HAND_OFF = range(HAND_OFF_AT, STEPS.length);

type Box = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  user: Point;
  quote: Box;
  moments: Box;
  said: { from: Point; via: Point };
  reasons: { said: Point; rule: Point };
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
  runbook: Box;
  plans: Box;
  pointer: Bend;
  toast?: Point;
  worker: Route;
  helper: Route;
  pools: PoolSpot[];
};

const WIDE_TASK = { x: 160, y: 330 };

const WIDE_CALL = { x: 242, y: 330 };

const WIDE: Layout = {
  width: 940,
  height: 534,
  user: { x: 34, y: 89 },
  quote: { x: 70, y: 56, width: 256 },
  moments: { x: 40, y: 140, width: 220 },
  said: { from: { x: 290, y: 56 + QUOTE_HEIGHT }, via: { x: 290, y: 220 } },
  reasons: { said: { x: 450, y: 95 }, rule: { x: 760, y: 338 } },
  task: WIDE_TASK,
  call: WIDE_CALL,
  starts: { x: 306, y: 140, width: 268, height: 258 },
  handOff: { from: { x: 252, y: 330 }, to: { x: 350, y: 338 }, via: { x: 300, y: 346 } },
  brief: { x: 350, y: 294, width: 212 },
  manual: { x: 350, y: 166 },
  manualNote: 'the manual it follows',
  leads: { from: { x: 350 + fileWidth(MANUAL), y: 188 }, to: { x: 630, y: 136 }, via: { x: 606, y: 188 } },
  folder: { x: 610, y: 60, width: 300, height: 454 },
  pointing: { x: 630, y: 108, width: 260 },
  ruleSheet: { x: 630, y: 184, width: 260 },
  runbook: { x: 630, y: 362, width: 260 },
  plans: { x: 630, y: 416, width: 260 },
  pointer: { from: { x: 890, y: 128 }, to: { x: 890, y: 206 }, via: { x: 928, y: 167 } },
  toast: { x: 642, y: 492 },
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
      { to: { x: 596, y: 382 }, via: { x: 584, y: 324 }, tag: 'above' },
    ],
    exit: { x: 760, y: 594 },
    exitVia: { x: 620, y: 524 },
  },
  pools: [
    { at: WIDE_TASK, r: 230, colour: 'cyan' },
    { at: { x: 760, y: 220 }, r: 260, colour: 'mint' },
  ],
};

const TALL_TASK = { x: 130, y: 300 };

const TALL_CALL = { x: 212, y: 300 };

const TALL: Layout = {
  width: 360,
  height: 1038,
  user: { x: 26, y: 43 },
  quote: { x: 58, y: 10, width: 270 },
  moments: { x: 58, y: 90, width: 230 },
  said: { from: { x: 310, y: 10 + QUOTE_HEIGHT }, via: { x: 330, y: 200 } },
  reasons: { said: { x: 160, y: 202 }, rule: { x: 168, y: 888 } },
  task: TALL_TASK,
  call: TALL_CALL,
  starts: { x: 24, y: 428, width: 312, height: 176 },
  handOff: { from: { x: 212, y: 310 }, to: { x: 220, y: 448 }, via: { x: 240, y: 382 } },
  brief: { x: 62, y: 448, width: 230 },
  manual: { x: 62, y: 548 },
  leads: { from: { x: 200, y: 592 }, to: { x: 200, y: 670 }, via: { x: 212, y: 630 } },
  folder: { x: 20, y: 622, width: 320, height: 400 },
  pointing: { x: 40, y: 670, width: 256 },
  ruleSheet: { x: 40, y: 736, width: 256 },
  runbook: { x: 40, y: 908, width: 280 },
  plans: { x: 40, y: 962, width: 280 },
  pointer: { from: { x: 40, y: 690 }, to: { x: 40, y: 758 }, via: { x: 8, y: 724 } },
  worker: {
    from: { x: -40, y: 260 },
    legs: [{ to: TALL_CALL, via: { x: 60, y: 250 }, orbit: TALL_TASK }],
  },
  helper: {
    from: TALL_CALL,
    legs: [
      { to: { x: 314, y: 492 }, via: { x: 300, y: 374 }, tag: 'above' },
      { to: { x: 300, y: 570 }, via: { x: 322, y: 532 }, tag: 'above' },
      { to: { x: 314, y: 690 }, via: { x: 330, y: 628 }, tag: 'above' },
      { to: { x: 314, y: 818 }, via: { x: 330, y: 752 }, tag: 'above' },
      { to: { x: 338, y: 928 }, via: { x: 334, y: 872 }, tag: 'above' },
    ],
    exit: { x: 420, y: 1038 },
    exitVia: { x: 380, y: 1018 },
  },
  pools: [
    { at: { x: 140, y: 310 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 780 }, r: 220, colour: 'mint' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { quote, brief, folder, pointing, ruleSheet, runbook, plans } = layout;
  const runbookCheck = { x: runbook.x + runbook.width - 20, y: runbook.y + ROW_HEIGHT / 2 };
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
      <Pools pools={layout.pools} />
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
      <Sheet
        x={layout.moments.x}
        y={layout.moments.y}
        width={layout.moments.width}
        height={MOMENTS_HEIGHT}
        caps='or when'
        lines={OTHER_MOMENTS.map(text => ({ text, kind: 'note' }))}
        owner='agent'
        delay={450}
        steps={ALL}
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
        <FolderRow x={runbook.x} y={runbook.y} width={runbook.width} name={RUNBOOK} owner='project' delay={400} />
        <FolderRow
          x={plans.x}
          y={plans.y}
          width={plans.width}
          name='plans/'
          owner='project'
          note={PLANS_NOTE}
          delay={500}
        />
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
        <StepGate at={[RUNBOOK_AT]}>{finalRule}</StepGate>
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
      <OnStep at={[JUDGED_AT]}>
        <Flash {...ruleBand} corner={11} />
      </OnStep>
      <OnArrival actor='helper' stop={POINTER_STOP}>
        <ReadSweep x={pointing.x} y={pointing.y} width={pointing.width} height={ROW_HEIGHT} corner={12} />
      </OnArrival>
      <OnArrival actor='helper' stop={RULE_STOP}>
        <WriteMark {...ruleBand} check={ruleCheck} />
      </OnArrival>
      <StepGate from={RUNBOOK_AT}>
        <HoldsCheck x={runbookCheck.x} y={runbookCheck.y} />
      </StepGate>
      <OnArrival actor='helper' stop={RUNBOOK_STOP}>
        <WriteMark x={runbook.x} y={runbook.y} width={runbook.width} height={ROW_HEIGHT} check={runbookCheck} />
        {layout.toast && (
          <Toast x={layout.toast.x} y={layout.toast.y}>
            2 lines changed
          </Toast>
        )}
      </OnArrival>
      {REASONS.map(reason => (
        <ReasonNote key={reason.step} at={layout.reasons[reason.at]} step={reason.step} text={reason.text} />
      ))}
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

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { Flash, PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { HoldsCheck } from '@/figure/folder-row';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { type LineBox, lineBoxes, noteHeight, sheetHeight } from '@/figure/sheet-layout';
import { OnStep, StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'What good looks like. An agent enters through AGENTS.md, which sends it on to PROJECT.md, which leads it to conventions/testing.md the moment its work touches the tests. The system flows. A file that nothing points to, notes.md, is never read. The agent believes every line it reads, so every line has to be true. Then it reads plans/api.md, which runs the tests another way, and it cannot ask which rule is meant. Once plans/api.md points to testing.md, one question has one rule, and the system never contradicts itself.';

const SUMMARY = 'the system flows, what it says is true, and it never contradicts itself';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'entered through AGENTS.md, which sent it on to PROJECT.md' },
  { agent: 'a7f2', text: 'was led to testing.md the moment its work touched the tests' },
  { agent: 'a7f2', text: 'believed every line it read, so every line has to be true' },
  { agent: 'a7f2', text: 'read plans/api.md, which says otherwise, and cannot ask which is meant' },
  { text: 'plans/api.md points to testing.md, so one question has one rule' },
];

const READER_STOPS = [0, 1, 2, 3, 3];

const READER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const FLOWS_FROM = 2;

const TRUE_FROM = 3;

const CONFLICT_AT = 4;

const ONE_RULE_FROM = 5;

const ENTRY = { name: 'AGENTS.md', owner: 'engine' as Owner };

const PROJECT = { name: 'PROJECT.md', owner: 'project' as Owner };

const CONVENTION = 'conventions/testing.md';

const PLAN = 'plans/api.md';

const RULE = 'Run the tests with bun test.';

const OTHER_RULE = 'Run the tests with vitest.';

const POINTER = 'See conventions/testing.md';

const UNREAD = { name: 'notes.md', note: 'no pointer, never read' };

const GOOD = [
  { text: 'it flows', from: FLOWS_FROM },
  { text: 'it is true', from: TRUE_FROM },
  { text: 'it never contradicts itself', from: ONE_RULE_FROM },
];

const CARD_HEIGHT = 44;

const CHECK_INSET = 20;

type Box = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  entry: Point;
  project: Point;
  convention: Box;
  plan: Box;
  unread: Point;
  good: Box;
  flows: {
    toProject: { from: Point; to: Point; via: Point };
    toConvention: { from: Point; to: Point; via: Point };
    toPlan: { from: Point; to: Point; via: Point };
    planToConvention: { from: Point; to: Point; via: Point };
  };
  call: Point;
  reader: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const RULE_SHEET_HEIGHT = sheetHeight({ x: 0, y: 0, width: 320 }, [{ text: RULE }]);

const WIDE: Layout = {
  width: 940,
  height: 480,
  entry: { x: 36, y: 196 },
  project: { x: 236, y: 70 },
  convention: { x: 560, y: 36, width: 330 },
  plan: { x: 560, y: 300, width: 330 },
  unread: { x: 360, y: 186 },
  good: { x: 36, y: 334, width: 290 },
  flows: {
    toProject: { from: { x: 120, y: 196 }, to: { x: 236, y: 92 }, via: { x: 140, y: 100 } },
    toConvention: { from: { x: 395, y: 92 }, to: { x: 560, y: 80 }, via: { x: 480, y: 64 } },
    toPlan: { from: { x: 186, y: 218 }, to: { x: 560, y: 356 }, via: { x: 400, y: 300 } },
    planToConvention: { from: { x: 860, y: 300 }, to: { x: 860, y: 36 + RULE_SHEET_HEIGHT }, via: { x: 900, y: 224 } },
  },
  call: { x: 725, y: 224 },
  reader: {
    from: { x: 98, y: 520 },
    legs: [
      { to: { x: 98, y: 284 }, via: { x: 60, y: 400 } },
      { to: { x: 316, y: 150 }, via: { x: 220, y: 270 } },
      { to: { x: 526, y: 124 }, via: { x: 440, y: 150 }, tag: 'below' },
      { to: { x: 526, y: 380 }, via: { x: 470, y: 250 }, tag: 'below' },
    ],
    exit: { x: 560, y: 540 },
    exitVia: { x: 520, y: 470 },
  },
  pools: [
    { at: { x: 200, y: 160 }, r: 240, colour: 'cyan' },
    { at: { x: 725, y: 224 }, r: 260, colour: 'mint' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 696,
  entry: { x: 24, y: 40 },
  project: { x: 186, y: 120 },
  convention: { x: 32, y: 214, width: 308 },
  plan: { x: 32, y: 400, width: 308 },
  unread: { x: 214, y: 30 },
  good: { x: 32, y: 580, width: 308 },
  flows: {
    toProject: { from: { x: 100, y: 84 }, to: { x: 186, y: 142 }, via: { x: 110, y: 142 } },
    toConvention: { from: { x: 265, y: 164 }, to: { x: 265, y: 214 }, via: { x: 270, y: 190 } },
    toPlan: { from: { x: 24, y: 62 }, to: { x: 32, y: 456 }, via: { x: 2, y: 260 } },
    planToConvention: { from: { x: 316, y: 400 }, to: { x: 316, y: 214 + RULE_SHEET_HEIGHT }, via: { x: 350, y: 364 } },
  },
  call: { x: 186, y: 364 },
  reader: {
    from: { x: 60, y: 760 },
    legs: [
      { to: { x: 60, y: 116 }, via: { x: 0, y: 400 } },
      { to: { x: 150, y: 190 }, via: { x: 90, y: 180 } },
      { to: { x: 72, y: 364 }, via: { x: 150, y: 300 } },
      { to: { x: 72, y: 548 }, via: { x: 120, y: 460 } },
    ],
    exit: { x: 420, y: 548 },
    exitVia: { x: 300, y: 560 },
  },
  pools: [
    { at: { x: 120, y: 120 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 380 }, r: 240, colour: 'mint' },
  ],
};

interface EntryCardProps {
  at: Point;
  name: string;
  owner: Owner;
  delay: number;
  steps: number[];
}

const EntryCard = ({ at, name, owner, delay, steps }: EntryCardProps) => {
  const width = fileWidth(name, 'holds');
  const check = { x: at.x + width - CHECK_INSET, y: at.y + CARD_HEIGHT / 2 };
  return (
    <Part steps={steps}>
      <FileCard x={at.x} y={at.y} name={name} owner={owner} width={width} delay={delay} />
      <StepGate from={TRUE_FROM}>
        <HoldsCheck x={check.x} y={check.y} />
      </StepGate>
      <OnStep at={[TRUE_FROM]}>
        <PopCheck x={check.x} y={check.y} delay={delay} />
      </OnStep>
    </Part>
  );
};

const GOOD_CHECK_DROP = 11;

const RULE_TEXT = 'font-text text-[14px] font-medium fill-ink/85';

const PlanRule = ({ box }: { box: LineBox }) => {
  const mark = { x: box.x + 13, y: box.y + 16 };
  const text = { x: box.x + 26, y: box.y + 21 };
  const check = { x: box.x + box.width - 17, y: mark.y };
  return (
    <g>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx='11'
        className='fill-ink/[0.035] dark:fill-ink/[0.06]'
      />
      <StepGate
        from={ONE_RULE_FROM}
        otherwise={
          <>
            <circle cx={mark.x} cy={mark.y} r='3' fill='var(--color-cyan)' />
            <text x={text.x} y={text.y} className={RULE_TEXT}>
              {OTHER_RULE}
            </text>
          </>
        }
      >
        <path
          d={`M ${box.x + 9} ${mark.y} h 9 m -3.5 -3.5 l 3.5 3.5 l -3.5 3.5`}
          fill='none'
          stroke='var(--color-cyan)'
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <Part steps={[ONE_RULE_FROM]}>
          <Rewrite x={text.x} y={text.y} before={OTHER_RULE} after={POINTER} look='text' className='fill-ink/85' />
          <PopCheck x={check.x} y={check.y} delay={1600} />
        </Part>
      </StepGate>
    </g>
  );
};

const range = (first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, index) => first + index);

const ALL = range(1, STEPS.length);

const drawingOf = (layout: Layout) => {
  const { convention, plan, good, flows } = layout;
  const conventionLine = lineBoxes(convention, [{ text: RULE }])[0];
  const planLine = lineBoxes(plan, [{ text: OTHER_RULE }])[0];
  const goodLines = lineBoxes(
    { ...good, isNote: true },
    GOOD.map(item => ({ text: item.text, kind: 'note' as const })),
  );

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Sheet
        x={good.x}
        y={good.y}
        width={good.width}
        height={noteHeight(GOOD.length)}
        owner='engine'
        caps='what good looks like'
        lines={GOOD.map(item => ({ text: item.text, kind: 'note' }))}
        delay={200}
        steps={ALL}
      >
        {goodLines.map((box, index) => {
          const item = GOOD[index];
          if (!item) return null;
          const check = { x: box.x + box.width - 17, y: box.y + GOOD_CHECK_DROP };
          return (
            <g key={item.text}>
              <StepGate from={item.from + 1}>
                <HoldsCheck x={check.x} y={check.y} />
              </StepGate>
              <OnStep at={[item.from]}>
                <PopCheck x={check.x} y={check.y} delay={item.from === ONE_RULE_FROM ? 1600 : 200} />
              </OnStep>
            </g>
          );
        })}
      </Sheet>
      <Flow {...flows.toProject} owner='engine' delay={500} steps={range(1, STEPS.length)} />
      <Flow {...flows.toConvention} owner='project' delay={300} steps={range(FLOWS_FROM, STEPS.length)} />
      <Flow {...flows.toPlan} owner='engine' delay={300} steps={range(CONFLICT_AT, STEPS.length)} />
      <Flow {...flows.planToConvention} owner='project' delay={600} steps={[ONE_RULE_FROM]} />
      <FileCard
        x={layout.unread.x}
        y={layout.unread.y}
        name={UNREAD.name}
        owner='project'
        note={UNREAD.note}
        delay={900}
        steps={range(FLOWS_FROM, STEPS.length)}
      />
      <EntryCard at={layout.entry} {...ENTRY} delay={100} steps={ALL} />
      <EntryCard at={layout.project} {...PROJECT} delay={700} steps={ALL} />
      <Sheet
        x={convention.x}
        y={convention.y}
        width={convention.width}
        owner='project'
        name={CONVENTION}
        hasGlow
        lines={[{ text: RULE, state: 'holds', change: { step: TRUE_FROM, before: { text: RULE } } }]}
        delay={200}
        steps={range(FLOWS_FROM, STEPS.length)}
      />
      <Sheet
        x={plan.x}
        y={plan.y}
        width={plan.width}
        owner='project'
        name={PLAN}
        height={RULE_SHEET_HEIGHT}
        delay={200}
        steps={range(CONFLICT_AT, STEPS.length)}
      >
        {planLine && <PlanRule box={planLine} />}
      </Sheet>
      <Part steps={[CONFLICT_AT]} until={ONE_RULE_FROM}>
        <Call x={layout.call.x} y={layout.call.y} delay={500} />
      </Part>
      <OnStep at={[CONFLICT_AT]}>
        {conventionLine && <Flash {...conventionLine} corner={11} />}
        {planLine && <Flash {...planLine} corner={11} />}
      </OnStep>
      <OnArrival actor='reader' stop={0}>
        <ReadSweep
          x={layout.entry.x}
          y={layout.entry.y}
          width={fileWidth(ENTRY.name, 'holds')}
          height={CARD_HEIGHT}
          corner={13}
        />
      </OnArrival>
      <OnArrival actor='reader' stop={1}>
        <ReadSweep
          x={layout.project.x}
          y={layout.project.y}
          width={fileWidth(PROJECT.name, 'holds')}
          height={CARD_HEIGHT}
          corner={13}
        />
      </OnArrival>
      <OnArrival actor='reader' stop={2}>
        <ReadSweep x={convention.x} y={convention.y} width={convention.width} height={RULE_SHEET_HEIGHT} corner={20} />
      </OnArrival>
      <OnArrival actor='reader' stop={3}>
        <ReadSweep x={plan.x} y={plan.y} width={plan.width} height={RULE_SHEET_HEIGHT} corner={20} />
      </OnArrival>
      <Actor id='reader' route={layout.reader} stepStops={READER_STOPS} names={READER_NAMES} />
    </>
  );
};

export const WhatGoodLooksLike = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { Call } from '@/figure/drawings/call';
import { Flash, PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { CARD_CORNER, cardBox } from '@/figure/drawings/file-card';
import { FileCard, fileWidth } from '@/figure/drawings/file-card';
import { Flow } from '@/figure/drawings/flow';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { LINE_CORNER, SHEET_CORNER, lineBoxes, noteHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Owner } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import { AGENT_NAMES } from '@/visual/pages/for-humans/example';

import { ONE_RULE_FROM, OTHER_RULE, POINTER_WRITTEN_MS, PlanRule } from './plan-rule';
import { type Layout, RULE, RULE_SHEET_HEIGHT, TALL, WIDE } from './what-good-looks-like-scene';

const LABEL =
  'What good looks like. An agent enters through AGENTS.md, which sends it on to PROJECT.md, which leads it to conventions/testing.md the moment its work touches the tests. The system flows. The agent believes every line it reads, so every line has to be true. Then it reads plans/api.md, which runs the tests another way, and it cannot ask which rule is meant. Once plans/api.md points to testing.md, one question has one rule, and the system never contradicts itself.';

const SUMMARY = 'the system flows, what it says is true, and it never contradicts itself';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'entered through AGENTS.md, which sent it on to PROJECT.md' },
  { agent: 'a7f2', text: 'was led to testing.md the moment its work touched the tests' },
  { agent: 'a7f2', text: 'believed every line it read, so every line has to be true' },
  { agent: 'a7f2', text: 'read plans/api.md, which says otherwise, and cannot ask which is meant' },
  { text: 'plans/api.md points to testing.md, so one question has one rule' },
];

const READER_STOPS = [0, 1, 2, 3, 3];

const FLOWS_FROM = 2;

const TRUE_FROM = 3;

const CONFLICT_AT = 4;

const ENTRY = { name: 'AGENTS.md', owner: 'engine' as Owner };

const PROJECT = { name: 'PROJECT.md', owner: 'project' as Owner };

const CONVENTION = 'conventions/testing.md';

const PLAN = 'plans/api.md';

const GOOD = [
  { text: 'it flows', from: FLOWS_FROM },
  { text: 'it is true', from: TRUE_FROM },
  { text: 'it never contradicts itself', from: ONE_RULE_FROM },
];

const CHECK_INSET = 20;

const entryBox = (at: Point, name: string): Box => ({ ...cardBox(at, name), width: fileWidth(name, 'holds') });

interface EntryCardProps {
  at: Point;
  name: string;
  owner: Owner;
  delay: number;
  steps: number[];
}

const EntryCard = ({ at, name, owner, delay, steps }: EntryCardProps) => {
  const box = entryBox(at, name);
  const check = { x: box.x + box.width - CHECK_INSET, y: box.y + box.height / 2 };
  return (
    <Part steps={steps}>
      <FileCard x={box.x} y={box.y} name={name} owner={owner} width={box.width} delay={delay} />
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

const ALL = stepsFrom(1, STEPS.length);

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
      <Pools pools={layout.pools} />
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
                <PopCheck x={check.x} y={check.y} delay={item.from === ONE_RULE_FROM ? POINTER_WRITTEN_MS : 200} />
              </OnStep>
            </g>
          );
        })}
      </Sheet>
      <Flow {...flows.toProject} owner='engine' delay={500} steps={ALL} />
      <Flow {...flows.toConvention} owner='project' delay={300} steps={stepsFrom(FLOWS_FROM, STEPS.length)} />
      <Flow {...flows.toPlan} owner='engine' delay={300} steps={stepsFrom(CONFLICT_AT, STEPS.length)} />
      <Flow {...flows.planToConvention} owner='project' delay={600} steps={[ONE_RULE_FROM]} />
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
        steps={stepsFrom(FLOWS_FROM, STEPS.length)}
      />
      <Sheet
        x={plan.x}
        y={plan.y}
        width={plan.width}
        owner='project'
        name={PLAN}
        height={RULE_SHEET_HEIGHT}
        delay={200}
        steps={stepsFrom(CONFLICT_AT, STEPS.length)}
      >
        {planLine && <PlanRule box={planLine} />}
      </Sheet>
      <Part steps={[CONFLICT_AT]} until={ONE_RULE_FROM}>
        <Call x={layout.call.x} y={layout.call.y} delay={500} />
      </Part>
      <OnStep at={[CONFLICT_AT]}>
        {conventionLine && <Flash {...conventionLine} corner={LINE_CORNER} />}
        {planLine && <Flash {...planLine} corner={LINE_CORNER} />}
      </OnStep>
      <OnArrival actor='reader' stop={0}>
        <ReadSweep {...entryBox(layout.entry, ENTRY.name)} corner={CARD_CORNER} />
      </OnArrival>
      <OnArrival actor='reader' stop={1}>
        <ReadSweep {...entryBox(layout.project, PROJECT.name)} corner={CARD_CORNER} />
      </OnArrival>
      <OnArrival actor='reader' stop={2}>
        <ReadSweep
          x={convention.x}
          y={convention.y}
          width={convention.width}
          height={RULE_SHEET_HEIGHT}
          corner={SHEET_CORNER}
        />
      </OnArrival>
      <OnArrival actor='reader' stop={3}>
        <ReadSweep x={plan.x} y={plan.y} width={plan.width} height={RULE_SHEET_HEIGHT} corner={SHEET_CORNER} />
      </OnArrival>
      <Actor id='reader' route={layout.reader} stepStops={READER_STOPS} names={AGENT_NAMES} />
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

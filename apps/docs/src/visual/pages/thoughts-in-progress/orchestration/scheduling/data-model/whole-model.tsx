import { Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import {
  type Box,
  TALL_WIDTH,
  WIDE_WIDTH,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';

import { CARD_INSET, Card } from './card';

const LABEL =
  'The whole model. A schedule holds its work and its rules. A rule holds when, inside, zone, until, off, opens, closes, needs, times, missed, and from, the date it takes over. A fact holds when it happened, what it is about, and whether that was done, skipped or moved. From the rules and the facts follow every time it happens, whether it is open or late, what is owed now and what comes next, and none of that is stored.';

const SUMMARY = 'a schedule, its rules and the facts, and all that follows from them';

const STEPS: FigureStep[] = [
  { text: 'a schedule: its work and its rules' },
  { text: 'a rule: every part it can have' },
  { text: 'a fact: what happened' },
  { text: 'all the rest is worked out' },
];

type Field = { name: string; note: string };

const SCHEDULE: Field[] = [
  { name: 'work', note: 'what to do' },
  { name: 'rules', note: 'one after another' },
];

const RULE: Field[] = [
  { name: 'from', note: 'the day it takes over' },
  { name: 'when', note: 'dates, a pattern or after' },
  { name: 'inside', note: 'another schedule' },
  { name: 'opens', note: 'can be done from here' },
  { name: 'closes', note: 'and until here' },
  { name: 'needs', note: 'has to happen first' },
  { name: 'times', note: 'how often each time' },
  { name: 'missed', note: 'skip, once or each' },
  { name: 'until', note: 'where it ends' },
  { name: 'off', note: 'a pause' },
  { name: 'zone', note: 'a place, or where you are' },
];

const FACT: Field[] = [
  { name: 'at', note: 'when it happened' },
  { name: 'about', note: 'which time, or signal' },
  { name: 'what', note: 'done, skipped, moved' },
];

const DERIVED = ['every time it happens', 'open, late or missed', 'what is owed now', 'what comes next'];

const ROW = 27;
const ROWS_DROP = 62;
const NOTE_INSET = 78;
const ROW_STAGGER = 110;

const highOf = (rows: number): number => ROWS_DROP + (rows - 1) * ROW + 24;

const Fields = ({ box, fields }: { box: Box; fields: Field[] }) =>
  fields.map(({ name, note }, index) => (
    <g key={name}>
      <FigureText
        x={box.x + CARD_INSET}
        y={box.y + ROWS_DROP + index * ROW}
        kind='path'
        className='fill-blue'
        delay={300 + index * ROW_STAGGER}
      >
        {name}
      </FigureText>
      <FigureText
        x={box.x + CARD_INSET + NOTE_INSET}
        y={box.y + ROWS_DROP + index * ROW}
        kind='note'
        delay={360 + index * ROW_STAGGER}
      >
        {note}
      </FigureText>
    </g>
  ));

type Line = { from: Point; to: Point; via?: Point; step: number };

type ModelPlaces = { schedule: Box; rule: Box; fact: Box; derived: Box; lines: Line[] };

const drawingOf = ({ schedule, rule, fact, derived, lines }: ModelPlaces, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    <Card box={schedule} name='Schedule' steps={[1]}>
      <Fields box={schedule} fields={SCHEDULE} />
    </Card>
    <Card box={rule} name='Rule' steps={[2]}>
      <Fields box={rule} fields={RULE} />
    </Card>
    <Card box={fact} name='Fact' steps={[3]}>
      <Fields box={fact} fields={FACT} />
    </Card>
    <Card box={derived} name='Worked out' steps={[4]} isDerived>
      {DERIVED.map((text, index) => (
        <FigureText
          key={text}
          x={derived.x + CARD_INSET}
          y={derived.y + ROWS_DROP + index * ROW}
          kind='note'
          delay={900 + index * ROW_STAGGER}
        >
          {text}
        </FigureText>
      ))}
    </Card>
    {lines.map(({ from, to, via, step }, index) => (
      <Flow key={index} from={from} to={to} via={via} owner='engine' steps={[step]} phase={index * 500} />
    ))}
  </>
);

const EDGE = 16;
const RULE_HIGH = highOf(RULE.length);
const SCHEDULE_HIGH = highOf(SCHEDULE.length);
const FACT_HIGH = highOf(FACT.length);
const DERIVED_HIGH = highOf(DERIVED.length);
const SIDE = 252;
const MIDDLE = 284;
const WIDE_GAP = (WIDE_WIDTH - EDGE * 2 - SIDE * 2 - MIDDLE) / 2;

const widePlaces = (): ModelPlaces => {
  const schedule = { x: EDGE, y: EDGE, width: SIDE, height: SCHEDULE_HIGH };
  const fact = { x: EDGE, y: EDGE + RULE_HIGH - FACT_HIGH, width: SIDE, height: FACT_HIGH };
  const rule = { x: EDGE + SIDE + WIDE_GAP, y: EDGE, width: MIDDLE, height: RULE_HIGH };
  const derived = {
    x: WIDE_WIDTH - EDGE - SIDE,
    y: EDGE + (RULE_HIGH - DERIVED_HIGH) / 2,
    width: SIDE,
    height: DERIVED_HIGH,
  };
  const derivedMiddle = derived.y + DERIVED_HIGH / 2;

  return {
    schedule,
    rule,
    fact,
    derived,
    lines: [
      { from: { x: EDGE + SIDE, y: schedule.y + ROWS_DROP + ROW - 5 }, to: { x: rule.x, y: rule.y + 84 }, step: 2 },
      { from: { x: rule.x + MIDDLE, y: derivedMiddle }, to: { x: derived.x, y: derivedMiddle }, step: 4 },
      {
        from: { x: EDGE + SIDE - 40, y: fact.y + FACT_HIGH },
        to: { x: derived.x + SIDE / 2, y: derived.y + DERIVED_HIGH },
        via: { x: derived.x + SIDE / 2, y: fact.y + FACT_HIGH + 60 },
        step: 4,
      },
    ],
  };
};

const TALL_GAP = 30;

const tallPlaces = (): ModelPlaces => {
  const across = { x: 6, width: TALL_WIDTH - 12 };
  const schedule = { ...across, y: EDGE, height: SCHEDULE_HIGH };
  const rule = { ...across, y: schedule.y + SCHEDULE_HIGH + TALL_GAP, height: RULE_HIGH };
  const fact = { ...across, y: rule.y + RULE_HIGH + 10, height: FACT_HIGH };
  const derived = { ...across, y: fact.y + FACT_HIGH + TALL_GAP, height: DERIVED_HIGH };
  const middle = TALL_WIDTH / 2;

  return {
    schedule,
    rule,
    fact,
    derived,
    lines: [
      {
        from: { x: middle, y: schedule.y + SCHEDULE_HIGH },
        to: { x: middle, y: rule.y },
        via: { x: middle, y: rule.y },
        step: 2,
      },
      {
        from: { x: middle, y: fact.y + FACT_HIGH },
        to: { x: middle, y: derived.y },
        via: { x: middle, y: derived.y },
        step: 4,
      },
    ],
  };
};

const WIDE = widePlaces();
const TALL = tallPlaces();

export const WholeModel = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: RULE_HIGH + EDGE + 44,
      drawing: drawingOf(WIDE, [
        { at: { x: 800, y: 190 }, r: 240, colour: 'mint' },
        { at: { x: 360, y: 190 }, r: 260, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL.derived.y + DERIVED_HIGH + EDGE,
      drawing: drawingOf(TALL, [
        { at: { x: 180, y: 720 }, r: 200, colour: 'mint' },
        { at: { x: 180, y: 260 }, r: 210, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

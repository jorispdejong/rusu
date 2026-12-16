import { Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { straight } from '@/visual/pages/thoughts-in-progress/orchestration/parts';
import {
  type Box,
  TALL_WIDTH,
  WIDE_WIDTH,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';

import { CARD_INSET, Card } from './card';

const LABEL =
  'The whole model. A rule says what it is: what, for whom, where the work stands, whether it is certain, whether it is off and whose word it is. It says when it is: from, when, lasts, except, inside, until and zone. For a to-do it also says when it opens and closes, what happens when it is missed, how many times it has to be done and what it needs first. A fact says at what moment something happened, what it is about, what happened and whose word it is. From the rules and the facts follow what is due and for whom, when somebody is taken up, what is late or waiting, what comes next and what was said before, and none of that is stored.';

const SUMMARY = 'rules and facts are stored, and all the rest follows from them';

const STEPS: FigureStep[] = [
  { text: 'a rule says what it is and for whom' },
  { text: 'when it is, and how long it takes' },
  { text: 'and for a to-do, when it can be done' },
  { text: 'a fact says what happened' },
  { text: 'all the rest is worked out' },
];

type Field = { name: string; note: string };
type Stored = { name: string; fields: Field[] };

const STORED: Stored[] = [
  {
    name: 'Rule: what it is',
    fields: [
      { name: 'what', note: 'its name' },
      { name: 'for', note: 'you, agents or nobody' },
      { name: 'work', note: 'where the details stand' },
      { name: 'maybe', note: 'not certain yet' },
      { name: 'off', note: 'a pause or the end' },
      { name: 'by', note: 'who said so' },
    ],
  },
  {
    name: 'Rule: when it is',
    fields: [
      { name: 'from', note: 'the day it takes over' },
      { name: 'when', note: 'dates, a pattern or after' },
      { name: 'lasts', note: 'how long an event takes' },
      { name: 'except', note: 'such as on holidays' },
      { name: 'inside', note: 'only during another one' },
      { name: 'until', note: 'where it ends' },
      { name: 'zone', note: 'a place, or where you are' },
    ],
  },
  {
    name: 'Rule: only a to-do',
    fields: [
      { name: 'opens', note: 'can be done from here' },
      { name: 'closes', note: 'the deadline' },
      { name: 'missed', note: 'each, latest or skip' },
      { name: 'times', note: 'how often each time' },
      { name: 'needs', note: 'has to happen first' },
    ],
  },
  {
    name: 'Fact',
    fields: [
      { name: 'at', note: 'when it happened' },
      { name: 'about', note: 'which one' },
      { name: 'what', note: 'done, moved, planned …' },
      { name: 'by', note: 'who said so' },
    ],
  },
];

const DERIVED = [
  'what is due, and for whom',
  'when you are busy or free',
  'what is late or waiting',
  'what comes next',
  'what the calendar said before',
];

const ROW = 27;
const ROWS_DROP = 62;
const NOTE_INSET = 72;
const ROW_STAGGER = 110;
const FACT_INDEX = 3;
const DERIVED_STEP = 5;

const highOf = (rows: number): number => ROWS_DROP + (rows - 1) * ROW + 24;

const Fields = ({ box, fields }: { box: Box; fields: Field[] }) =>
  fields.map(({ name, note }, index) => {
    const y = box.y + ROWS_DROP + index * ROW;
    return (
      <g key={name}>
        <FigureText x={box.x + CARD_INSET} y={y} kind='path' className='fill-blue' delay={300 + index * ROW_STAGGER}>
          {name}
        </FigureText>
        <FigureText x={box.x + CARD_INSET + NOTE_INSET} y={y} kind='note' delay={360 + index * ROW_STAGGER}>
          {note}
        </FigureText>
      </g>
    );
  });

type ModelPlaces = { stored: Box[]; derived: Box; columns: number; lines: ReturnType<typeof straight>[] };

const drawingOf = ({ stored, derived, columns, lines }: ModelPlaces, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {STORED.map(({ name, fields }, index) => {
      const box = stored[index];
      return (
        box && (
          <Card key={name} box={box} name={name} steps={[index + 1]}>
            <Fields box={box} fields={fields} />
          </Card>
        )
      );
    })}
    <Card box={derived} name='Worked out' steps={[DERIVED_STEP]} isDerived>
      {DERIVED.map((text, index) => (
        <FigureText
          key={text}
          x={derived.x + CARD_INSET + (index % columns) * (derived.width / columns)}
          y={derived.y + ROWS_DROP + Math.floor(index / columns) * ROW}
          kind='note'
          delay={900 + index * ROW_STAGGER}
        >
          {text}
        </FigureText>
      ))}
    </Card>
    {lines.map((line, index) => (
      <Flow key={index} {...line} owner='engine' steps={[DERIVED_STEP]} phase={index * 500} />
    ))}
  </>
);

const EDGE = 16;
const GAP = 10;
const LINK = 34;
const RULE_COUNT = 3;
const RULE_HIGH = Math.max(...STORED.slice(0, RULE_COUNT).map(({ fields }) => highOf(fields.length)));
const FACT_HIGH = highOf(STORED[FACT_INDEX]?.fields.length ?? 0);
const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - GAP * 2) / RULE_COUNT;

const widePlaces = (): ModelPlaces => {
  const low = EDGE + RULE_HIGH + LINK;
  const fact = { x: EDGE, y: low, width: WIDE_CARD, height: FACT_HIGH };
  const left = EDGE + WIDE_CARD + LINK + 8;
  const derived = { x: left, y: low, width: WIDE_WIDTH - EDGE - left, height: FACT_HIGH };
  const middle = low + FACT_HIGH / 2;

  return {
    stored: [
      ...Array.from({ length: RULE_COUNT }, (_, index) => ({
        x: EDGE + index * (WIDE_CARD + GAP),
        y: EDGE,
        width: WIDE_CARD,
        height: RULE_HIGH,
      })),
      fact,
    ],
    derived,
    columns: 2,
    lines: [
      straight({ x: 620, y: EDGE + RULE_HIGH + 4 }, { x: 620, y: low - 6 }),
      straight({ x: fact.x + fact.width + 4, y: middle }, { x: left - 6, y: middle }),
    ],
  };
};

const tallPlaces = (): ModelPlaces => {
  const across = { x: 6, width: TALL_WIDTH - 12 };
  const stored = STORED.reduce<Box[]>((boxes, { fields }) => {
    const before = boxes.at(-1);
    const y = before ? before.y + before.height + GAP : EDGE;
    return [...boxes, { ...across, y, height: highOf(fields.length) }];
  }, []);
  const last = stored.at(-1) ?? { ...across, y: EDGE, height: 0 };
  const end = last.y + last.height;
  const middle = TALL_WIDTH / 2;

  return {
    stored,
    derived: { ...across, y: end + LINK, height: highOf(DERIVED.length) },
    columns: 1,
    lines: [straight({ x: middle, y: end + 4 }, { x: middle, y: end + LINK - 6 })],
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
      height: WIDE.derived.y + WIDE.derived.height + EDGE,
      drawing: drawingOf(WIDE, [
        { at: { x: 680, y: 340 }, r: 260, colour: 'mint' },
        { at: { x: 300, y: 130 }, r: 260, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL.derived.y + TALL.derived.height + EDGE,
      drawing: drawingOf(TALL, [
        { at: { x: 180, y: 840 }, r: 210, colour: 'mint' },
        { at: { x: 180, y: 280 }, r: 210, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

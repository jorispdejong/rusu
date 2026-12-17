import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/calendar/lane-layout';

import { Card } from './card';
import { type Field, Fields, fieldsHigh } from './fields';

const LABEL =
  'One entry. Everything in the calendar is an entry with the same six fields: what it is, for whom, when it starts, when it ends, how it repeats and what it is about. A reminder starts on Tuesday at 10:00 and has no end. An event ends too, so it blocks time: the dentist, on Thursday from 14:00 to 15:00. A schedule also says how it repeats: check the orders, every day at 8:00, for agents.';

const SUMMARY = 'an end makes it an event, and a repetition makes it a schedule';

const STEPS: FigureStep[] = [
  { text: 'a reminder is a moment' },
  { text: 'an event has an end too, so it blocks time' },
  { text: 'both can repeat' },
];

const NONE = 'none';

const entry = (what: string, who: string, starts: string, ends: string, repeats: string, about: string): Field[] =>
  Object.entries({ what, for: who, starts, ends, repeats, about }).map(([name, value]) => ({
    name,
    value,
    isEmpty: value === NONE,
  }));

const ENTRIES = [
  {
    name: 'A reminder',
    note: 'a moment',
    fields: entry('book the dentist', 'you', 'Tue 9 March, 10:00', NONE, NONE, 'dentist.md'),
  },
  {
    name: 'An event',
    note: 'blocks time',
    fields: entry('dentist', 'you', 'Thu 11 March, 14:00', '15:00', NONE, 'dentist.md'),
  },
  {
    name: 'On a schedule',
    note: 'comes back',
    fields: entry('check the orders', 'agents', 'Mon 8 March, 8:00', NONE, 'every day', 'shop/'),
  },
];

const DROP = 86;
const VALUE_INSET = 78;
const HIGH = fieldsHigh(DROP, 6);
const EDGE = 16;
const GAP = 12;

const drawingOf = (boxes: Box[], pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {ENTRIES.map(({ name, note, fields }, index) => {
      const box = boxes[index];
      return (
        box && (
          <Card key={name} box={box} name={name} note={note} steps={[index + 1]}>
            <Fields box={box} fields={fields} drop={DROP} inset={VALUE_INSET} />
          </Card>
        )
      );
    })}
  </>
);

const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - GAP * 2) / ENTRIES.length;

export const OneEntry = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: HIGH + EDGE * 2,
      drawing: drawingOf(
        ENTRIES.map((_, index) => ({ x: EDGE + index * (WIDE_CARD + GAP), y: EDGE, width: WIDE_CARD, height: HIGH })),
        [
          { at: { x: 660, y: 150 }, r: 250, colour: 'mint' },
          { at: { x: 200, y: 120 }, r: 230, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + HIGH * 3 + GAP * 2,
      drawing: drawingOf(
        ENTRIES.map((_, index) => ({ x: 6, y: EDGE + index * (HIGH + GAP), width: TALL_WIDTH - 12, height: HIGH })),
        [
          { at: { x: 180, y: 160 }, r: 210, colour: 'mint' },
          { at: { x: 180, y: 600 }, r: 210, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

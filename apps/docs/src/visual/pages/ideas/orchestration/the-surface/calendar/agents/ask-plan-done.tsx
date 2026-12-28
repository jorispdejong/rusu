import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box } from '@/figure/look/point';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import {
  type Field,
  Fields,
  fieldsHigh,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/fields';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

const LABEL =
  'Ask, plan, done. An agent can ask, plan and say that work is done, and nothing else. Ask reads what is due, what stands between two dates, or everything of one project. Plan puts in a reminder or an event, moves or cancels one time, changes an entry from a day on, or ends it, and answers with the next three dates. Done marks what an agent did by itself. What it passes on to you needs no mark.';

const SUMMARY = 'an agent can ask, plan and say that work is done';

const STEPS: FigureStep[] = [
  { text: 'ask reads, and changes nothing' },
  { text: 'plan changes what is in the calendar' },
  { text: 'done marks what an agent did by itself' },
];

type Action = { name: string; note: string; fields: Field[] };

const ACTIONS: Action[] = [
  {
    name: 'Ask',
    note: 'reads the calendar',
    fields: [
      { name: 'due', value: 'what has to be done now' },
      { name: 'between', value: 'all from date to date' },
      { name: 'about', value: 'all of one project' },
    ],
  },
  {
    name: 'Plan',
    note: 'answers the next 3 dates',
    fields: [
      { name: 'new', value: 'a reminder or an event' },
      { name: 'once', value: 'move or cancel one time' },
      { name: 'from', value: 'change it from a day on' },
      { name: 'end', value: 'it never comes again' },
    ],
  },
  {
    name: 'Done',
    note: 'for its own work, at the end',
    fields: [
      { name: 'which', value: 'a reminder or an event' },
      { name: 'until', value: 'the moment it was read' },
    ],
  },
];

const DROP = 88;
const VALUE_INSET = 80;
const HIGH = fieldsHigh(DROP, 4);
const EDGE = 16;
const GAP = 12;
const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - GAP * 2) / ACTIONS.length;

const drawingOf = (boxes: Box[], pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {ACTIONS.map(({ name, note, fields }, index) => {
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

const tallBoxes = (): Box[] => {
  let y = EDGE;
  return ACTIONS.map(({ fields }) => {
    const box = { x: 6, y, width: TALL_WIDTH - 12, height: fieldsHigh(DROP, fields.length) };
    y += box.height + GAP;
    return box;
  });
};

const TALL_BOXES = tallBoxes();
const TALL_HIGH = TALL_BOXES.reduce((sum, { height }) => sum + height + GAP, EDGE * 2 - GAP);

export const AskPlanDone = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: HIGH + EDGE * 2,
      drawing: drawingOf(
        ACTIONS.map((_, index) => ({ x: EDGE + index * (WIDE_CARD + GAP), y: EDGE, width: WIDE_CARD, height: HIGH })),
        [
          { at: { x: 680, y: 110 }, r: 250, colour: 'mint' },
          { at: { x: 200, y: 130 }, r: 220, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL_HIGH,
      drawing: drawingOf(TALL_BOXES, [
        { at: { x: 180, y: 140 }, r: 200, colour: 'mint' },
        { at: { x: 180, y: 420 }, r: 200, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

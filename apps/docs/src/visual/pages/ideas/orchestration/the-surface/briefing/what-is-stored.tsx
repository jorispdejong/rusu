import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Box } from '@/figure/look/point';
import { straight } from '@/visual/pages/ideas/orchestration/parts';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import {
  type Field,
  Fields,
  fieldsHigh,
} from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/fields';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

const LABEL =
  'What is stored. One database holds the calendar, the briefings and your actions and questions. A line of a briefing holds when it was written, what it says and what it is about, which is an entry in the calendar, an action or a question. An action or a question holds its name, its project, the entry it came from if there is one, its deadline if it has one, and when it ended. Both link to one time of an entry in the calendar.';

const SUMMARY = 'a briefing and an item both link back to the calendar';

const STEPS: FigureStep[] = [
  { text: 'the calendar knows when' },
  { text: 'a line of a briefing says what it is about' },
  { text: 'an item says where it came from, and what came of it' },
];

const CALENDAR_STEP = 1;
const LINE_STEP = 2;
const ITEM_STEP = 3;

const LINE: Field[] = [
  { name: 'written', value: 'at what moment' },
  { name: 'says', value: 'dentist tomorrow' },
  { name: 'about', value: 'an entry or an action' },
];

const CALENDAR: Field[] = [
  { name: 'entry', value: 'such as the dentist' },
  { name: 'time', value: 'Fri 12 March, 14:00' },
];

const ITEM: Field[] = [
  { name: 'what', value: 'such as book movers' },
  { name: 'project', value: 'where it belongs' },
  { name: 'from', value: 'an entry, if any' },
  { name: 'deadline', value: 'if it has one' },
  { name: 'ended', value: 'at what moment' },
];

const DROP = 86;
const INSET = 84;
const EDGE = 16;
const LINK = 44;
const HIGH = fieldsHigh(DROP, ITEM.length);

type Places = { line: Box; calendar: Box; item: Box; lineLink: Bend; itemLink: Bend };

const drawingOf = ({ line, calendar, item, lineLink, itemLink }: Places, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    <Card box={calendar} name='Calendar' note='one time of an entry' steps={[CALENDAR_STEP]}>
      <Fields box={calendar} fields={CALENDAR} drop={DROP} inset={INSET} />
    </Card>
    <Card box={line} name='Briefing' note='one line of it' steps={[LINE_STEP]}>
      <Fields box={line} fields={LINE} drop={DROP} inset={INSET} />
    </Card>
    <Flow {...lineLink} owner='engine' steps={[LINE_STEP]} delay={700} />
    <Card box={item} name='Actions and questions' note='one of them' steps={[ITEM_STEP]}>
      <Fields box={item} fields={ITEM} drop={DROP} inset={INSET} />
    </Card>
    <Flow {...itemLink} owner='engine' steps={[ITEM_STEP]} delay={900} />
  </>
);

const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - LINK * 2) / 3;
const wideBox = (index: number): Box => ({
  x: EDGE + index * (WIDE_CARD + LINK),
  y: EDGE,
  width: WIDE_CARD,
  height: HIGH,
});
const MIDDLE = EDGE + HIGH / 2;
const [WIDE_LINE, WIDE_CALENDAR, WIDE_ITEM] = [wideBox(0), wideBox(1), wideBox(2)];

const WIDE: Places = {
  line: WIDE_LINE,
  calendar: WIDE_CALENDAR,
  item: WIDE_ITEM,
  lineLink: straight({ x: WIDE_CALENDAR.x - LINK + 5, y: MIDDLE }, { x: WIDE_CALENDAR.x - 8, y: MIDDLE }),
  itemLink: straight({ x: WIDE_ITEM.x - 5, y: MIDDLE }, { x: WIDE_ITEM.x - LINK + 8, y: MIDDLE }),
};

const ACROSS = { x: 6, width: TALL_WIDTH - 12 };
const LINE_HIGH = fieldsHigh(DROP, LINE.length);
const CALENDAR_HIGH = fieldsHigh(DROP, CALENDAR.length);
const CALENDAR_TOP = EDGE + LINE_HIGH + LINK;
const ITEM_TOP = CALENDAR_TOP + CALENDAR_HIGH + LINK;
const CENTRE = TALL_WIDTH / 2;

const TALL: Places = {
  line: { ...ACROSS, y: EDGE, height: LINE_HIGH },
  calendar: { ...ACROSS, y: CALENDAR_TOP, height: CALENDAR_HIGH },
  item: { ...ACROSS, y: ITEM_TOP, height: HIGH },
  lineLink: straight({ x: CENTRE, y: CALENDAR_TOP - LINK + 5 }, { x: CENTRE, y: CALENDAR_TOP - 8 }),
  itemLink: straight({ x: CENTRE, y: ITEM_TOP - 5 }, { x: CENTRE, y: ITEM_TOP - LINK + 8 }),
};

export const WhatIsStored = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: HIGH + EDGE * 2,
      drawing: drawingOf(WIDE, [
        { at: { x: 470, y: 130 }, r: 250, colour: 'mint' },
        { at: { x: 180, y: 150 }, r: 210, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: ITEM_TOP + HIGH + EDGE,
      drawing: drawingOf(TALL, [
        { at: { x: 180, y: 270 }, r: 200, colour: 'mint' },
        { at: { x: 180, y: 520 }, r: 200, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

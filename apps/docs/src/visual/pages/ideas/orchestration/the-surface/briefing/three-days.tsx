import { PopCheck } from '@/figure/drawings/effects';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

const LABEL =
  'A briefing tells, an action stays. On Friday 5 March the briefing says that you have the dentist in a week and that the birthday of Sam is on Tuesday. Actions holds two: book the movers before 12 March, and renew the passport before 1 May. On Thursday 11 March there is a new briefing. It says that the dentist is tomorrow, and that the movers have to be booked by tomorrow. You press Done on the movers. On Friday 12 March the briefing says that the dentist is today, and that the movers come in 10 days. Actions holds only the passport.';

const SUMMARY = 'a briefing ends by itself, and an item ends when you act';

const STEPS: FigureStep[] = [
  { text: 'the briefing looks ahead, and Actions holds what you must do' },
  { text: 'a new briefing replaces the old one, and the items stay' },
  { text: 'you book the movers and press Done' },
  { text: 'that item is gone, and the briefing moved on by itself' },
];

const FIRST_STEP = 1;
const SECOND_STEP = 2;
const DONE_STEP = 3;
const LAST_STEP = 4;

type Briefing = { day: string; lines: string[]; steps: number[]; until?: number };

const BRIEFINGS: Briefing[] = [
  {
    day: 'Friday 5 March',
    lines: ['Dentist in a week, at 14:00', "Sam's birthday is on Tuesday"],
    steps: [FIRST_STEP],
    until: SECOND_STEP,
  },
  {
    day: 'Thursday 11 March',
    lines: ['Dentist tomorrow, at 14:00', 'Book the movers by tomorrow'],
    steps: [SECOND_STEP, DONE_STEP],
    until: LAST_STEP,
  },
  { day: 'Friday 12 March', lines: ['Dentist today, at 14:00', 'The movers come in 10 days'], steps: [LAST_STEP] },
];

const MOVERS = { name: 'Book the movers', deadline: 'deadline 12 March' };
const PASSPORT = { name: 'Renew the passport', deadline: 'deadline 1 May' };

const DAY_DROP = 54;
const ROWS_DROP = 92;
const LINE_STEP = 34;
const ITEM_STEP = 56;
const ITEM_HIGH = 48;
const ITEM_INSET = 12;
const CHECK_INSET = 28;

const BriefingLines = ({ box }: { box: Box }) =>
  BRIEFINGS.map(({ day, lines, steps, until }) => (
    <Part key={day} steps={steps} until={until}>
      <FigureText x={box.x + CARD_INSET} y={box.y + DAY_DROP} kind='note' delay={200}>
        {day}
      </FigureText>
      {lines.map((line, index) => (
        <FigureText
          key={line}
          x={box.x + CARD_INSET}
          y={box.y + ROWS_DROP + index * LINE_STEP}
          delay={400 + index * 250}
        >
          {line}
        </FigureText>
      ))}
    </Part>
  ));

interface ItemProps {
  item: { name: string; deadline: string };
  row: Box;
}

const Item = ({ item: { name, deadline }, row }: ItemProps) => (
  <g className={APPEAR} style={at(300)}>
    <rect {...row} rx='14' className='fill-blue/8' />
    <FigureText x={row.x + 14} y={row.y + 20}>
      {name}
    </FigureText>
    <FigureText x={row.x + 14} y={row.y + 39} kind='note'>
      {deadline}
    </FigureText>
  </g>
);

const Items = ({ box }: { box: Box }) => {
  const rowAt = (index: number): Box => ({
    x: box.x + ITEM_INSET,
    y: box.y + DAY_DROP + 14 + index * ITEM_STEP,
    width: box.width - ITEM_INSET * 2,
    height: ITEM_HIGH,
  });
  const top = rowAt(0);
  const check: Point = { x: top.x + top.width - CHECK_INSET, y: top.y + ITEM_HIGH / 2 };

  return (
    <>
      <Part steps={[FIRST_STEP, SECOND_STEP, DONE_STEP]} until={LAST_STEP}>
        <Item item={MOVERS} row={top} />
        <Item item={PASSPORT} row={rowAt(1)} />
      </Part>
      <Part steps={[DONE_STEP]} until={LAST_STEP}>
        <PopCheck {...check} delay={300} />
      </Part>
      <Part steps={[LAST_STEP]}>
        <Item item={PASSPORT} row={top} />
      </Part>
    </>
  );
};

const drawingOf = (briefing: Box, actions: Box, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    <Card box={briefing} name='Briefing' steps={[FIRST_STEP]} />
    <BriefingLines box={briefing} />
    <Card box={actions} name='Actions' note='stays until you act' steps={[FIRST_STEP]} />
    <Items box={actions} />
  </>
);

const EDGE = 16;
const GAP = 12;
const HIGH = 188;
const BRIEFING_HIGH = 150;
const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - GAP) / 2;

export const ThreeDays = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: HIGH + EDGE * 2,
      drawing: drawingOf(
        { x: EDGE, y: EDGE, width: WIDE_CARD, height: HIGH },
        { x: EDGE + WIDE_CARD + GAP, y: EDGE, width: WIDE_CARD, height: HIGH },
        [
          { at: { x: 680, y: 110 }, r: 250, colour: 'mint' },
          { at: { x: 220, y: 130 }, r: 230, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + BRIEFING_HIGH + GAP + HIGH,
      drawing: drawingOf(
        { x: 6, y: EDGE, width: TALL_WIDTH - 12, height: BRIEFING_HIGH },
        { x: 6, y: EDGE + BRIEFING_HIGH + GAP, width: TALL_WIDTH - 12, height: HIGH },
        [
          { at: { x: 180, y: 270 }, r: 200, colour: 'mint' },
          { at: { x: 180, y: 90 }, r: 190, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

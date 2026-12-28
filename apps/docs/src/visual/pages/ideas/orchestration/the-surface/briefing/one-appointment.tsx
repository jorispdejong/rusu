import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { straight } from '@/visual/pages/ideas/orchestration/parts';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

const LABEL =
  'Linked to your calendar. The dentist stands in the calendar once, on Friday 12 March from 14:00 to 15:00. Three briefings speak of it: a week before, the day before and on the day itself. Each of them links to that one entry, and all three are kept.';

const SUMMARY = 'one entry in the calendar, and every briefing that spoke of it';

const STEPS: FigureStep[] = [
  { text: 'the dentist stands in your calendar once' },
  { text: 'you hear of it a week before' },
  { text: 'the day before' },
  { text: 'and on the day itself' },
];

const ENTRY_STEP = 1;

const WARNINGS = [
  { day: 'Friday 5 March', says: 'Dentist in a week, at 14:00' },
  { day: 'Thursday 11 March', says: 'Dentist tomorrow, at 14:00' },
  { day: 'Friday 12 March', says: 'Dentist today, at 14:00' },
];

const BLOCK = { width: 14, height: 48 };
const ENTRY_DROP = 98;

type Places = { calendar: Box; warnings: Box[]; links: Bend[] };

const Entry = ({ box }: { box: Box }) => {
  const x = box.x + CARD_INSET;
  const y = box.y + ENTRY_DROP;
  return (
    <Part steps={[ENTRY_STEP]}>
      <rect x={x} y={y - 16} {...BLOCK} rx='6' className={`fill-ink ${FADE}`} style={at(300)} />
      <FigureText x={x + 28} y={y} delay={300}>
        Dentist
      </FigureText>
      <FigureText x={x + 28} y={y + 23} kind='note' delay={300}>
        Fri 12 March, 14:00 to 15:00
      </FigureText>
    </Part>
  );
};

const drawingOf = ({ calendar, warnings, links }: Places, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    <Card box={calendar} name='Calendar' note='one entry' steps={[ENTRY_STEP]} />
    <Entry box={calendar} />
    {WARNINGS.map(({ day, says }, index) => {
      const [box, link] = [warnings[index], links[index]];
      const step = ENTRY_STEP + 1 + index;
      if (!box || !link) return null;
      return (
        <g key={day}>
          <Card box={box} name={says} note={day} steps={[step]} />
          <Flow {...link} owner='engine' steps={[step]} delay={400} />
        </g>
      );
    })}
  </>
);

const EDGE = 16;
const GAP = 12;
const HIGH = 76;
const WIDE_CARD = 370;
const SIDE = WIDE_WIDTH - EDGE - WIDE_CARD;
const WIDE_HIGH = HIGH * 3 + GAP * 2;
const LANDING = 34;

const widePlaces = (): Places => {
  const warnings = WARNINGS.map((_, index) => ({
    x: EDGE,
    y: EDGE + index * (HIGH + GAP),
    width: WIDE_CARD,
    height: HIGH,
  }));
  const middle = EDGE + WIDE_HIGH / 2;
  return {
    warnings,
    calendar: { x: SIDE, y: middle - 75, width: WIDE_CARD, height: 150 },
    links: warnings.map(({ y }, index) =>
      straight({ x: EDGE + WIDE_CARD + 6, y: y + HIGH / 2 }, { x: SIDE - 8, y: middle + (index - 1) * LANDING }),
    ),
  };
};

const TALL_CALENDAR = 150;
const TALL_LINK = 34;
const TALL_INDENT = 44;
const TRUNK = 24;

const tallPlaces = (): Places => {
  const top = EDGE + TALL_CALENDAR + TALL_LINK;
  const warnings = WARNINGS.map((_, index) => ({
    x: TALL_INDENT,
    y: top + index * (HIGH + GAP),
    width: TALL_WIDTH - TALL_INDENT - 6,
    height: HIGH,
  }));
  return {
    warnings,
    calendar: { x: 6, y: EDGE, width: TALL_WIDTH - 12, height: TALL_CALENDAR },
    links: warnings.map(({ y }, index) => {
      const x = TRUNK - index * 5;
      const middle = y + HIGH / 2;
      return {
        from: { x: TALL_INDENT - 5, y: middle },
        to: { x, y: EDGE + TALL_CALENDAR + 8 },
        via: { x, y: middle },
      };
    }),
  };
};

export const OneAppointment = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: WIDE_HIGH + EDGE * 2,
      drawing: drawingOf(widePlaces(), [
        { at: { x: 720, y: 140 }, r: 250, colour: 'mint' },
        { at: { x: 200, y: 150 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + TALL_CALENDAR + TALL_LINK + WIDE_HIGH,
      drawing: drawingOf(tallPlaces(), [
        { at: { x: 180, y: 100 }, r: 200, colour: 'mint' },
        { at: { x: 200, y: 340 }, r: 200, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

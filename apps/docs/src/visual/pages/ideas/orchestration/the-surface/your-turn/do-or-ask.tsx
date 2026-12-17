import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/calendar/data-model/card';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/calendar/lane-layout';

const LABEL =
  'Do or ask. Four items, and each is one of two kinds. Book an advisor is something to do, with deadline 12 March, and you press Done. The other three ask for your input. Keep the old orders? comes with answers: yes, which is recommended, or no. What is your budget? comes with nothing to choose from, so you write the answer. Is the holiday plan good? comes with the plan to look at, and you press Looks good. Where there is a button, you can write something else too.';

const SUMMARY = 'you do it yourself, or you say something and an agent goes on';

const STEPS: FigureStep[] = [
  { text: 'do: only you can or should do it' },
  { text: 'ask: you give your input, and an agent goes on' },
  { text: 'without answers to choose from, you write' },
  { text: 'and it can bring something to look at' },
];

type Item = { kind: 'do' | 'ask'; name: string; note: string; presses: string[]; shows?: string };

const ITEMS: Item[] = [
  { kind: 'do', name: 'Book an advisor', note: 'move-abroad/, deadline 12 March', presses: ['Done'] },
  { kind: 'ask', name: 'Keep the old orders?', note: 'shop/', presses: ['Yes, recommended', 'No'] },
  { kind: 'ask', name: 'What is your budget?', note: 'move-abroad/', presses: [] },
  {
    kind: 'ask',
    name: 'Is the holiday plan good?',
    note: 'one-offs/',
    presses: ['Looks good'],
    shows: 'holiday-plan.md',
  },
];

const KIND_DROP = 30;
const SHOWS_DROP = 52;
const PRESS = { drop: 72, height: 36, gap: 8 };
const FIELD = { drop: 118, height: 36 };
const TEXT_DROP = 23;
const CARD_HIGH = 172;

const pressBoxes = (box: Box, count: number): Box[] => {
  const room = box.width - CARD_INSET * 2 - PRESS.gap * (count - 1);
  const first = count === 1 ? room : room * 0.7;
  const last = room - first;
  return Array.from({ length: count }, (_, index) => ({
    x: box.x + CARD_INSET + index * (first + PRESS.gap),
    y: box.y + PRESS.drop,
    width: index === 0 ? first : last,
    height: PRESS.height,
  }));
};

const ItemCard = ({ item, box, step }: { item: Item; box: Box; step: number }) => {
  const { kind, name, note, presses, shows } = item;
  const isWritten = presses.length === 0;
  const fieldDrop = isWritten ? PRESS.drop : FIELD.drop;
  const right = box.x + box.width - CARD_INSET;
  const field = {
    x: box.x + CARD_INSET,
    y: box.y + fieldDrop,
    width: box.width - CARD_INSET * 2,
    height: FIELD.drop + FIELD.height - fieldDrop,
  };

  return (
    <Card box={box} name={name} note={note} steps={[step]}>
      <FigureText x={right} y={box.y + KIND_DROP} anchor='end' className='fill-blue' delay={200}>
        {kind}
      </FigureText>
      {shows && (
        <FigureText x={right} y={box.y + SHOWS_DROP} kind='path' anchor='end' delay={300}>
          {shows}
        </FigureText>
      )}
      {pressBoxes(box, presses.length).map((press, index) => {
        const text = presses[index];
        const isUsual = index === 0;
        return (
          <g key={text} className={FADE} style={at(400 + index * 150)}>
            <rect {...press} rx='18' className={isUsual ? 'fill-ink' : 'fill-surface stroke-ink/30'} />
            <FigureText
              x={press.x + press.width / 2}
              y={press.y + TEXT_DROP}
              anchor='middle'
              className={isUsual ? 'fill-surface' : undefined}
            >
              {text}
            </FigureText>
          </g>
        );
      })}
      <g className={FADE} style={at(700)}>
        <rect {...field} rx='10' className='fill-surface stroke-ink/15' />
        <FigureText x={field.x + 12} y={field.y + TEXT_DROP} kind='note'>
          {isWritten ? 'Write your answer' : 'Or write something else'}
        </FigureText>
      </g>
    </Card>
  );
};

const drawingOf = (boxes: Box[], pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {ITEMS.map((item, index) => {
      const box = boxes[index];
      return box && <ItemCard key={item.name} item={item} box={box} step={index + 1} />;
    })}
  </>
);

const EDGE = 16;
const GAP = 12;
const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - GAP) / 2;
const ROW_STEP = CARD_HIGH + GAP;

export const DoOrAsk = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: EDGE * 2 + CARD_HIGH + ROW_STEP,
      drawing: drawingOf(
        ITEMS.map((_, index) => ({
          x: EDGE + (index % 2) * (WIDE_CARD + GAP),
          y: EDGE + Math.floor(index / 2) * ROW_STEP,
          width: WIDE_CARD,
          height: CARD_HIGH,
        })),
        [
          { at: { x: 660, y: 140 }, r: 260, colour: 'mint' },
          { at: { x: 200, y: 240 }, r: 230, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + ITEMS.length * ROW_STEP - GAP,
      drawing: drawingOf(
        ITEMS.map((_, index) => ({ x: 6, y: EDGE + index * ROW_STEP, width: TALL_WIDTH - 12, height: CARD_HIGH })),
        [
          { at: { x: 180, y: 180 }, r: 210, colour: 'mint' },
          { at: { x: 180, y: 560 }, r: 210, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

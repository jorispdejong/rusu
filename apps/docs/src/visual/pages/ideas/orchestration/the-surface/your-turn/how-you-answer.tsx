import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/calendar/data-model/card';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/calendar/lane-layout';

const LABEL =
  'How you answer. Three items. The shop asks you to decide: keep the old orders? You choose yes, which is recommended, or no. Move-abroad asks you to do something: book the movers, with deadline 12 March. You press Done. The one-offs ask you to look at the holiday plan. You press Looks good. Under every item stands the same field, in which you can write something else.';

const SUMMARY = 'one press for the usual answer, and a field for anything else';

const STEPS: FigureStep[] = [
  { text: 'to decide, you choose an answer' },
  { text: 'to do, you press Done' },
  { text: 'to look, you say that it is good' },
];

type Item = { name: string; note: string; presses: string[] };

const ITEMS: Item[] = [
  { name: 'Keep the old orders?', note: 'shop/', presses: ['Yes, recommended', 'No'] },
  { name: 'Book the movers', note: 'move-abroad/, deadline 12 March', presses: ['Done'] },
  { name: 'The holiday plan', note: 'one-offs/', presses: ['Looks good'] },
];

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

const ItemCard = ({ item: { name, note, presses }, box, step }: { item: Item; box: Box; step: number }) => {
  const field = {
    x: box.x + CARD_INSET,
    y: box.y + FIELD.drop,
    width: box.width - CARD_INSET * 2,
    height: FIELD.height,
  };

  return (
    <Card box={box} name={name} note={note} steps={[step]}>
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
          Or write something else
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
const WIDE_CARD = (WIDE_WIDTH - EDGE * 2 - GAP * 2) / ITEMS.length;

export const HowYouAnswer = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: CARD_HIGH + EDGE * 2,
      drawing: drawingOf(
        ITEMS.map((_, index) => ({
          x: EDGE + index * (WIDE_CARD + GAP),
          y: EDGE,
          width: WIDE_CARD,
          height: CARD_HIGH,
        })),
        [
          { at: { x: 660, y: 100 }, r: 250, colour: 'mint' },
          { at: { x: 200, y: 120 }, r: 220, colour: 'cyan' },
        ],
      ),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + ITEMS.length * (CARD_HIGH + GAP) - GAP,
      drawing: drawingOf(
        ITEMS.map((_, index) => ({
          x: 6,
          y: EDGE + index * (CARD_HIGH + GAP),
          width: TALL_WIDTH - 12,
          height: CARD_HIGH,
        })),
        [
          { at: { x: 180, y: 140 }, r: 200, colour: 'mint' },
          { at: { x: 180, y: 420 }, r: 200, colour: 'cyan' },
        ],
      ),
    }}
    isNarrated={false}
  />
);

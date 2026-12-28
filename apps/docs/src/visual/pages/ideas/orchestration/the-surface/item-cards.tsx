import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

export type Item = { name: string; note: string; presses: string[]; shows?: string };

const SHOWS_DROP = 52;
export const PRESS_HIGH = 36;
const PRESS_DROP = 72;
const PRESS_GAP = 8;
const FIELD = { drop: 118, height: 36 };
const TEXT_DROP = 23;
const CARD_HIGH = 172;

interface PressesProps {
  box: Box;
  drop: number;
  presses: string[];
  delay: number;
}

const pressBoxes = (box: Box, drop: number, count: number): Box[] => {
  const room = box.width - CARD_INSET * 2 - PRESS_GAP * (count - 1);
  const first = count === 1 ? room : room * 0.7;
  const last = room - first;
  return Array.from({ length: count }, (_, index) => ({
    x: box.x + CARD_INSET + index * (first + PRESS_GAP),
    y: box.y + drop,
    width: index === 0 ? first : last,
    height: PRESS_HIGH,
  }));
};

export const Presses = ({ box, drop, presses, delay }: PressesProps) =>
  pressBoxes(box, drop, presses.length).map((press, index) => {
    const text = presses[index];
    const isUsual = index === 0;
    return (
      <g key={text} className={FADE} style={at(delay + index * 150)}>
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
  });

const ItemCard = ({ item, box, step }: { item: Item; box: Box; step: number }) => {
  const { name, note, presses, shows } = item;
  const isWritten = presses.length === 0;
  const fieldDrop = isWritten ? PRESS_DROP : FIELD.drop;
  const right = box.x + box.width - CARD_INSET;
  const field = {
    x: box.x + CARD_INSET,
    y: box.y + fieldDrop,
    width: box.width - CARD_INSET * 2,
    height: FIELD.drop + FIELD.height - fieldDrop,
  };

  return (
    <Card box={box} name={name} note={note} steps={[step]}>
      {shows && (
        <FigureText x={right} y={box.y + SHOWS_DROP} kind='path' anchor='end' delay={300}>
          {shows}
        </FigureText>
      )}
      <Presses box={box} drop={PRESS_DROP} presses={presses} delay={400} />
      <g className={FADE} style={at(700)}>
        <rect {...field} rx='10' className='fill-surface stroke-ink/15' />
        <FigureText x={field.x + 12} y={field.y + TEXT_DROP} kind='note'>
          {isWritten ? 'Write your answer' : 'Or write something else'}
        </FigureText>
      </g>
    </Card>
  );
};

const drawingOf = (items: Item[], boxes: Box[], pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {items.map((item, index) => {
      const box = boxes[index];
      return box && <ItemCard key={item.name} item={item} box={box} step={index + 1} />;
    })}
  </>
);

const EDGE = 16;
const GAP = 12;
const ROW_STEP = CARD_HIGH + GAP;

interface ItemCardsProps {
  label: string;
  summary: string;
  steps: FigureStep[];
  items: Item[];
}

export const ItemCards = ({ label, summary, steps, items }: ItemCardsProps) => {
  const wideCard = (WIDE_WIDTH - EDGE * 2 - GAP * (items.length - 1)) / items.length;

  return (
    <Figure
      label={label}
      summary={summary}
      steps={steps}
      wide={{
        width: WIDE_WIDTH,
        height: CARD_HIGH + EDGE * 2,
        drawing: drawingOf(
          items,
          items.map((_, index) => ({
            x: EDGE + index * (wideCard + GAP),
            y: EDGE,
            width: wideCard,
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
        height: EDGE * 2 + items.length * ROW_STEP - GAP,
        drawing: drawingOf(
          items,
          items.map((_, index) => ({ x: 6, y: EDGE + index * ROW_STEP, width: TALL_WIDTH - 12, height: CARD_HIGH })),
          [
            { at: { x: 180, y: 140 }, r: 200, colour: 'mint' },
            { at: { x: 180, y: 420 }, r: 200, colour: 'cyan' },
          ],
        ),
      }}
      isNarrated={false}
    />
  );
};

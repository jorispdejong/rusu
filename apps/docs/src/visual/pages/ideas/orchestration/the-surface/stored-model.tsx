import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { straight } from '@/visual/pages/ideas/orchestration/parts';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/card';
import { type Field, Fields, fieldsHigh } from '@/visual/pages/ideas/orchestration/the-surface/fields';

type Table = { name: string; fields: Field[] };

type Tables = [Table, Table];

type Places = { first: Box; second: Box; answers: Box; line: Bend };

interface StoredModelProps {
  label: string;
  summary: string;
  steps: FigureStep[];
  tables: Tables;
  answers: string[];
}

const DROP = 64;
const ROW = 27;
const FIELD_INSET = 98;
const ANSWER_STEP = 3;

const EDGE = 16;
const GAP = 12;
const LINK = 44;
const WIDE_CARD = 290;
const WIDE_ANSWERS = EDGE + WIDE_CARD * 2 + GAP + LINK;
const ACROSS = { x: 6, width: TALL_WIDTH - 12 };

const widePlaces = (height: number): Places => ({
  first: { x: EDGE, y: EDGE, width: WIDE_CARD, height },
  second: { x: EDGE + WIDE_CARD + GAP, y: EDGE, width: WIDE_CARD, height },
  answers: { x: WIDE_ANSWERS, y: EDGE, width: WIDE_WIDTH - EDGE - WIDE_ANSWERS, height },
  line: straight({ x: WIDE_ANSWERS - LINK + 5, y: EDGE + height / 2 }, { x: WIDE_ANSWERS - 8, y: EDGE + height / 2 }),
});

const tallPlaces = ([first, second]: Tables, answers: string[]): Places => {
  const firstHigh = fieldsHigh(DROP, first.fields.length);
  const secondHigh = fieldsHigh(DROP, second.fields.length);
  const secondTop = EDGE + firstHigh + GAP;
  const answersTop = secondTop + secondHigh + LINK;
  return {
    first: { ...ACROSS, y: EDGE, height: firstHigh },
    second: { ...ACROSS, y: secondTop, height: secondHigh },
    answers: { ...ACROSS, y: answersTop, height: fieldsHigh(DROP, answers.length) },
    line: straight({ x: TALL_WIDTH / 2, y: answersTop - LINK + 5 }, { x: TALL_WIDTH / 2, y: answersTop - 8 }),
  };
};

export const StoredModel = ({ label, summary, steps, tables, answers }: StoredModelProps) => {
  const [first, second] = tables;
  const high = fieldsHigh(DROP, Math.max(first.fields.length, second.fields.length));
  const tall = tallPlaces(tables, answers);

  const drawingOf = (places: Places, pools: PoolSpot[]) => (
    <>
      <Pools pools={pools} />
      <Card box={places.first} name={first.name} steps={[1]}>
        <Fields box={places.first} fields={first.fields} drop={DROP} inset={FIELD_INSET} />
      </Card>
      <Card box={places.second} name={second.name} steps={[2]}>
        <Fields box={places.second} fields={second.fields} drop={DROP} inset={FIELD_INSET} />
      </Card>
      <Flow {...places.line} owner='engine' steps={[ANSWER_STEP]} />
      <Card box={places.answers} name='Worked out' steps={[ANSWER_STEP]} isDerived>
        {answers.map((answer, index) => (
          <FigureText
            key={answer}
            x={places.answers.x + CARD_INSET}
            y={places.answers.y + DROP + index * ROW}
            kind='note'
            delay={600 + index * 110}
          >
            {answer}
          </FigureText>
        ))}
      </Card>
    </>
  );

  return (
    <Figure
      label={label}
      summary={summary}
      steps={steps}
      wide={{
        width: WIDE_WIDTH,
        height: high + EDGE * 2,
        drawing: drawingOf(widePlaces(high), [
          { at: { x: 760, y: 140 }, r: 240, colour: 'mint' },
          { at: { x: 240, y: 120 }, r: 240, colour: 'cyan' },
        ]),
      }}
      tall={{
        width: TALL_WIDTH,
        height: tall.answers.y + tall.answers.height + EDGE,
        drawing: drawingOf(tall, [
          { at: { x: 180, y: 580 }, r: 210, colour: 'mint' },
          { at: { x: 180, y: 160 }, r: 210, colour: 'cyan' },
        ]),
      }}
      isNarrated={false}
    />
  );
};

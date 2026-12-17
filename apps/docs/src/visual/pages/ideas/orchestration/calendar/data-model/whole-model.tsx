import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/calendar/lane-layout';
import { straight } from '@/visual/pages/ideas/orchestration/parts';

import { CARD_INSET, Card } from './card';
import { type Field, Fields, fieldsHigh } from './fields';

const LABEL =
  'The whole model. Two tables. An entry says what it is, whether it is for an agent or only for you, when it starts and ends, whether it takes the whole day, in which time zone, how it repeats and what it is about. One time of an entry is written down when something happened with it: which entry, which time, the new start and end when it is moved, and whether it is cancelled or picked up. From those two the calendar answers four questions: what is due and for whom, when you are busy, what is coming up, and what happened.';

const SUMMARY = 'two things are stored, and they answer the four questions';

const STEPS: FigureStep[] = [
  { text: 'an entry is a reminder or an event' },
  { text: 'one time of it, when something happened with it' },
  { text: 'together they answer the four questions' },
];

const ENTRY: Field[] = [
  { name: 'what', value: 'its name' },
  { name: 'for', value: 'an agent, or only you' },
  { name: 'starts', value: 'a date and a time' },
  { name: 'ends', value: 'only an event' },
  { name: 'whole day', value: 'when it has no time' },
  { name: 'zone', value: 'such as Amsterdam' },
  { name: 'repeats', value: 'such as every day' },
  { name: 'about', value: 'where the to-do stands' },
];

const ONE_TIME: Field[] = [
  { name: 'entry', value: 'which entry' },
  { name: 'time', value: 'which time of it' },
  { name: 'starts', value: 'when it is moved' },
  { name: 'ends', value: 'when that changes' },
  { name: 'cancelled', value: 'this time only' },
  { name: 'picked up', value: 'at what moment' },
];

const QUESTIONS = ['What is due, and for whom?', 'When are you busy?', 'What is coming up?', 'What happened?'];

const DROP = 64;
const ROW = 27;
const ENTRY_INSET = 92;
const TIME_INSET = 92;
const HIGH = fieldsHigh(DROP, ENTRY.length);
const ANSWER_STEP = 3;

type Places = { entry: Box; time: Box; answers: Box; line: Bend };

const drawingOf = ({ entry, time, answers, line }: Places, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    <Card box={entry} name='Entry' steps={[1]}>
      <Fields box={entry} fields={ENTRY} drop={DROP} inset={ENTRY_INSET} />
    </Card>
    <Card box={time} name='One time of it' steps={[2]}>
      <Fields box={time} fields={ONE_TIME} drop={DROP} inset={TIME_INSET} />
    </Card>
    <Flow {...line} owner='engine' steps={[ANSWER_STEP]} />
    <Card box={answers} name='Worked out' steps={[ANSWER_STEP]} isDerived>
      {QUESTIONS.map((question, index) => (
        <FigureText
          key={question}
          x={answers.x + CARD_INSET}
          y={answers.y + DROP + index * ROW}
          kind='note'
          delay={600 + index * 110}
        >
          {question}
        </FigureText>
      ))}
    </Card>
  </>
);

const EDGE = 16;
const GAP = 12;
const LINK = 44;
const WIDE_CARD = 290;
const WIDE_ANSWERS = EDGE + WIDE_CARD * 2 + GAP + LINK;

const WIDE: Places = {
  entry: { x: EDGE, y: EDGE, width: WIDE_CARD, height: HIGH },
  time: { x: EDGE + WIDE_CARD + GAP, y: EDGE, width: WIDE_CARD, height: HIGH },
  answers: { x: WIDE_ANSWERS, y: EDGE, width: WIDE_WIDTH - EDGE - WIDE_ANSWERS, height: HIGH },
  line: straight({ x: WIDE_ANSWERS - LINK + 5, y: EDGE + HIGH / 2 }, { x: WIDE_ANSWERS - 8, y: EDGE + HIGH / 2 }),
};

const ACROSS = { x: 6, width: TALL_WIDTH - 12 };
const TIME_HIGH = fieldsHigh(DROP, ONE_TIME.length);
const TIME_TOP = EDGE + HIGH + GAP;
const ANSWERS_TOP = TIME_TOP + TIME_HIGH + LINK;

const TALL: Places = {
  entry: { ...ACROSS, y: EDGE, height: HIGH },
  time: { ...ACROSS, y: TIME_TOP, height: TIME_HIGH },
  answers: { ...ACROSS, y: ANSWERS_TOP, height: fieldsHigh(DROP, QUESTIONS.length) },
  line: straight({ x: TALL_WIDTH / 2, y: ANSWERS_TOP - LINK + 5 }, { x: TALL_WIDTH / 2, y: ANSWERS_TOP - 8 }),
};

export const WholeModel = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: HIGH + EDGE * 2,
      drawing: drawingOf(WIDE, [
        { at: { x: 760, y: 140 }, r: 240, colour: 'mint' },
        { at: { x: 240, y: 120 }, r: 240, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: TALL.answers.y + TALL.answers.height + EDGE,
      drawing: drawingOf(TALL, [
        { at: { x: 180, y: 580 }, r: 210, colour: 'mint' },
        { at: { x: 180, y: 160 }, r: 210, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

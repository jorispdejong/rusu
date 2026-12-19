import { Mark } from '@/figure/acts/flip';
import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import type { Route } from '@/figure/agent/route';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText, type TextKind } from '@/figure/look/figure-text';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import type { Box, Row } from '@/visual/pages/for-humans/parts';

const LABEL =
  'A question. Agent a7f2 raises a question, and its parts stand one under the other. Its path is _rusu/plans/payments/refunds.md. Its header is Refund limit. Its problem reads: refunds go to store credit, and a large one may need a check. Its question is: does a refund have a limit? It has two options, each a label and a description: no limit, every refund goes through, and a limit per refund, large ones wait for a check. Neither is recommended. multiSelect is false. The answer is empty. The question gets its id, q-7f3a, when it is raised. What the user builds shows the question with its options, and adds Other, which is never stored. The user chooses a limit per refund, and the choice fills the answer.';

const SUMMARY = 'a question has one fixed shape, and its answer is empty until the user gives one';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'writes the path, the header, the problem and the question' },
  { agent: 'a7f2', text: 'writes the options, each a label and a description, and recommends none' },
  { text: 'the question gets its id when it is raised, and its answer is empty' },
  { text: 'what the user builds shows it, and adds Other, which is never stored' },
  { text: 'the user chooses, and the answer holds the chosen option' },
];

const WRITE_STEP = 1;
const OPTIONS_STEP = 2;
const ID_STEP = 3;
const VIEW_STEP = 4;
const ANSWER_STEP = 5;

const WRITER = 'writer';
const WRITER_STOPS = [0, 1, 1, 1, 1];

const ID = 'q-7f3a';
const HEADER = 'Refund limit';
const QUESTION = 'Does a refund have a limit?';
const NO_LIMIT = 'no limit';
const PER_REFUND = 'a limit per refund';
const OTHER = 'Other';

type Line = { text: string; kind: TextKind };

type Field = { key: string; lines: Line[]; step: number };

const fieldsOf = (path: string[], problem: string[]): Field[] => [
  { key: 'path', lines: path.map(text => ({ text, kind: 'mono' })), step: WRITE_STEP },
  { key: 'header', lines: [{ text: HEADER, kind: 'name' }], step: WRITE_STEP },
  { key: 'problem', lines: problem.map(text => ({ text, kind: 'note' })), step: WRITE_STEP },
  { key: 'question', lines: [{ text: QUESTION, kind: 'name' }], step: WRITE_STEP },
  {
    key: 'options',
    lines: [
      { text: NO_LIMIT, kind: 'name' },
      { text: 'every refund goes through', kind: 'note' },
      { text: PER_REFUND, kind: 'name' },
      { text: 'large ones wait for a check', kind: 'note' },
    ],
    step: OPTIONS_STEP,
  },
  { key: 'multiSelect', lines: [{ text: 'false', kind: 'mono' }], step: OPTIONS_STEP },
];

const LINE = 22;
const FIELD_GAP = 12;
const FIRST_FIELD = 82;
const CARD_FOOT = 34;
const SLOT_HEIGHT = 30;
const STAGGER = 120;

type Layout = {
  width: number;
  height: number;
  card: Row;
  keyInset: number;
  valueInset: number;
  fields: Field[];
  view: Box;
  user: Point;
  writer: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' }>;
};

type PlacedField = Field & { y: number };

const placeFields = (fields: Field[], top: number): PlacedField[] =>
  fields.reduce<PlacedField[]>((placed, field) => {
    const last = placed.at(-1);
    const y = last ? last.y + last.lines.length * LINE + FIELD_GAP : top;
    return [...placed, { ...field, y }];
  }, []);

const idY = (layout: Layout): number => layout.card.y + FIRST_FIELD;

const placedOf = (layout: Layout): PlacedField[] => placeFields(layout.fields, idY(layout) + LINE + FIELD_GAP);

const answerY = (layout: Layout): number => {
  const last = placedOf(layout).at(-1);
  return last ? last.y + last.lines.length * LINE + FIELD_GAP : idY(layout);
};

const slotOf = (layout: Layout): Box => ({
  x: layout.card.x + layout.valueInset - 12,
  y: answerY(layout) - 20,
  width: layout.card.x + layout.card.width - 18 - (layout.card.x + layout.valueInset - 12),
  height: SLOT_HEIGHT,
});

const slotTextOf = (layout: Layout): Point => ({ x: layout.card.x + layout.valueInset, y: answerY(layout) });

const VIEW_ROWS = { header: 74, question: 102, first: 138, second: 168, other: 198 };
const RING_INSET = 32;
const OPTION_INSET = 50;

const viewOptionOf = (layout: Layout, row: number): Point => ({
  x: layout.view.x + OPTION_INSET,
  y: layout.view.y + row,
});

const WIDE: Layout = {
  width: 940,
  height: 470,
  card: { x: 64, y: 16, width: 500 },
  keyInset: 30,
  valueInset: 150,
  fields: fieldsOf(
    ['_rusu/plans/payments/refunds.md'],
    ['Refunds go to store credit, and a large one', 'may need a check.'],
  ),
  view: { x: 600, y: 40, width: 320, height: 226 },
  user: { x: 760, y: 340 },
  writer: {
    from: { x: -40, y: 60 },
    legs: [
      { to: { x: 40, y: 150 }, tag: 'above' },
      { to: { x: 40, y: 300 }, tag: 'below' },
    ],
  },
  pools: [
    { at: { x: 320, y: 230 }, r: 280, colour: 'mint' },
    { at: { x: 760, y: 240 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 860,
  card: { x: 6, y: 14, width: 348 },
  keyInset: 22,
  valueInset: 136,
  fields: fieldsOf(
    ['_rusu/plans/payments/', 'refunds.md'],
    ['Refunds go to store credit,', 'and a large one may need', 'a check.'],
  ),
  view: { x: 20, y: 560, width: 320, height: 226 },
  user: { x: 180, y: 816 },
  writer: {
    from: { x: 400, y: 30 },
    legs: [
      { to: { x: 310, y: 98 }, tag: 'above' },
      { to: { x: 322, y: 334 }, tag: 'left' },
    ],
  },
  pools: [
    { at: { x: 180, y: 260 }, r: 260, colour: 'mint' },
    { at: { x: 180, y: 680 }, r: 220, colour: 'cyan' },
  ],
};

interface FieldRowsProps {
  layout: Layout;
}

const FieldRows = ({ layout }: FieldRowsProps) => {
  const keyX = layout.card.x + layout.keyInset;
  const valueX = layout.card.x + layout.valueInset;

  return (
    <>
      {placedOf(layout).map((field, order) => (
        <Part key={field.key} steps={[field.step]}>
          <FigureText x={keyX} y={field.y} kind='mono' className='fill-ink/50' delay={order * STAGGER}>
            {field.key}
          </FigureText>
          {field.lines.map((line, index) => (
            <FigureText
              key={line.text}
              x={valueX}
              y={field.y + index * LINE}
              kind={line.kind}
              delay={order * STAGGER + (index + 1) * 60}
            >
              {line.text}
            </FigureText>
          ))}
        </Part>
      ))}
    </>
  );
};

interface IdRowProps {
  layout: Layout;
}

const IdRow = ({ layout }: IdRowProps) => {
  const y = idY(layout);
  const valueX = layout.card.x + layout.valueInset;

  return (
    <>
      <Part steps={[WRITE_STEP]}>
        <FigureText x={layout.card.x + layout.keyInset} y={y} kind='mono' className='fill-ink/50'>
          id
        </FigureText>
      </Part>
      <Part steps={[ID_STEP]}>
        <Added step={ID_STEP} box={{ x: valueX - 8, y: y - 18, width: 76, height: 26 }} corner={8}>
          <FigureText x={valueX} y={y} kind='mono' className='fill-coral font-semibold'>
            {ID}
          </FigureText>
        </Added>
      </Part>
    </>
  );
};

interface AnswerProps {
  layout: Layout;
}

const AnswerText = ({ layout }: AnswerProps) => (
  <FigureText {...slotTextOf(layout)} className='fill-ink'>
    {PER_REFUND}
  </FigureText>
);

const AnswerTravels = ({ layout }: AnswerProps) => (
  <Travel from={viewOptionOf(layout, VIEW_ROWS.second)} to={slotTextOf(layout)} delay={500}>
    <AnswerText layout={layout} />
  </Travel>
);

const AnswerRow = ({ layout }: AnswerProps) => (
  <Part steps={[WRITE_STEP]}>
    <FigureText x={layout.card.x + layout.keyInset} y={answerY(layout)} kind='mono' className='fill-ink/50'>
      answer
    </FigureText>
    <rect
      {...slotOf(layout)}
      rx='10'
      fill='none'
      strokeWidth='1.4'
      strokeDasharray={OUTSIDE_DASH}
      className='stroke-ink/40'
    />
    <Part steps={[ANSWER_STEP]}>
      <RestRepeat everyMs={6400}>
        <AnswerTravels layout={layout} />
      </RestRepeat>
    </Part>
  </Part>
);

interface ViewProps {
  layout: Layout;
}

interface ViewOptionProps {
  layout: Layout;
  row: number;
  text: string;
  isChosen: boolean;
}

const ViewOption = ({ layout, row, text, isChosen }: ViewOptionProps) => {
  const ring = { x: layout.view.x + RING_INSET, y: layout.view.y + row - 5 };
  const open = <Mark {...ring} kind='open' />;

  return (
    <>
      {isChosen ? (
        <StepGate from={ANSWER_STEP} otherwise={open}>
          <Mark {...ring} kind='holds' />
        </StepGate>
      ) : (
        open
      )}
      <FigureText {...viewOptionOf(layout, row)}>{text}</FigureText>
    </>
  );
};

const View = ({ layout }: ViewProps) => {
  const { view } = layout;
  const otherRing = { x: view.x + RING_INSET, y: view.y + VIEW_ROWS.other - 5 };

  return (
    <Part steps={[VIEW_STEP]}>
      <Place {...view} name='what the user builds' isOutside delay={100} />
      <FigureText x={view.x + 24} y={view.y + VIEW_ROWS.header} kind='caps' className='fill-ink/60' delay={300}>
        {HEADER}
      </FigureText>
      <FigureText x={view.x + 24} y={view.y + VIEW_ROWS.question} delay={400}>
        {QUESTION}
      </FigureText>
      <ViewOption layout={layout} row={VIEW_ROWS.first} text={NO_LIMIT} isChosen={false} />
      <ViewOption layout={layout} row={VIEW_ROWS.second} text={PER_REFUND} isChosen />
      <Added
        step={VIEW_STEP}
        box={{ x: view.x + 16, y: view.y + VIEW_ROWS.other - 22, width: 110, height: 30 }}
        corner={10}
      >
        <circle
          cx={otherRing.x}
          cy={otherRing.y}
          r='8'
          fill='none'
          strokeWidth='1.6'
          strokeDasharray='3 3'
          className='stroke-ink/40'
        />
        <FigureText {...viewOptionOf(layout, VIEW_ROWS.other)} kind='note'>
          {OTHER}
        </FigureText>
      </Added>
    </Part>
  );
};

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={`${pool.at.x}-${pool.at.y}`} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    <Sheet
      {...layout.card}
      height={answerY(layout) + CARD_FOOT - layout.card.y}
      caps='question'
      owner='agent'
      delay={100}
      steps={[WRITE_STEP]}
    >
      <IdRow layout={layout} />
      <FieldRows layout={layout} />
      <AnswerRow layout={layout} />
    </Sheet>
    <View layout={layout} />
    <User {...layout.user} label='user' delay={200} steps={[VIEW_STEP]} />
    <Actor id={WRITER} route={layout.writer} stepStops={WRITER_STOPS} rest='stay' names={['a7f2']} />
  </>
);

export const AQuestion = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

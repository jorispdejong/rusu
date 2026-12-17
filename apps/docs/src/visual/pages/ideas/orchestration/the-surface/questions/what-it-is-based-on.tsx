import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { type Box, rowIn, straight } from '@/visual/pages/ideas/orchestration/parts';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { PRESS_HIGH, Presses } from '@/visual/pages/ideas/orchestration/the-surface/item-cards';

const LABEL =
  'Open what it is based on. A question comes from move-abroad: move in on 1 June? It says in one line why it is asked: the landlord wants to know before Friday. Below it stand two sources, an email from the landlord and the plan find-a-home.md. You open the email, and see it word for word as it came in: the flat is free from 1 June, can you tell me before Friday? You open the plan, and see it as it is now: the lease of the old home ends on 15 June.';

const SUMMARY = 'the question is short, and everything behind it is one click away';

const STEPS: FigureStep[] = [
  { text: 'a question says in one line why it is asked' },
  { text: 'below it stands what it is based on' },
  { text: 'you open an email, word for word as it came in' },
  { text: 'you open a plan, as it is now' },
];

const QUESTION_STEP = 1;
const SOURCES_STEP = 2;

const WHY_DROP = 86;
const SOURCES_DROP = 106;
const PRESSES_DROP = 212;
const QUESTION_HIGH = PRESSES_DROP + PRESS_HIGH + CARD_INSET;
const LINES_DROP = 86;
const LINE = 22;
const ROW_STEP = 46;

type Source = { row: string; kind: 'file' | 'thing'; name: string; note: string; lines: string[] };

const SOURCES: Source[] = [
  {
    row: 'email from the landlord',
    kind: 'thing',
    name: 'Email from the landlord',
    note: 'as it came in',
    lines: ['The flat is free from 1 June.', 'Can you tell me before Friday?'],
  },
  {
    row: 'find-a-home.md',
    kind: 'file',
    name: 'find-a-home.md',
    note: 'as it is now',
    lines: ['The lease of the old home ends', 'on 15 June.'],
  },
];

const OPEN_HIGH = 126;

type Layout = { width: number; height: number; question: Box; opened: Box[]; flows: Bend[]; pools: PoolSpot[] };

const EDGE = 16;
const WIDE_QUESTION: Box = { x: EDGE, y: EDGE, width: 420, height: QUESTION_HIGH };
const WIDE_OPENED = [EDGE, EDGE + OPEN_HIGH + 14].map(y => ({ x: 560, y, width: 364, height: OPEN_HIGH }));

const rowMiddle = (question: Box, index: number): number =>
  question.y + SOURCES_DROP + index * ROW_STEP + ROW_HEIGHT / 2;

const WIDE: Layout = {
  width: WIDE_WIDTH,
  height: EDGE * 2 + QUESTION_HIGH,
  question: WIDE_QUESTION,
  opened: WIDE_OPENED,
  flows: WIDE_OPENED.map((box, index) =>
    straight(
      { x: WIDE_QUESTION.x + WIDE_QUESTION.width + 8, y: rowMiddle(WIDE_QUESTION, index) },
      { x: box.x - 8, y: box.y + OPEN_HIGH / 2 },
    ),
  ),
  pools: [
    { at: { x: 240, y: 140 }, r: 260, colour: 'mint' },
    { at: { x: 740, y: 150 }, r: 240, colour: 'cyan' },
  ],
};

const TALL_LINK = 44;
const TALL_OPENED = [0, 1].map(index => ({
  x: 6,
  y: EDGE + QUESTION_HIGH + TALL_LINK + index * (OPEN_HIGH + 14),
  width: TALL_WIDTH - 12,
  height: OPEN_HIGH,
}));

const TALL: Layout = {
  width: TALL_WIDTH,
  height: EDGE * 2 + QUESTION_HIGH + TALL_LINK + OPEN_HIGH * 2 + 14,
  question: { x: 6, y: EDGE, width: TALL_WIDTH - 12, height: QUESTION_HIGH },
  opened: TALL_OPENED,
  flows: [
    straight(
      { x: TALL_WIDTH / 2, y: EDGE + QUESTION_HIGH + 6 },
      { x: TALL_WIDTH / 2, y: EDGE + QUESTION_HIGH + TALL_LINK - 8 },
    ),
  ],
  pools: [
    { at: { x: 180, y: 150 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 470 }, r: 220, colour: 'cyan' },
  ],
};

const drawingOf = ({ question, opened, flows, pools }: Layout) => (
  <>
    <Pools pools={pools} />
    <Card box={question} name='Move in on 1 June?' note='move-abroad/' steps={[QUESTION_STEP]}>
      <FigureText x={question.x + CARD_INSET} y={question.y + WHY_DROP} delay={300}>
        The landlord wants to know before Friday.
      </FigureText>
      <Presses box={question} drop={PRESSES_DROP} presses={['Yes, recommended', 'No']} delay={600} />
    </Card>
    {SOURCES.map(({ row, kind, name, note, lines }, index) => {
      const box = opened[index];
      const flow = flows[index];
      const step = SOURCES_STEP + 1 + index;
      return (
        <g key={row}>
          <FolderRow
            {...rowIn(question, SOURCES_DROP + index * ROW_STEP)}
            name={row}
            nameKind={kind}
            owner='project'
            delay={200 + index * 200}
            steps={[SOURCES_STEP]}
          />
          {flow && <Flow {...flow} owner='user' steps={[step]} />}
          {box && (
            <Card box={box} name={name} note={note} steps={[step]} delay={500}>
              {lines.map((line, place) => (
                <FigureText
                  key={line}
                  x={box.x + CARD_INSET}
                  y={box.y + LINES_DROP + place * LINE}
                  delay={700 + place * 150}
                >
                  {line}
                </FigureText>
              ))}
            </Card>
          )}
        </g>
      );
    })}
  </>
);

export const WhatItIsBasedOn = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

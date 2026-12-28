import { Actor } from '@/figure/agent/actor';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import {
  ASSISTANT,
  type Row,
  agentSpot,
  routeThrough,
  stopsFrom,
  straight,
} from '@/visual/pages/ideas/orchestration/parts';
import { PressButton } from '@/visual/pages/ideas/orchestration/press-button';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';
import { PRESS_HIGH, Presses } from '@/visual/pages/ideas/orchestration/the-surface/item-cards';

const LABEL =
  'Three slots. A question comes from move-abroad: move in on 1 June? You can answer yes, which is recommended, or no. Below it are three slots. The slot for files holds the plan find-a-home.md. The slot for attachments holds a screenshot of the email from the landlord. The slot for the background is empty and has a button: ask for it. You press the button. An agent picks that up and writes the background. The situation: the new flat is free from 1 June. The problem: the old lease ends on 15 June, so you pay for two homes for two weeks. Possible ways: move in at once, or ask for 15 June. The question is back with you, and its background is there to open.';

const SUMMARY = 'the background is written only when you ask for it';

const STEPS: FigureStep[] = [
  { text: 'often the question is enough, and you just answer' },
  { text: 'an agent adds the plan, and attaches what stands nowhere else' },
  { text: 'you want to know more, so you ask for the background' },
  { text: 'writes it for you, and the question comes back', agent: ASSISTANT },
];

const QUESTION_STEP = 1;
const SLOTS_STEP = 2;
const ASK_STEP = 3;
const WRITTEN_STEP = 4;

const SLOTS_DROP = 70;
const SLOT_STEP = 46;
const SLOT_INSET = 120;
const LABEL_DROP = 25;
const PRESSES_DROP = SLOTS_DROP + SLOT_STEP * 3 + 10;
const CARD_HIGH = PRESSES_DROP + PRESS_HIGH + CARD_INSET;

const SLOTS = ['Background', 'Files', 'Attachments'];

type Passage = { name: string; lines: string[]; drop: number };

const BACKGROUND: Passage[] = [
  { name: 'The situation', lines: ['The new flat is free from 1 June.'], drop: 64 },
  {
    name: 'The problem',
    lines: ['The old lease ends on 15 June, so you', 'pay for two homes for two weeks.'],
    drop: 122,
  },
  { name: 'Possible ways', lines: ['Move in at once, or ask for 15 June.'], drop: 202 },
];
const LINE = 22;

type Layout = { width: number; height: number; question: Box; background: Box; asks: Bend; pools: PoolSpot[] };

const EDGE = 16;
const TALL_LINK = 48;
const ACROSS = { x: 6, width: TALL_WIDTH - 12, height: CARD_HIGH };

const WIDE: Layout = {
  width: WIDE_WIDTH,
  height: EDGE * 2 + CARD_HIGH,
  question: { x: EDGE, y: EDGE, width: 440, height: CARD_HIGH },
  background: { x: 560, y: EDGE, width: 364, height: CARD_HIGH },
  asks: straight({ x: 464, y: EDGE + SLOTS_DROP + SLOT_STEP / 2 }, { x: 552, y: EDGE + SLOTS_DROP + SLOT_STEP / 2 }),
  pools: [
    { at: { x: 240, y: 140 }, r: 260, colour: 'mint' },
    { at: { x: 740, y: 150 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: TALL_WIDTH,
  height: EDGE * 2 + CARD_HIGH * 2 + TALL_LINK,
  question: { ...ACROSS, y: EDGE },
  background: { ...ACROSS, y: EDGE + CARD_HIGH + TALL_LINK },
  asks: straight(
    { x: TALL_WIDTH / 2, y: EDGE + CARD_HIGH + 6 },
    { x: TALL_WIDTH / 2, y: EDGE + CARD_HIGH + TALL_LINK - 8 },
  ),
  pools: [
    { at: { x: 180, y: 150 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 470 }, r: 220, colour: 'cyan' },
  ],
};

const slotIn = (question: Box, index: number): Row => ({
  x: question.x + CARD_INSET + SLOT_INSET,
  y: question.y + SLOTS_DROP + index * SLOT_STEP,
  width: question.width - CARD_INSET * 2 - SLOT_INSET,
});

const drawingOf = ({ question, background, asks, pools }: Layout) => {
  const empty = slotIn(question, 0);

  return (
    <>
      <Pools pools={pools} />
      <Card box={question} name='Move in on 1 June?' note='move-abroad/' steps={[QUESTION_STEP]}>
        <Presses box={question} drop={PRESSES_DROP} presses={['Yes, recommended', 'No']} delay={400} />
      </Card>
      <Part steps={[SLOTS_STEP]}>
        {SLOTS.map((slot, index) => (
          <FigureText
            key={slot}
            x={question.x + CARD_INSET}
            y={slotIn(question, index).y + LABEL_DROP}
            kind='note'
            delay={index * 150}
          >
            {slot}
          </FigureText>
        ))}
      </Part>
      <Part steps={[SLOTS_STEP, ASK_STEP]} until={WRITTEN_STEP}>
        <PressButton
          x={empty.x}
          y={empty.y + 2}
          width={110}
          text='Ask for it'
          pressedAt={ASK_STEP}
          steps={[SLOTS_STEP, ASK_STEP]}
        />
      </Part>
      <FolderRow {...slotIn(question, 1)} name='find-a-home.md' owner='project' delay={300} steps={[SLOTS_STEP]} />
      <FolderRow {...slotIn(question, 2)} name='landlord.png' owner='user' delay={450} steps={[SLOTS_STEP]} />
      <Flow {...asks} owner='user' delay={500} steps={[ASK_STEP]} />
      <FolderRow {...empty} name='written for you' nameKind='thing' owner='agent' delay={1800} steps={[WRITTEN_STEP]} />
      <Card box={background} name='Background' steps={[WRITTEN_STEP]}>
        {BACKGROUND.map(({ name, lines, drop }, index) => (
          <g key={name}>
            <FigureText x={background.x + CARD_INSET} y={background.y + drop} delay={500 + index * 350}>
              {name}
            </FigureText>
            {lines.map((line, place) => (
              <FigureText
                key={line}
                x={background.x + CARD_INSET}
                y={background.y + drop + (place + 1) * LINE}
                kind='note'
                delay={600 + index * 350 + place * 100}
              >
                {line}
              </FigureText>
            ))}
          </g>
        ))}
      </Card>
      <Actor
        id={ASSISTANT}
        route={routeThrough(asks.from, [agentSpot(background)])}
        stepStops={stopsFrom(STEPS.length, WRITTEN_STEP)}
        rest='stay'
        restStop={0}
        names={[ASSISTANT]}
        delay={0}
      />
    </>
  );
};

export const ThreeSlots = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

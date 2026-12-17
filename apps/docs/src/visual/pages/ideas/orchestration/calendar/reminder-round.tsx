import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { straight } from '@/visual/pages/ideas/orchestration/parts';

import { AgentCard } from './agent-card';
import { CARD_INSET, Card } from './data-model/card';
import { Dot, OpenDot } from './lane';
import { type Box, TALL_WIDTH, WIDE_WIDTH } from './lane-layout';

const LABEL =
  'From reminder to done. On Tuesday at 10:00 the reminder to book the dentist comes due. An agent puts it in Your turn, and in the same moment the calendar marks the reminder as handed over. Another agent looks in the calendar and finds nothing to pick up. In Your turn the item stays until you have booked. You press Done and write Thursday 14:00. An agent takes that and puts the appointment in the calendar, on Thursday from 14:00 to 15:00. The item is gone from Your turn.';

const SUMMARY = 'a reminder is handed over once, and Your turn knows whether it is done';

const STEPS: FigureStep[] = [
  { text: 'a reminder comes due' },
  { text: 'an agent puts it in Your turn, and the calendar marks it' },
  { text: 'so another agent finds nothing to pick up' },
  { text: 'you book it, press Done and say when' },
  { text: 'an agent puts the appointment in the calendar' },
];

const DUE_STEP = 1;
const HAND_STEP = 2;
const SECOND_STEP = 3;
const DONE_STEP = 4;
const BACK_STEP = 5;

const AGENTS = [
  { name: 'An agent', note: 'brings it to you', step: HAND_STEP },
  { name: 'Another agent', note: 'finds nothing due', step: SECOND_STEP },
  { name: 'An agent', note: 'plans what you said', step: BACK_STEP },
];

type Line = { line: Bend; step: number; owner: 'user' | 'agent' | 'engine' };

type Layout = {
  width: number;
  height: number;
  calendar: Box;
  yourTurn: Box;
  agents: Box[];
  item: Box;
  user: Point;
  lines: Line[];
  pools: PoolSpot[];
};

const ROWS_DROP = 92;
const ROW = 84;
const MARK_INSET = 10;
const TEXT_INSET = 34;
const NOTE_DROP = 22;

const CalendarRows = ({ box }: { box: Box }) => {
  const mark = { x: box.x + CARD_INSET + MARK_INSET, y: box.y + ROWS_DROP - 5 };
  const textX = box.x + CARD_INSET + TEXT_INSET;
  const eventY = box.y + ROWS_DROP + ROW;

  return (
    <>
      <Part steps={[DUE_STEP]}>
        <FigureText x={textX} y={box.y + ROWS_DROP} delay={300}>
          Tue 10:00, book dentist
        </FigureText>
      </Part>
      <Part steps={[DUE_STEP]} until={HAND_STEP}>
        <Dot {...mark} delay={300} />
        <FigureText x={textX} y={box.y + ROWS_DROP + NOTE_DROP} kind='note' delay={400}>
          due now
        </FigureText>
      </Part>
      <Part steps={[HAND_STEP]}>
        <OpenDot {...mark} delay={500} />
        <FigureText x={textX} y={box.y + ROWS_DROP + NOTE_DROP} kind='note' delay={500}>
          handed over
        </FigureText>
      </Part>
      <Part steps={[BACK_STEP]}>
        <rect
          x={mark.x - 9}
          y={eventY - 16}
          width='18'
          height='40'
          rx='6'
          className={`fill-ink ${FADE}`}
          style={at(700)}
        />
        <FigureText x={textX} y={eventY} delay={700}>
          Thu 14:00, dentist
        </FigureText>
        <FigureText x={textX} y={eventY + NOTE_DROP} kind='note' delay={700}>
          blocks an hour
        </FigureText>
      </Part>
    </>
  );
};

const FIELD = { drop: 42, height: 34 };
const BUTTON = { width: 74, height: 34 };
const ITEM_INSET = 14;

const Item = ({ box }: { box: Box }) => {
  const field = {
    x: box.x + ITEM_INSET,
    y: box.y + FIELD.drop,
    width: box.width - ITEM_INSET * 2 - BUTTON.width - 8,
    height: FIELD.height,
  };
  const button = { x: field.x + field.width + 8, y: field.y, ...BUTTON };
  const buttonText = { x: button.x + button.width / 2, y: button.y + 22, anchor: 'middle' as const };

  return (
    <>
      <Part steps={[HAND_STEP, SECOND_STEP, DONE_STEP]} until={BACK_STEP}>
        <g className={APPEAR} style={at(700)}>
          <rect {...box} rx='14' className='fill-blue/8' />
          <FigureText x={box.x + ITEM_INSET} y={box.y + 27}>
            Book dentist
          </FigureText>
          <rect {...field} rx='10' className='fill-surface stroke-ink/15' />
          <rect {...button} rx='10' className='fill-surface stroke-ink/30' />
          <FigureText {...buttonText}>Done</FigureText>
        </g>
      </Part>
      <Part steps={[DONE_STEP]} until={BACK_STEP}>
        <FigureText x={field.x + 11} y={field.y + 22} delay={300}>
          Thu 14:00
        </FigureText>
        <rect {...button} rx='10' className={`fill-ink ${FADE}`} style={at(1000)} />
        <FigureText {...buttonText} className='fill-surface' delay={1000}>
          Done
        </FigureText>
      </Part>
      <Part steps={[BACK_STEP]}>
        <FigureText x={box.x} y={box.y + 27} kind='note' delay={500}>
          nothing needs you now
        </FigureText>
      </Part>
    </>
  );
};

const drawingOf = ({ calendar, yourTurn, agents, item, user, lines, pools }: Layout) => (
  <>
    <Pools pools={pools} />
    <Card box={calendar} name='Calendar' note='knows when' steps={[DUE_STEP]} />
    <CalendarRows box={calendar} />
    <Card box={yourTurn} name='Your turn' note='knows whether it is done' steps={[HAND_STEP]} />
    <Item box={item} />
    <User {...user} steps={[DONE_STEP]} />
    {AGENTS.map(({ name, note, step }, index) => {
      const box = agents[index];
      return box && <AgentCard key={step} box={box} name={name} note={note} steps={[step]} />;
    })}
    {lines.map(({ line, step, owner }, index) => (
      <Flow key={index} {...line} owner={owner} steps={[step]} delay={200} />
    ))}
  </>
);

const AGENT_HIGH = 76;

const widePlaces = (): Layout => {
  const high = 264;
  const calendar = { x: 16, y: 16, width: 290, height: high };
  const yourTurn = { x: 646, y: 16, width: 278, height: high };
  const agents = AGENTS.map((_, index) => ({ x: 368, y: 16 + index * 94, width: 216, height: AGENT_HIGH }));
  const middle = (index: number): number => (agents[index]?.y ?? 0) + AGENT_HIGH / 2;
  const [calendarEdge, agentLeft, agentRight, turnEdge] = [306, 368, 584, 646];

  return {
    width: WIDE_WIDTH,
    height: high + 32,
    calendar,
    yourTurn,
    agents,
    item: { x: 662, y: 92, width: 246, height: 90 },
    user: { x: 886, y: 46 },
    lines: [
      {
        line: straight({ x: calendarEdge + 5, y: middle(0) }, { x: agentLeft - 8, y: middle(0) }),
        step: HAND_STEP,
        owner: 'agent',
      },
      {
        line: straight({ x: agentRight + 5, y: middle(0) }, { x: turnEdge - 8, y: middle(0) }),
        step: HAND_STEP,
        owner: 'agent',
      },
      {
        line: straight({ x: agentLeft - 5, y: middle(1) }, { x: calendarEdge + 8, y: middle(1) }),
        step: SECOND_STEP,
        owner: 'engine',
      },
      {
        line: straight({ x: turnEdge - 5, y: middle(2) }, { x: agentRight + 8, y: middle(2) }),
        step: BACK_STEP,
        owner: 'user',
      },
      {
        line: straight({ x: agentLeft - 5, y: middle(2) }, { x: calendarEdge + 8, y: middle(2) }),
        step: BACK_STEP,
        owner: 'agent',
      },
    ],
    pools: [
      { at: { x: 760, y: 150 }, r: 250, colour: 'mint' },
      { at: { x: 180, y: 120 }, r: 230, colour: 'cyan' },
    ],
  };
};

const tallPlaces = (): Layout => {
  const size = { x: 6, width: TALL_WIDTH - 12 };
  const calendar = { ...size, y: 16, height: 218 };
  const agents = AGENTS.map((_, index) => ({ ...size, y: 276 + index * 86, height: AGENT_HIGH }));
  const yourTurn = { ...size, y: 566, height: 186 };
  const [calendarEnd, agentsTop, agentsEnd, turnTop] = [234, 276, 524, 566];
  const down = (x: number, from: number, to: number): Bend => straight({ x, y: from + 5 }, { x, y: to - 7 });
  const up = (x: number, from: number, to: number): Bend => straight({ x, y: from - 5 }, { x, y: to + 7 });

  return {
    width: TALL_WIDTH,
    height: 768,
    calendar,
    yourTurn,
    agents,
    item: { x: 24, y: 644, width: 312, height: 90 },
    user: { x: 316, y: 598 },
    lines: [
      { line: down(110, calendarEnd, agentsTop), step: HAND_STEP, owner: 'agent' },
      { line: down(110, agentsEnd, turnTop), step: HAND_STEP, owner: 'agent' },
      { line: up(180, agentsTop, calendarEnd), step: SECOND_STEP, owner: 'engine' },
      { line: up(250, turnTop, agentsEnd), step: BACK_STEP, owner: 'user' },
      { line: up(250, agentsTop, calendarEnd), step: BACK_STEP, owner: 'agent' },
    ],
    pools: [
      { at: { x: 180, y: 640 }, r: 220, colour: 'mint' },
      { at: { x: 180, y: 130 }, r: 210, colour: 'cyan' },
    ],
  };
};

const WIDE = widePlaces();
const TALL = tallPlaces();

export const ReminderRound = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

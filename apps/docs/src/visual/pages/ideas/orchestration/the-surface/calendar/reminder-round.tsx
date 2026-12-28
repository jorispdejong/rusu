import { Flow } from '@/figure/drawings/flow';
import { Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { CARD_INSET, Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

import { AgentCard } from './agent-card';
import { Dot, OpenDot } from './lane';
import {
  BACK_STEP,
  DONE_STEP,
  DUE_STEP,
  HAND_STEP,
  type Layout,
  SECOND_STEP,
  TALL,
  WIDE,
} from './reminder-round-layout';

const LABEL =
  'From reminder to done. On Tuesday at 10:00 the reminder to book the dentist comes due. An agent puts it in Actions, and the item links to the reminder. So another agent that looks in the calendar finds nothing due. In Actions the item stays until you have booked. You press Done and write Thursday 14:00. An agent takes that and puts the appointment in the calendar, on Thursday from 14:00 to 15:00. The item is gone from Actions.';

const SUMMARY = 'a reminder reaches you once, and Actions knows whether it is done';

const STEPS: FigureStep[] = [
  { text: 'a reminder comes due' },
  { text: 'an agent puts it in Actions' },
  { text: 'so another agent finds nothing due' },
  { text: 'you book it, press Done and say when' },
  { text: 'an agent puts the appointment in the calendar' },
];

const AGENTS = [
  { name: 'An agent', note: 'brings it to you', step: HAND_STEP },
  { name: 'Another agent', note: 'finds nothing due', step: SECOND_STEP },
  { name: 'An agent', note: 'plans what you said', step: BACK_STEP },
];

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
        <OpenDot {...mark} delay={1300} />
        <FigureText x={textX} y={box.y + ROWS_DROP + NOTE_DROP} kind='note' delay={1300}>
          in Actions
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
        <g className={APPEAR} style={at(500)}>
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

const drawingOf = ({ calendar, actions, agents, item, user, lines, pools }: Layout) => (
  <>
    <Pools pools={pools} />
    <Card box={calendar} name='Calendar' note='knows when' steps={[DUE_STEP]} />
    <CalendarRows box={calendar} />
    <Card box={actions} name='Actions' note='knows whether it is done' steps={[HAND_STEP]} />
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

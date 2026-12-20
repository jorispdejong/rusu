import { Mark } from '@/figure/acts/flip';
import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import type { Box } from '@/visual/pages/for-humans/parts';

import {
  ANSWER_LINE,
  AnswerLine,
  Bubble,
  CROSSROAD_STEP,
  Crossroad,
  LOWER_RIGHT,
  ManualRead,
  Manuals,
  Marker,
  NO_LIMIT,
  PER_REFUND,
  PROMPT_STEP,
  Prompt,
  PromptRead,
  QUESTION,
  Refunds,
  STAND,
  TURN_WIDTH,
  USER_AT,
} from './turn-scene';

export const THERE_LABEL =
  'The user is there. The prompt of agent a7f2 reads: work on refunds, and says nothing of the user, so the user is there. a7f2 reads the manual of communication, and then the manual for the user who is there. At refunds.md it meets a crossroad that is not its own: a refund limit? It asks in the chat, with the question and its two directions, no limit and a limit per refund. The user answers in the chat: a limit per refund. a7f2 writes the answer into refunds.md at once.';

export const THERE_SUMMARY =
  'with the user there, the agent asks in the chat and writes the answer into the plan at once';

export const THERE_STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'reads a prompt that says nothing of the user, so the user is there' },
  { agent: 'a7f2', text: 'reads the manual of communication, and the one for the user who is there' },
  { agent: 'a7f2', text: 'meets a crossroad that is not its own: a refund limit?' },
  { agent: 'a7f2', text: 'asks in the chat' },
  { text: 'the user answers in the chat' },
  { agent: 'a7f2', text: 'writes the answer into refunds.md at once' },
];

const ASK_STEP = 4;
const ANSWER_STEP = 5;
const FOLD_STEP = 6;

const ASKER = 'asker';
const ASKER_STOPS = [0, 1, 2, 3, 3, 4];

const ROUTE: Route = {
  from: { x: -30, y: 90 },
  legs: [
    { to: STAND.prompt, tag: 'right' },
    { to: STAND.manuals, via: { x: 196, y: 170 }, tag: 'right' },
    { to: STAND.crossroad, via: { x: 240, y: 240 }, tag: 'right' },
    { to: STAND.right, tag: 'below' },
    { to: STAND.crossroad, tag: 'right' },
  ],
};

const ASKED: Box = { x: 216, y: 214, width: 160, height: 86 };
const ANSWERED: Box = { x: 224, y: 312, width: 152, height: 34 };
const ANSWER_TEXT: Point = { x: ANSWERED.x + 14, y: ANSWERED.y + 22 };
const OPTION_INSET = { ring: 18, text: 32 };
const OPTION_ROWS = { first: 266, second: 290 };
const RING = 5;
const REPEAT_MS = 6400;

interface OptionRowProps {
  y: number;
  text: string;
  isChosen: boolean;
}

const OptionRow = ({ y, text, isChosen }: OptionRowProps) => (
  <>
    <StepGate
      from={ANSWER_STEP}
      otherwise={
        <circle
          cx={ASKED.x + OPTION_INSET.ring}
          cy={y - 5}
          r={RING}
          fill='none'
          strokeWidth='1.4'
          className='stroke-ink/40'
        />
      }
    >
      {isChosen ? (
        <g transform={`translate(${ASKED.x + OPTION_INSET.ring} ${y - 5}) scale(0.7)`}>
          <Mark x={0} y={0} kind='holds' />
        </g>
      ) : (
        <circle
          cx={ASKED.x + OPTION_INSET.ring}
          cy={y - 5}
          r={RING}
          fill='none'
          strokeWidth='1.4'
          className='stroke-ink/25'
        />
      )}
    </StepGate>
    <FigureText x={ASKED.x + OPTION_INSET.text} y={y} kind='note'>
      {text}
    </FigureText>
  </>
);

const UserAnswer = () => (
  <Bubble box={ANSWERED} from='user'>
    <FigureText {...ANSWER_TEXT} kind='note' className='fill-ink'>
      {PER_REFUND}
    </FigureText>
  </Bubble>
);

const UserAnswers = () => (
  <Travel from={USER_AT} to={ANSWERED} delay={300}>
    <UserAnswer />
  </Travel>
);

const Folds = () => (
  <Travel from={ANSWER_TEXT} to={ANSWER_LINE} delay={400}>
    <AnswerLine />
  </Travel>
);

export const ThereDrawing = () => (
  <>
    <Pool cx={TURN_WIDTH / 2} cy={150} r={220} colour='mint' />
    <Pool cx={300} cy={300} r={180} colour='cyan' />
    <Prompt presence='there' />
    <Manuals presence='there' />
    <Refunds>
      <Part steps={[PROMPT_STEP]}>
        <Marker kind='open' />
      </Part>
      <Part steps={[CROSSROAD_STEP, ASK_STEP, ANSWER_STEP]} until={FOLD_STEP}>
        <Crossroad />
      </Part>
      <Part steps={[FOLD_STEP]}>
        <Added
          step={FOLD_STEP}
          box={{ x: ANSWER_LINE.x - 8, y: ANSWER_LINE.y - 18, width: 136, height: 26 }}
          corner={8}
        >
          <StepGate at={[FOLD_STEP]} otherwise={<AnswerLine />}>
            <Folds />
          </StepGate>
        </Added>
      </Part>
    </Refunds>
    <Place {...LOWER_RIGHT} name='chat' isOutside delay={150} steps={[PROMPT_STEP]} />
    <User {...USER_AT} label='user' delay={250} steps={[PROMPT_STEP]} />
    <Part steps={[ASK_STEP]}>
      <Added step={ASK_STEP} box={ASKED} corner={16}>
        <Bubble box={ASKED} from='agent'>
          <FigureText x={ASKED.x + 14} y={ASKED.y + 26}>
            {QUESTION}
          </FigureText>
          <OptionRow y={OPTION_ROWS.first} text={NO_LIMIT} isChosen={false} />
          <OptionRow y={OPTION_ROWS.second} text={PER_REFUND} isChosen />
        </Bubble>
      </Added>
    </Part>
    <Part steps={[ANSWER_STEP]}>
      <RestRepeat everyMs={REPEAT_MS}>
        <UserAnswers />
      </RestRepeat>
    </Part>
    <OnArrival actor={ASKER} stop={0}>
      <PromptRead />
    </OnArrival>
    <OnArrival actor={ASKER} stop={1}>
      <ManualRead presence='there' />
    </OnArrival>
    <Actor id={ASKER} route={ROUTE} stepStops={ASKER_STOPS} rest='stay' names={['a7f2']} />
  </>
);

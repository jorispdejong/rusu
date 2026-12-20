import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Pool } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { User } from '@/figure/drawings/user';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import type { Box } from '@/visual/pages/for-humans/parts';

import {
  ANSWER_LINE,
  AnswerLine,
  CROSSROAD_BOX,
  CROSSROAD_STEP,
  Crossroad,
  LOWER_RIGHT,
  ManualRead,
  Manuals,
  Marker,
  PER_REFUND,
  PROMPT_STEP,
  Prompt,
  PromptRead,
  QUESTION,
  REFUNDS,
  Refunds,
  STAND,
  TURN_WIDTH,
  USER_AT,
} from './turn-scene';

export const AWAY_LABEL =
  'The user is away. The prompt of agent a7f2 reads: work on refunds, the user is away. a7f2 reads the manual of communication, and leaves the one for the user who is there unread. At refunds.md it meets a crossroad that is not its own: a refund limit? It parks the question as q-7f3a, with an empty answer, marks refunds.md blocked and goes on with account.md, which the question does not block. When it suits the user, the user answers the parked question: a limit per refund. A later agent, e41b, picks the work up from the answer, writes it into refunds.md, removes the question, and refunds.md is in progress again.';

export const AWAY_SUMMARY =
  'with the user away, the agent parks the question and goes on with the work it does not block';

export const AWAY_STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'reads a prompt that says the user is away' },
  { agent: 'a7f2', text: 'reads the manual of communication, which says what to do while the user is away' },
  { agent: 'a7f2', text: 'meets a crossroad that is not its own: a refund limit?' },
  { agent: 'a7f2', text: 'parks the question, with an empty answer' },
  { agent: 'a7f2', text: 'marks refunds.md [!], and goes on with account.md' },
  { text: 'the user answers when it suits them' },
  { agent: 'e41b', text: 'picks the work up from the answer, and removes the question' },
];

const PARK_STEP = 4;
const ON_STEP = 5;
const ANSWER_STEP = 6;
const PICKED_STEP = 7;

const ASKER = 'asker';
const LATER = 'later';
const ASKER_STOPS = [0, 1, 2, 3, 4, 4, 4];
const LATER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, ABSENT, 0];

const ACCOUNT = { x: REFUNDS.x, y: 318, width: REFUNDS.width };
const ACCOUNT_STAND: Point = { x: 96, y: 372 };

const ASKER_ROUTE: Route = {
  from: { x: -30, y: 90 },
  legs: [
    { to: STAND.prompt, tag: 'right' },
    { to: STAND.manuals, via: { x: 196, y: 170 }, tag: 'right' },
    { to: STAND.crossroad, via: { x: 240, y: 240 }, tag: 'right' },
    { to: STAND.right, tag: 'below' },
    { to: ACCOUNT_STAND, via: { x: 196, y: 360 }, tag: 'right' },
  ],
};

const LATER_ROUTE: Route = {
  from: { x: 430, y: 420 },
  legs: [{ to: STAND.crossroad, via: { x: 230, y: 420 }, tag: 'right' }],
  exit: { x: 430, y: 150 },
  exitVia: { x: 260, y: 150 },
};

const CARD: Box = { x: 216, y: 196, width: 160, height: 140 };
const CARD_QUESTION: Point = { x: CARD.x + 16, y: CARD.y + 78 };
const SLOT: Box = { x: CARD.x + 14, y: CARD.y + 94, width: CARD.width - 28, height: 30 };
const SLOT_TEXT: Point = { x: SLOT.x + 12, y: SLOT.y + 20 };
const ACCOUNT_CORNER = 12;

const Parked = () => (
  <Sheet {...CARD} name='q-7f3a' owner='agent'>
    <FigureText {...CARD_QUESTION}>{QUESTION}</FigureText>
    <rect {...SLOT} rx='10' fill='none' strokeWidth='1.4' strokeDasharray={OUTSIDE_DASH} className='stroke-ink/40' />
    <StepGate
      from={ANSWER_STEP}
      otherwise={
        <FigureText {...SLOT_TEXT} kind='note' className='fill-ink/35'>
          answer
        </FigureText>
      }
    >
      <StepGate
        at={[ANSWER_STEP]}
        otherwise={
          <FigureText {...SLOT_TEXT} kind='note' className='fill-ink'>
            {PER_REFUND}
          </FigureText>
        }
      >
        <Travel from={USER_AT} to={SLOT_TEXT} delay={500}>
          <FigureText {...SLOT_TEXT} kind='note' className='fill-ink'>
            {PER_REFUND}
          </FigureText>
        </Travel>
      </StepGate>
    </StepGate>
  </Sheet>
);

const Gone = () => (
  <g data-act='' style={{ animation: 'figure-gone 700ms ease-out 1400ms both' }}>
    <g opacity='0.45'>
      <Sheet {...CARD} name='q-7f3a' owner='agent'>
        <line
          x1={CARD.x + 28}
          x2={CARD.x + 96}
          y1={CARD.y + 26}
          y2={CARD.y + 26}
          strokeWidth='1.6'
          className='stroke-ink'
        />
      </Sheet>
    </g>
  </g>
);

export const AwayDrawing = () => (
  <>
    <Pool cx={TURN_WIDTH / 2} cy={150} r={220} colour='mint' />
    <Pool cx={300} cy={300} r={180} colour='cyan' />
    <Prompt presence='away' />
    <Manuals presence='away' />
    <Refunds>
      <StepGate from={ON_STEP} until={PICKED_STEP} otherwise={<Marker kind='open' />}>
        <Added
          step={ON_STEP}
          box={{ x: REFUNDS.x + REFUNDS.width - 50, y: REFUNDS.y + 14, width: 38, height: 24 }}
          corner={8}
        >
          <Marker kind='blocked' />
        </Added>
      </StepGate>
      <Part steps={[CROSSROAD_STEP]} until={PARK_STEP}>
        <Crossroad />
      </Part>
      <Part steps={[PICKED_STEP]}>
        <Added
          step={PICKED_STEP}
          box={{ x: ANSWER_LINE.x - 8, y: ANSWER_LINE.y - 18, width: 136, height: 26 }}
          corner={8}
        >
          <StepGate at={[PICKED_STEP]} otherwise={<AnswerLine />}>
            <Travel from={SLOT_TEXT} to={ANSWER_LINE} delay={300}>
              <AnswerLine />
            </Travel>
          </StepGate>
        </Added>
      </Part>
    </Refunds>
    <FolderRow {...ACCOUNT} name='account.md' owner='project' delay={300} steps={[PROMPT_STEP]} />
    <OwnerOutline {...LOWER_RIGHT} owner='agent' label='parked' delay={150} steps={[PROMPT_STEP]} />
    <Part steps={[PARK_STEP, ON_STEP, ANSWER_STEP]} until={PICKED_STEP}>
      <Added step={PARK_STEP} box={CARD} corner={20}>
        <StepGate at={[PARK_STEP]} otherwise={<Parked />}>
          <Travel from={CROSSROAD_BOX} to={CARD} delay={200}>
            <Parked />
          </Travel>
        </StepGate>
      </Added>
    </Part>
    <Part steps={[PICKED_STEP]} until={PICKED_STEP + 1}>
      <Gone />
    </Part>
    <User {...USER_AT} label='user' delay={100} steps={[ANSWER_STEP]} />
    <OnArrival actor={ASKER} stop={0}>
      <PromptRead />
    </OnArrival>
    <OnArrival actor={ASKER} stop={1}>
      <ManualRead presence='away' />
    </OnArrival>
    <OnArrival actor={ASKER} stop={4}>
      <Flash {...ACCOUNT} height={ROW_HEIGHT} corner={ACCOUNT_CORNER} />
    </OnArrival>
    <Actor id={ASKER} route={ASKER_ROUTE} stepStops={ASKER_STOPS} rest='stay' names={['a7f2']} />
    <Actor id={LATER} route={LATER_ROUTE} stepStops={LATER_STOPS} names={['e41b', '9b05', 'c2d7']} />
  </>
);

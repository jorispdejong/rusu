import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import type { Route } from '@/figure/agent/route';
import { Place } from '@/figure/drawings/place';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Part } from '@/figure/player/part';
import { RestRepeat } from '@/figure/player/rest-loop';

import { ANSWER_TEXT, AnswerBubble, AskedBubble } from './chat-bubbles';
import { AnswerInRefunds, Crossroad, ManualRead, Manuals, Marker, Prompt, PromptRead, Refunds } from './turn-parts';
import { CROSSROAD_STEP, LOWER_RIGHT, PROMPT_STEP, STAND, TURN_WIDTH, USER_AT } from './turn-scene';
import { ANSWER_STEP, ASK_STEP, FOLD_STEP } from './user-is-there-story';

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

const REPEAT_MS = 6400;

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
      <AnswerInRefunds from={ANSWER_TEXT} step={FOLD_STEP} delay={400} />
    </Refunds>
    <Place {...LOWER_RIGHT} name='chat' isOutside delay={150} steps={[PROMPT_STEP]} />
    <User {...USER_AT} label='user' delay={250} steps={[PROMPT_STEP]} />
    <Part steps={[ASK_STEP]}>
      <AskedBubble />
    </Part>
    <Part steps={[ANSWER_STEP]}>
      <RestRepeat everyMs={REPEAT_MS}>
        <AnswerBubble />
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

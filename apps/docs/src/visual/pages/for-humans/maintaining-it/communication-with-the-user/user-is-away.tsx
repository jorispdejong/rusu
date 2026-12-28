import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash } from '@/figure/drawings/effects';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { Pool } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';

import { ParkedQuestion, SLOT_TEXT } from './parked-question';
import { AnswerInRefunds, Crossroad, ManualRead, Manuals, Marker, Prompt, PromptRead, Refunds } from './turn-parts';
import { CROSSROAD_STEP, LOWER_RIGHT, PROMPT_STEP, REFUNDS, STAND, TURN_WIDTH, USER_AT } from './turn-scene';
import { ANSWER_STEP, ON_STEP, PARK_STEP, PICKED_STEP } from './user-is-away-story';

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

const ACCOUNT_CORNER = 12;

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
      <AnswerInRefunds from={SLOT_TEXT} step={PICKED_STEP} delay={300} />
    </Refunds>
    <FolderRow {...ACCOUNT} name='account.md' owner='project' delay={300} steps={[PROMPT_STEP]} />
    <OwnerOutline {...LOWER_RIGHT} owner='agent' label='parked' delay={150} steps={[PROMPT_STEP]} />
    <ParkedQuestion />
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

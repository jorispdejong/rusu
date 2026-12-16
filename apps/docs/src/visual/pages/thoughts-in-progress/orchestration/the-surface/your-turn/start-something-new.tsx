import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { Choice } from '@/figure/drawings/choice';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import {
  ASSISTANT,
  type Box,
  USER_LABEL,
  agentSpot,
  routeInto,
  routeThrough,
  rowIn,
  stopsFrom,
  straight,
} from '@/visual/pages/thoughts-in-progress/orchestration/parts';
import { PressButton } from '@/visual/pages/thoughts-in-progress/orchestration/press-button';

const LABEL =
  'You start something new. The user presses New in the list called your turn, and writes: switch databases? The item moves to orchestration, whose turn it is now, so the list of the user is empty. Orchestration starts an agent in the shop, which works it out in the plan switch-databases.md. The item comes back to the user, with yes recommended. The user answers yes. The plan in the shop is settled, and the item is gone.';

const SUMMARY = 'an item goes back and forth, and stands in your list only while it is your turn';

const WORKER = '3c9e';

const STEPS: FigureStep[] = [
  { text: 'you press New, and write what is on your mind' },
  { text: 'now it is the turn of orchestration, and your list is empty' },
  { text: 'works it out in the project it belongs to', agent: WORKER },
  { text: 'it is your turn again, with what is recommended' },
  { text: 'your answer settles the plan, and the item is gone' },
];

const NEW_STEP = 1;
const THEIR_STEP = 2;
const WORK_STEP = 3;
const BACK_STEP = 4;
const SETTLED_STEP = 5;

const FIRST_ROW = 60;
const ITEM = 'switch databases?';
const PLAN = 'switch-databases.md';
const BUTTON_WIDTH = 70;

type Layout = {
  width: number;
  height: number;
  user: Point;
  list: Box;
  orchestration: Box;
  shop: Box;
  hands: Bend;
  returns: Bend;
  starts: Bend;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 218,
  user: { x: 46, y: 98 },
  list: { x: 94, y: 16, width: 270, height: 180 },
  orchestration: { x: 418, y: 16, width: 200, height: 180 },
  shop: { x: 670, y: 16, width: 262, height: 180 },
  hands: straight({ x: 370, y: 80 }, { x: 412, y: 80 }),
  returns: straight({ x: 412, y: 134 }, { x: 370, y: 134 }),
  starts: straight({ x: 624, y: 96 }, { x: 664, y: 96 }),
  pools: [
    { at: { x: 240, y: 110 }, r: 250, colour: 'mint' },
    { at: { x: 760, y: 130 }, r: 230, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 664,
  user: { x: 180, y: 34 },
  list: { x: 6, y: 96, width: 348, height: 170 },
  orchestration: { x: 6, y: 330, width: 348, height: 124 },
  shop: { x: 6, y: 518, width: 348, height: 124 },
  hands: straight({ x: 160, y: 274 }, { x: 160, y: 322 }),
  returns: straight({ x: 200, y: 322 }, { x: 200, y: 274 }),
  starts: straight({ x: 180, y: 462 }, { x: 180, y: 510 }),
  pools: [
    { at: { x: 180, y: 180 }, r: 230, colour: 'mint' },
    { at: { x: 180, y: 540 }, r: 220, colour: 'cyan' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { list, orchestration, shop } = layout;
  const mine = rowIn(list, FIRST_ROW);
  const theirs = rowIn(orchestration, FIRST_ROW);
  const plan = rowIn(shop, FIRST_ROW);
  const asked = <FolderRow {...theirs} name={ITEM} owner='user' nameKind='thing' />;
  const openPlan = <FolderRow {...plan} name={PLAN} owner='project' />;

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...list} name='your turn' steps={[NEW_STEP]} />
      <User {...layout.user} label={USER_LABEL} steps={[NEW_STEP]} />
      <PressButton
        x={list.x + list.width - BUTTON_WIDTH - 16}
        y={list.y + 10}
        width={BUTTON_WIDTH}
        text='New'
        pressedAt={NEW_STEP}
        steps={[NEW_STEP]}
      />
      <Part steps={[NEW_STEP]} until={THEIR_STEP}>
        <Travel from={layout.user} to={mine} delay={900}>
          <FolderRow {...mine} name={ITEM} owner='user' nameKind='thing' />
        </Travel>
      </Part>
      <Place {...orchestration} name='orchestration' steps={[THEIR_STEP]} />
      <Flow {...layout.hands} owner='user' steps={[THEIR_STEP]} />
      <Part steps={[THEIR_STEP, WORK_STEP]} until={BACK_STEP}>
        <StepGate at={[THEIR_STEP]} otherwise={asked}>
          <Travel from={mine} to={theirs} delay={300}>
            {asked}
          </Travel>
        </StepGate>
      </Part>
      <Place {...shop} name='shop/' steps={[WORK_STEP]} />
      <Flow {...layout.starts} owner='agent' steps={[WORK_STEP]} />
      <Part steps={[WORK_STEP, SETTLED_STEP]}>
        <StepGate from={SETTLED_STEP} otherwise={openPlan}>
          <FolderRow {...plan} name={PLAN} owner='project' state='holds' />
        </StepGate>
      </Part>
      <Flow {...layout.returns} owner='agent' steps={[BACK_STEP]} />
      <Part steps={[BACK_STEP]} until={SETTLED_STEP}>
        <Travel from={theirs} to={mine} delay={300}>
          <FolderRow {...mine} name={ITEM} owner='agent' nameKind='thing' note='shop/' />
        </Travel>
        <FigureText x={mine.x + 30} y={mine.y + 67} kind='note' delay={1500}>
          recommended
        </FigureText>
        <Choice x={mine.x + mine.width - 92} y={mine.y + 46} delay={1500} />
      </Part>
      <Actor
        id={ASSISTANT}
        route={routeInto(orchestration)}
        stepStops={stopsFrom(STEPS.length, THEIR_STEP)}
        rest='stay'
        restStop={0}
        delay={0}
      />
      <Actor
        id={WORKER}
        route={routeThrough(agentSpot(orchestration), [agentSpot(shop)])}
        stepStops={stopsFrom(STEPS.length, WORK_STEP)}
        rest='stay'
        restStop={0}
        names={[WORKER]}
        delay={0}
      />
    </>
  );
};

export const StartSomethingNew = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

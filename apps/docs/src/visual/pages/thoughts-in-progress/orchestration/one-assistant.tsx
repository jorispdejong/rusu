import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import {
  ASSISTANT,
  type Box,
  ROW_STEP,
  type Row,
  USER_LABEL,
  routeInto,
  routeThrough,
  rowBelow,
  rowIn,
  stopsFrom,
  straight,
  workSpot,
} from './parts';

const LABEL =
  'One assistant for everything in your life. Things of every size stand side by side: small tasks, such as going to the dentist, renewing a passport and buying a gift, larger ones, such as planning a holiday and finding a place to live, and a big project, a move abroad. Orchestration, one assistant, appears on top of all of them, and its agents go to work on them. The user tells it to set up a shop, and a whole new software project appears with an agent in it. Then orchestration reminds the user of the dentist, tomorrow at 9:00.';

const SUMMARY = 'one assistant for small tasks and big projects, and one place to talk to it';

const STEPS: FigureStep[] = [
  { text: 'your life holds small tasks, bigger plans and big projects' },
  { text: 'one assistant stands on top of all of it' },
  { text: 'its agents take care of the small and the big' },
  { text: 'you ask for a shop, and a whole new project is set up' },
  { text: 'it reminds you of the dentist' },
];

const THINGS_STEP = 1;
const ASSISTANT_STEP = 2;
const AGENTS_STEP = 3;
const ASK_STEP = 4;
const REMIND_STEP = 5;

const FIRST_ROW = 54;

type Thing = { name: string; parts: string[]; agent?: string; isNew?: boolean };

const THINGS: Thing[] = [
  { name: 'go to the dentist', parts: [] },
  { name: 'renew my passport', parts: [] },
  { name: 'buy a gift', parts: [] },
  { name: 'plan a holiday', parts: ['flights'], agent: '3c9e' },
  { name: 'find a place to live', parts: ['areas'], agent: 'b81d' },
  { name: 'move abroad', parts: ['visa', 'work', 'bank account'], agent: 'a7f2' },
  { name: 'shop', parts: ['products', 'checkout', 'shipping'], agent: 'e45a', isNew: true },
];

type Layout = {
  width: number;
  height: number;
  user: Point;
  orchestration: Box;
  asked: Row;
  reminded: Row;
  asks: Bend;
  reminds: Bend;
  boxes: Box[];
  pools: PoolSpot[];
};

const SMALL = 58;
const MEDIUM = 108;
const BIG = 206;

const WIDE: Layout = {
  width: 940,
  height: 460,
  user: { x: 66, y: 66 },
  orchestration: { x: 150, y: 16, width: 782, height: 118 },
  asked: { x: 166, y: 70, width: 366 },
  reminded: { x: 550, y: 70, width: 366 },
  asks: straight({ x: 96, y: 56 }, { x: 142, y: 56 }),
  reminds: straight({ x: 142, y: 80 }, { x: 100, y: 80 }),
  boxes: [
    { x: 8, y: 230, width: 216, height: SMALL },
    { x: 8, y: 304, width: 216, height: SMALL },
    { x: 8, y: 378, width: 216, height: SMALL },
    { x: 240, y: 230, width: 220, height: MEDIUM - 5 },
    { x: 240, y: 349, width: 220, height: MEDIUM - 5 },
    { x: 476, y: 230, width: 220, height: BIG },
    { x: 712, y: 230, width: 220, height: BIG },
  ],
  pools: [
    { at: { x: 560, y: 100 }, r: 280, colour: 'mint' },
    { at: { x: 420, y: 400 }, r: 240, colour: 'cyan' },
  ],
};

const tallBoxes = (): Box[] => {
  const heights = [SMALL, SMALL, SMALL, MEDIUM, MEDIUM, BIG, BIG];
  return heights.map((height, index) => ({
    x: 6,
    y: heights.slice(0, index).reduce((sum, above) => sum + above + 14, 372),
    width: 348,
    height,
  }));
};

const TALL: Layout = {
  width: 360,
  height: 1276,
  user: { x: 180, y: 34 },
  orchestration: { x: 6, y: 132, width: 348, height: 164 },
  asked: { x: 22, y: 182, width: 290 },
  reminded: { x: 48, y: 232, width: 290 },
  asks: straight({ x: 168, y: 88 }, { x: 168, y: 122 }),
  reminds: straight({ x: 192, y: 122 }, { x: 192, y: 88 }),
  boxes: tallBoxes(),
  pools: [
    { at: { x: 180, y: 210 }, r: 240, colour: 'mint' },
    { at: { x: 200, y: 820 }, r: 260, colour: 'cyan' },
  ],
};

interface ThingDrawingProps {
  thing: Thing;
  box: Box;
  order: number;
}

const ThingDrawing = ({ thing, box, order }: ThingDrawingProps) => {
  const steps = [thing.isNew ? ASK_STEP : THINGS_STEP];
  const delay = thing.isNew ? 0 : order * 130;

  return (
    <>
      <Place {...box} name={thing.name} delay={delay} steps={steps} />
      {thing.parts.map((part, index) => (
        <FolderRow
          key={part}
          {...rowBelow(rowIn(box, FIRST_ROW), index)}
          name={part}
          owner='project'
          nameKind='thing'
          delay={delay + 200 + index * 130}
          steps={steps}
        />
      ))}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const placed = THINGS.flatMap((thing, order) => {
    const box = layout.boxes[order];
    return box ? [{ thing, box, order }] : [];
  });
  const { orchestration, user } = layout;
  const door = {
    x: orchestration.x + orchestration.width / 2,
    y: orchestration.y + orchestration.height - ROW_STEP / 2,
  };
  const dentist = layout.boxes[0] ?? orchestration;

  return (
    <>
      <Pools pools={layout.pools} />
      {placed.map(({ thing, box, order }) => (
        <ThingDrawing key={thing.name} thing={thing} box={box} order={order} />
      ))}
      <Place {...orchestration} name='orchestration' steps={[ASSISTANT_STEP]} />
      <User {...user} label={USER_LABEL} steps={[ASSISTANT_STEP]} delay={300} />
      <Flow {...layout.asks} owner='user' steps={[ASK_STEP]} />
      <Part steps={[ASK_STEP]}>
        <Travel from={{ x: user.x, y: user.y }} to={layout.asked} delay={200}>
          <FolderRow {...layout.asked} name='set up a shop for me' owner='user' nameKind='thing' />
        </Travel>
      </Part>
      <Part steps={[REMIND_STEP]}>
        <Travel from={dentist} to={layout.reminded} delay={200}>
          <FolderRow {...layout.reminded} name='dentist, tomorrow at 9:00' owner='agent' nameKind='thing' />
        </Travel>
      </Part>
      <Flow {...layout.reminds} owner='agent' delay={1300} steps={[REMIND_STEP]} />
      {placed.map(({ thing, box, order }) =>
        thing.agent ? (
          <Actor
            key={thing.agent}
            id={thing.agent}
            route={routeThrough(door, [workSpot(rowIn(box, FIRST_ROW))])}
            stepStops={stopsFrom(STEPS.length, thing.isNew ? ASK_STEP : AGENTS_STEP)}
            rest='stay'
            restStop={0}
            delay={order * 100}
          />
        ) : null,
      )}
      <Actor
        id={ASSISTANT}
        route={routeInto(orchestration)}
        stepStops={stopsFrom(STEPS.length, ASSISTANT_STEP)}
        rest='stay'
        restStop={0}
        names={[ASSISTANT]}
        delay={0}
      />
    </>
  );
};

export const OneAssistant = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

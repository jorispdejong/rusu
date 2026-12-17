import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { ABSENT } from '@/figure/agent/route';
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
  type Box,
  type Row,
  USER_LABEL,
  routeThrough,
  rowIn,
  straight,
  workSpot,
} from '@/visual/pages/ideas/orchestration/parts';

const LABEL =
  'Back and forth. The user has two lists, actions and questions. In actions stands: book the movers. In questions stands: keep the old orders? The user answers both. To the first the user says: find me three offers first. To the second: yes, keep them. Both leave the lists of the user and go into the queue. Agents pick them up there, and each stays in the queue while an agent works on it. Then both leave the queue. The question is settled and gone. The action comes back to the list of the user, now with three offers to pick from.';

const SUMMARY = 'it waits either for you or for an agent, and never for both';

const STEPS: FigureStep[] = [
  { text: 'what needs you stands in Actions or in Questions' },
  { text: 'you answer, and it goes into the queue' },
  { text: 'agents pick it up, and it stays there while they work' },
  { text: 'one is settled and gone, and the other comes back to you' },
];

const YOURS_STEP = 1;
const QUEUE_STEP = 2;
const WORK_STEP = 3;
const BACK_STEP = 4;

const FIRST_ROW = 54;
const QUEUE_ROW = 104;
const NOTE_DROP = 60;
const NOTE_INSET = 30;

type Item = { list: string; name: string; project: string; said: string; agent: string; back?: string };

const ITEMS: Item[] = [
  {
    list: 'actions',
    name: 'book the movers',
    project: 'move-abroad/',
    said: 'find me three offers first',
    agent: '3c9e',
    back: 'three offers to pick from',
  },
  { list: 'questions', name: 'keep the old orders?', project: 'shop/', said: 'yes, keep them', agent: 'a7f2' },
];

type Layout = {
  width: number;
  height: number;
  user: Point;
  lists: Box[];
  queue: Box;
  hands: Bend[];
  returns: Bend;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 308,
  user: { x: 46, y: 146 },
  lists: [
    { x: 94, y: 16, width: 362, height: 130 },
    { x: 94, y: 162, width: 362, height: 130 },
  ],
  queue: { x: 560, y: 16, width: 364, height: 276 },
  hands: [straight({ x: 464, y: 66 }, { x: 552, y: 66 }), straight({ x: 464, y: 226 }, { x: 552, y: 226 })],
  returns: straight({ x: 552, y: 110 }, { x: 464, y: 110 }),
  pools: [
    { at: { x: 280, y: 150 }, r: 260, colour: 'mint' },
    { at: { x: 740, y: 160 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 716,
  user: { x: 180, y: 34 },
  lists: [
    { x: 6, y: 96, width: 348, height: 130 },
    { x: 6, y: 238, width: 348, height: 130 },
  ],
  queue: { x: 6, y: 424, width: 348, height: 276 },
  hands: [straight({ x: 150, y: 374 }, { x: 150, y: 416 })],
  returns: straight({ x: 210, y: 416 }, { x: 210, y: 374 }),
  pools: [
    { at: { x: 180, y: 230 }, r: 230, colour: 'mint' },
    { at: { x: 180, y: 560 }, r: 220, colour: 'cyan' },
  ],
};

interface ItemDrawingProps {
  item: Item;
  mine: Row;
  queued: Row;
  order: number;
}

const ItemDrawing = ({ item, mine, queued, order }: ItemDrawingProps) => {
  const inQueue = <FolderRow {...queued} name={item.name} owner='user' nameKind='thing' />;

  return (
    <>
      <Part steps={[YOURS_STEP]} until={QUEUE_STEP}>
        <FolderRow
          {...mine}
          name={item.name}
          owner='agent'
          nameKind='thing'
          note={item.project}
          delay={400 + order * 200}
        />
      </Part>
      <Part steps={[QUEUE_STEP, WORK_STEP]} until={BACK_STEP}>
        <StepGate at={[QUEUE_STEP]} otherwise={inQueue}>
          <Travel from={mine} to={queued} delay={500 + order * 500}>
            {inQueue}
          </Travel>
        </StepGate>
        <FigureText x={queued.x + NOTE_INSET} y={queued.y + NOTE_DROP} kind='note' delay={1700 + order * 500}>
          {item.said}
        </FigureText>
      </Part>
      {item.back && (
        <Part steps={[BACK_STEP]}>
          <Travel from={queued} to={mine} delay={400}>
            <FolderRow {...mine} name={item.name} owner='agent' nameKind='thing' note={item.project} />
          </Travel>
          <FigureText x={mine.x + NOTE_INSET} y={mine.y + NOTE_DROP} kind='note' delay={1600}>
            {item.back}
          </FigureText>
        </Part>
      )}
    </>
  );
};

const drawingOf = ({ user, lists, queue, hands, returns, pools }: Layout) => {
  const first = rowIn(queue, FIRST_ROW);
  const placed = ITEMS.flatMap((item, order) => {
    const list = lists[order];
    return list ? [{ item, list, order, queued: { ...first, y: first.y + order * QUEUE_ROW } }] : [];
  });

  return (
    <>
      <Pools pools={pools} />
      {placed.map(({ item, list, order }) => (
        <Place key={item.list} {...list} name={item.list} delay={order * 160} steps={[YOURS_STEP]} />
      ))}
      <User {...user} label={USER_LABEL} steps={[YOURS_STEP]} />
      <Place {...queue} name='queue' steps={[QUEUE_STEP]} />
      {hands.map((hand, index) => (
        <Flow key={hand.from.y} {...hand} owner='user' delay={200 + index * 500} steps={[QUEUE_STEP]} />
      ))}
      <Flow {...returns} owner='agent' steps={[BACK_STEP]} />
      {placed.map(({ item, list, order, queued }) => (
        <ItemDrawing key={item.name} item={item} mine={rowIn(list, FIRST_ROW)} queued={queued} order={order} />
      ))}
      {placed.map(({ item, order, queued }) => (
        <Actor
          key={item.agent}
          id={item.agent}
          route={routeThrough({ x: queued.x + queued.width / 2, y: queued.y + NOTE_DROP }, [workSpot(queued)])}
          stepStops={[ABSENT, ABSENT, 0, ABSENT]}
          rest='stay'
          restStop={ABSENT}
          names={[item.agent]}
          delay={order * 160}
        />
      ))}
    </>
  );
};

export const BackAndForth = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Owner } from '@/figure/look/owner';
import type { Box } from '@/figure/look/point';
import { straight } from '@/visual/pages/ideas/orchestration/parts';
import { AgentCard } from '@/visual/pages/ideas/orchestration/the-surface/calendar/agent-card';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/canvas-width';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/card';

const LABEL =
  'Who it is for. An entry is for an agent, unless only you can do it. Check the orders is for an agent, and an agent does it. Cancel the gym is for an agent too. It cannot, because the gym wants a signature, so it puts that in Actions. Renew the passport is for you, so no agent tries it first. It goes straight to Actions.';

const SUMMARY = 'for an agent, unless only you can do it';

const STEPS: FigureStep[] = [
  { text: 'an agent does what it can' },
  { text: 'what it cannot do, it passes on to you' },
  { text: 'what only you can do goes straight to you' },
];

type Item = { name: string; note: string; goes: string; then: string; owner: Owner; isYours: boolean };

const ITEMS: Item[] = [
  {
    name: 'Check the orders',
    note: 'for an agent',
    goes: 'An agent does it',
    then: 'and you hear nothing of it',
    owner: 'agent',
    isYours: false,
  },
  {
    name: 'Cancel the gym',
    note: 'for an agent',
    goes: 'Actions',
    then: 'the gym wants your signature',
    owner: 'agent',
    isYours: true,
  },
  {
    name: 'Renew the passport',
    note: 'for you',
    goes: 'Actions',
    then: 'no agent tries it first',
    owner: 'user',
    isYours: true,
  },
];

const USER_INSET = 34;

type Places = { items: Box[]; goes: Box[]; lines: Bend[] };

const Destination = ({ item, box, step }: { item: Item; box: Box; step: number }) => {
  const shared = { box, name: item.goes, note: item.then, steps: [step], delay: 600 };
  if (!item.isYours) return <AgentCard {...shared} />;
  return (
    <>
      <Card {...shared} />
      <User x={box.x + box.width - USER_INSET} y={box.y + box.height / 2} steps={[step]} delay={700} />
    </>
  );
};

const drawingOf = ({ items, goes, lines }: Places, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {ITEMS.map((item, index) => {
      const [box, target, line] = [items[index], goes[index], lines[index]];
      const step = index + 1;
      if (!box || !target || !line) return null;
      return (
        <g key={item.name}>
          <Card box={box} name={item.name} note={item.note} steps={[step]} />
          <Flow {...line} owner={item.owner} steps={[step]} delay={300} />
          <Destination item={item} box={target} step={step} />
        </g>
      );
    })}
  </>
);

const EDGE = 16;
const HIGH = 76;
const GAP = 12;
const WIDE_CARD = 370;

const widePlaces = (): Places => {
  const rows = ITEMS.map((_, index) => EDGE + index * (HIGH + GAP));
  const right = WIDE_WIDTH - EDGE - WIDE_CARD;
  return {
    items: rows.map(y => ({ x: EDGE, y, width: WIDE_CARD, height: HIGH })),
    goes: rows.map(y => ({ x: right, y, width: WIDE_CARD, height: HIGH })),
    lines: rows.map(y => straight({ x: EDGE + WIDE_CARD + 6, y: y + HIGH / 2 }, { x: right - 8, y: y + HIGH / 2 })),
  };
};

const TALL_LINK = 30;
const TALL_PAIR = HIGH * 2 + TALL_LINK + 22;

const tallPlaces = (): Places => {
  const rows = ITEMS.map((_, index) => EDGE + index * TALL_PAIR);
  const across = { x: 6, width: TALL_WIDTH - 12, height: HIGH };
  const middle = TALL_WIDTH / 2;
  return {
    items: rows.map(y => ({ ...across, y })),
    goes: rows.map(y => ({ ...across, y: y + HIGH + TALL_LINK })),
    lines: rows.map(y => straight({ x: middle, y: y + HIGH + 4 }, { x: middle, y: y + HIGH + TALL_LINK - 6 })),
  };
};

export const WhoItIsFor = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{
      width: WIDE_WIDTH,
      height: EDGE * 2 + HIGH * 3 + GAP * 2,
      drawing: drawingOf(widePlaces(), [
        { at: { x: 700, y: 130 }, r: 250, colour: 'mint' },
        { at: { x: 180, y: 120 }, r: 220, colour: 'cyan' },
      ]),
    }}
    tall={{
      width: TALL_WIDTH,
      height: EDGE * 2 + TALL_PAIR * 3 - 22,
      drawing: drawingOf(tallPlaces(), [
        { at: { x: 180, y: 120 }, r: 200, colour: 'mint' },
        { at: { x: 180, y: 440 }, r: 210, colour: 'cyan' },
      ]),
    }}
    isNarrated={false}
  />
);

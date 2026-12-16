import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Owner } from '@/figure/look/owner';
import { straight } from '@/visual/pages/thoughts-in-progress/orchestration/parts';
import { AgentCard } from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/agent-card';
import {
  type Box,
  TALL_WIDTH,
  WIDE_WIDTH,
} from '@/visual/pages/thoughts-in-progress/orchestration/scheduling/lane-layout';

import { Card } from './card';

const LABEL =
  'Who it is for. Every item in the calendar says who it is for. Book the dentist is for you, so it goes to the part of the surface that needs you. Check the database after the upgrade is for your agents, and one of them picks it up. The birthday of Sam is for nobody. It is only good to know, and it takes up no time.';

const SUMMARY = 'what is for you comes to you, and what is for agents is picked up by one';

const STEPS: FigureStep[] = [
  { text: 'what is for you comes to the part that needs you' },
  { text: 'what is for your agents is picked up by one of them' },
  { text: 'what is for nobody is only good to know' },
];

type Item = { name: string; note: string; goes: string; then: string; owner: Owner };

const ITEMS: Item[] = [
  { name: 'Book the dentist', note: 'for you', goes: 'Needs you', then: 'until you tick it off', owner: 'user' },
  {
    name: 'Check the database',
    note: 'for your agents',
    goes: 'An agent picks it up',
    then: 'and no other agent does',
    owner: 'agent',
  },
  { name: 'Birthday of Sam', note: 'for nobody', goes: 'Good to know', then: 'your day stays free', owner: 'engine' },
];

const USER_INSET = 34;

type Places = { items: Box[]; goes: Box[]; lines: Bend[] };

const Destination = ({ item, box, step }: { item: Item; box: Box; step: number }) => {
  const shared = { box, name: item.goes, note: item.then, steps: [step], delay: 600 };
  if (item.owner === 'agent') return <AgentCard {...shared} />;
  return (
    <>
      <Card {...shared} isDerived={item.owner === 'engine'} />
      {item.owner === 'user' && (
        <User x={box.x + box.width - USER_INSET} y={box.y + box.height / 2} steps={[step]} delay={700} />
      )}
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

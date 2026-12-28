import { AgentBody } from '@/figure/agent/agent-body';
import { type Bend, Flow } from '@/figure/drawings/flow';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import { FADE, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { straight } from '@/visual/pages/ideas/orchestration/parts';
import { Bubble, bubbleSize } from '@/visual/pages/ideas/orchestration/the-surface/calendar/agents/talk';
import { Card } from '@/visual/pages/ideas/orchestration/the-surface/calendar/data-model/card';
import { TALL_WIDTH, WIDE_WIDTH } from '@/visual/pages/ideas/orchestration/the-surface/calendar/lane-layout';

import { type Entry, type Example, labelOf } from './example';

const EDGE = 16;
const HIGH = 76;
const GAP = 12;
const LINK = 40;
const ICON_INSET = 30;
const FIRST_DELAY = 500;
const NEXT_DELAY = 500;

type Row = { bubble: Box; cards: Box[]; toCards: Bend; links: Bend[] };

type Layout = { rows: Row[]; width: number; height: number };

const CARDS_LEFT = 372;
const WIDE_CARD = (WIDE_WIDTH - EDGE - CARDS_LEFT - LINK) / 2;

const wideLayout = (examples: Example[]): Layout => ({
  width: WIDE_WIDTH,
  height: EDGE * 2 + examples.length * (HIGH + GAP) - GAP,
  rows: examples.map(({ says, entries }, index) => {
    const y = EDGE + index * (HIGH + GAP);
    const middle = y + HIGH / 2;
    const size = bubbleSize(says);
    const bubble = { x: EDGE, y: middle - size.height / 2, ...size };
    const cards = entries.map((_, place) => ({
      x: CARDS_LEFT + place * (WIDE_CARD + LINK),
      y,
      width: WIDE_CARD,
      height: HIGH,
    }));
    return {
      bubble,
      cards,
      toCards: straight({ x: bubble.x + bubble.width + 8, y: middle }, { x: CARDS_LEFT - 8, y: middle }),
      links: cards.slice(1).map(({ x }) => straight({ x: x - LINK + 6, y: middle }, { x: x - 8, y: middle })),
    };
  }),
});

const TALL_LINK = 30;
const ROW_GAP = 30;

const tallLayout = (examples: Example[]): Layout => {
  const middle = TALL_WIDTH / 2;
  let y = EDGE;
  const rows = examples.map(({ says, entries, isChain }) => {
    const bubble = { x: 6, y, ...bubbleSize(says) };
    const firstTop = y + bubble.height + TALL_LINK;
    const between = isChain ? TALL_LINK : GAP;
    const cards = entries.map((_, place) => ({
      x: 6,
      y: firstTop + place * (HIGH + between),
      width: TALL_WIDTH - 12,
      height: HIGH,
    }));
    y = firstTop + entries.length * (HIGH + between) - between + ROW_GAP;
    const start = bubble.x + bubble.width / 2;
    return {
      bubble,
      cards,
      toCards: straight({ x: start, y: firstTop - TALL_LINK + 5 }, { x: start, y: firstTop - 6 }),
      links: cards
        .slice(1)
        .map(({ y: top }) => straight({ x: middle, y: top - between + 4 }, { x: middle, y: top - 6 })),
    };
  });
  return { rows, width: TALL_WIDTH, height: y - ROW_GAP + EDGE };
};

interface EntryCardProps {
  entry: Entry;
  box: Box;
  step: number;
  delay: number;
}

const EntryCard = ({ entry: { kind, name, note }, box, step, delay }: EntryCardProps) => {
  const icon = { x: box.x + box.width - ICON_INSET, y: box.y + HIGH / 2 };
  return (
    <>
      <Card box={box} name={name} note={note} steps={[step]} delay={delay} isDerived={kind === 'none'} />
      {kind === 'user' && <User {...icon} steps={[step]} delay={delay + 100} />}
      {kind === 'agent' && (
        <Part steps={[step]}>
          <g className={FADE} style={at(delay + 100)}>
            <g transform={`translate(${icon.x} ${icon.y})`}>
              <AgentBody size='agent' />
            </g>
          </g>
        </Part>
      )}
    </>
  );
};

const drawingOf = (examples: Example[], { rows }: Layout, pools: PoolSpot[]) => (
  <>
    <Pools pools={pools} />
    {examples.map(({ says, entries, isChain }, index) => {
      const row = rows[index];
      const step = index + 1;
      if (!row) return null;
      return (
        <g key={says.join()}>
          <Part steps={[step]}>
            <Bubble box={row.bubble} by='user' lines={says} />
          </Part>
          <Flow {...row.toCards} owner='user' steps={[step]} delay={250} />
          {entries.map((entry, place) => {
            const box = row.cards[place];
            const link = row.links[place - 1];
            const delay = FIRST_DELAY + place * NEXT_DELAY;
            return (
              box && (
                <g key={entry.name + entry.note}>
                  {isChain && link && <Flow {...link} owner='agent' steps={[step]} delay={delay - 200} />}
                  <EntryCard entry={entry} box={box} step={step} delay={delay} />
                </g>
              )
            );
          })}
        </g>
      );
    })}
  </>
);

interface BreakdownProps {
  title: string;
  summary: string;
  examples: Example[];
}

export const Breakdown = ({ title, summary, examples }: BreakdownProps) => {
  const wide = wideLayout(examples);
  const tall = tallLayout(examples);
  return (
    <Figure
      label={labelOf(title, examples)}
      summary={summary}
      steps={examples.map(({ shows }) => ({ text: shows }))}
      wide={{
        width: wide.width,
        height: wide.height,
        drawing: drawingOf(examples, wide, [
          { at: { x: 700, y: wide.height * 0.35 }, r: 250, colour: 'mint' },
          { at: { x: 180, y: wide.height * 0.65 }, r: 230, colour: 'cyan' },
        ]),
      }}
      tall={{
        width: tall.width,
        height: tall.height,
        drawing: drawingOf(examples, tall, [
          { at: { x: 180, y: tall.height * 0.25 }, r: 210, colour: 'mint' },
          { at: { x: 180, y: tall.height * 0.7 }, r: 210, colour: 'cyan' },
        ]),
      }}
      isNarrated={false}
    />
  );
};

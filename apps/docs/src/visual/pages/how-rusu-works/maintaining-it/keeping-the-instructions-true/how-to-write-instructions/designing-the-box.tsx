import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { Span } from '@/figure/span';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { BLOCK_HEIGHT, Block } from '@/visual/pages/how-rusu-works/block';
import { type Row, blockBox } from '@/visual/pages/how-rusu-works/parts';

const LABEL =
  'Writing a manual drawn as a stack of flat building blocks, built from the bottom. Six wide blocks are the system design: the reader, who arrives and knowing what; the world, what exists and what always holds; the home of a fact, where each fact lives; who decides, whose call it is; the rule, what a wall needs; and staying true, what keeps it true. On top stands one small block, the prose, how it is said. An agent climbs the stack block by block.';

const SUMMARY = 'writing a manual is designing the box; the wording is the small part';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'asked who arrives, and knowing what' },
  { agent: 'a7f2', text: 'asked what exists, and what always holds' },
  { agent: 'a7f2', text: 'asked where each fact lives' },
  { agent: 'a7f2', text: 'asked whose call each decision is' },
  { agent: 'a7f2', text: 'asked what a wall needs to hold' },
  { agent: 'a7f2', text: 'asked what keeps the manual true' },
  { agent: 'a7f2', text: 'only then asked how it is said' },
];

const PARTS = [
  { name: 'the reader', note: 'who arrives, knowing what?' },
  { name: 'the world', note: 'what exists, what always holds?' },
  { name: 'the home of a fact', note: 'where does each fact live?' },
  { name: 'who decides', note: 'whose call is it?' },
  { name: 'the rule', note: 'what does a wall need?' },
  { name: 'staying true', note: 'what keeps it true?' },
  { name: 'the prose', note: 'how is it said?' },
];

const STEP_STOPS = [0, 1, 2, 3, 4, 5, 6];

const DESIGN_STEPS = PARTS.slice(0, -1).map((_, index) => index + 1);

const CLIMBER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

const PITCH = BLOCK_HEIGHT + 8;

const NOTE_GAP = 24;

const NOTE_BASELINE = 23;

type Caps = { x: number; y: number };

type Bracket = { x: number; top: number; bottom: number; caps?: Caps };

type Layout = {
  width: number;
  height: number;
  blocks: Row[];
  hasNotes: boolean;
  design: Bracket;
  wording: Bracket;
  route: Route;
  tag: 'left' | 'above';
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const stackOf = (x: number, bottom: number, width: number, proseWidth: number, proseRise: number): Row[] => {
  const design = PARTS.slice(0, -1).map((_, index) => ({ x, y: bottom - BLOCK_HEIGHT - index * PITCH, width }));
  const top = design.at(-1)?.y ?? bottom;
  return [...design, { x: x + (width - proseWidth) / 2, y: top - PITCH - proseRise, width: proseWidth }];
};

const middleOf = (block: Row): number => block.y + BLOCK_HEIGHT / 2;

const climb = (blocks: Row[], side: number, swing: number, start: Point, exit: Point): Route => {
  const stops = blocks.map(block => ({ x: side, y: middleOf(block) }));
  return {
    from: start,
    legs: stops.map((to, index) => {
      const from = stops[index - 1] ?? start;
      const sway = index % 2 === 0 ? -swing : swing;
      return { to, via: { x: side + sway, y: (from.y + to.y) / 2 } };
    }),
    exit,
  };
};

const WIDE_BLOCKS = stackOf(210, 400, 300, 150, 34);

const designOf = (blocks: Row[], x: number, caps?: Caps): Bracket => ({
  x,
  top: blocks[PARTS.length - 2]?.y ?? 0,
  bottom: (blocks[0]?.y ?? 0) + BLOCK_HEIGHT,
  caps,
});

const wordingOf = (blocks: Row[], x: number, caps?: Caps): Bracket => {
  const prose = blocks[PARTS.length - 1];
  return { x, top: prose?.y ?? 0, bottom: (prose?.y ?? 0) + BLOCK_HEIGHT, caps };
};

const WIDE: Layout = {
  width: 940,
  height: 420,
  blocks: WIDE_BLOCKS,
  hasNotes: true,
  design: designOf(WIDE_BLOCKS, 820),
  wording: wordingOf(WIDE_BLOCKS, 820),
  route: climb(WIDE_BLOCKS, 182, 22, { x: 182, y: 480 }, { x: 182, y: -40 }),
  tag: 'left',
  pools: [
    { at: { x: 360, y: 260 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 760, y: 120 }, r: 220, colour: 'cyan', strength: 0.5 },
  ],
};

const TALL_BLOCKS = stackOf(70, 404, 236, 124, 34);

const TALL: Layout = {
  width: 360,
  height: 430,
  blocks: TALL_BLOCKS,
  hasNotes: false,
  design: designOf(TALL_BLOCKS, 330, { x: 344, y: (TALL_BLOCKS[PARTS.length - 2]?.y ?? 0) - 12 }),
  wording: wordingOf(TALL_BLOCKS, 330, { x: 344, y: (TALL_BLOCKS[PARTS.length - 1]?.y ?? 0) - 12 }),
  route: climb(TALL_BLOCKS, 36, 16, { x: 36, y: 490 }, { x: 36, y: -40 }),
  tag: 'above',
  pools: [
    { at: { x: 180, y: 250 }, r: 260, colour: 'mint', strength: 1 },
    { at: { x: 220, y: 60 }, r: 140, colour: 'cyan', strength: 0.5 },
  ],
};

interface BracketViewProps {
  bracket: Bracket;
  label: string;
  delay: number;
  steps: number[];
}

const BracketView = ({ bracket, label, delay, steps }: BracketViewProps) => (
  <Part steps={steps}>
    <Span
      x={bracket.x}
      top={bracket.top}
      bottom={bracket.bottom}
      owner='project'
      label={bracket.caps ? undefined : label}
      delay={delay}
    />
    {bracket.caps && (
      <FigureText x={bracket.caps.x} y={bracket.caps.y} kind='caps' anchor='end' className='fill-ink/50' delay={delay}>
        {label}
      </FigureText>
    )}
  </Part>
);

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={pool.strength} />
    ))}
    <BracketView bracket={layout.design} label='system design' delay={400} steps={DESIGN_STEPS} />
    <BracketView bracket={layout.wording} label='wording' delay={400} steps={[PARTS.length]} />
    {layout.blocks.map((block, index) => {
      const part = PARTS[index];
      if (!part) return null;
      return (
        <Part key={part.name} steps={[index + 1]}>
          <Added step={index + 1} box={blockBox(block)} corner={10}>
            <Block {...block} name={part.name} nameKind='thing' owner='project' delay={150} />
          </Added>
          {layout.hasNotes && (
            <FigureText x={block.x + block.width + NOTE_GAP} y={block.y + NOTE_BASELINE} kind='note' delay={250}>
              {part.note}
            </FigureText>
          )}
        </Part>
      );
    })}
    {layout.blocks.map((block, index) => (
      <OnArrival key={`${block.x}-${block.y}`} actor='designer' stop={index}>
        <Ping x={block.x + block.width / 2} y={middleOf(block)} r={block.width / 4} colour='holds' delay={100} />
      </OnArrival>
    ))}
    <Actor id='designer' route={layout.route} stepStops={STEP_STOPS} names={CLIMBER_NAMES} tag={layout.tag} />
  </>
);

export const DesigningTheBox = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);

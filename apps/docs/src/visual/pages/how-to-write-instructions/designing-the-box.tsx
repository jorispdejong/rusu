import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Track } from '@/figure/flow';
import { Layer } from '@/figure/layer';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { type Route, legPaths } from '@/figure/route';
import { Span } from '@/figure/span';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Writing a manual drawn as a stack of plates, built from the bottom. Six large plates are the system design: the reader, who arrives and knowing what; the world, what exists and what always holds; the home of a fact, where each fact lives; who decides, whose call it is; the rule, what a wall needs; and staying true, what keeps it true. On top sits one small plate, the prose, how it is said. An agent climbs the stack plate by plate.';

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

type Plate = { x: number; y: number; width: number; depth: number; skew: number };

type Bracket = { x: number; top: number; bottom: number; caps?: Point };

type Layout = {
  width: number;
  height: number;
  plates: Plate[];
  hasSideLabels: boolean;
  design: Bracket;
  wording: Bracket;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const THICKNESS = 14;

const SIDE_LABEL_X = 204;

const frontOf = (plate: Plate, share: number): Point => ({
  x: plate.x + plate.width * share,
  y: plate.y + plate.depth + THICKNESS / 2,
});

const topOf = (plate: Plate): Point => ({
  x: plate.x + plate.skew / 2 + plate.width / 2,
  y: plate.y + plate.depth / 2,
});

const climb = (start: Point, stops: Point[], swing: number, exit: Point): Route => ({
  from: start,
  legs: stops.map((to, index) => {
    const from = stops[index - 1] ?? start;
    const side = index % 2 === 0 ? 1 : -1;
    return { to, via: { x: (from.x + to.x) / 2 + swing * side, y: (from.y + to.y) / 2 } };
  }),
  exit,
});

const stackOf = (x: number, bottom: number, pitch: number, plate: Omit<Plate, 'x' | 'y'>): Plate[] =>
  PARTS.slice(0, -1).map((_, index) => ({ x, y: bottom - index * pitch, ...plate }));

const WIDE_DESIGN = stackOf(176, 398, 58, { width: 300, depth: 34, skew: 70 });

const WIDE_PROSE: Plate = { x: 251, y: 52, width: 150, depth: 26, skew: 46 };

const WIDE: Layout = {
  width: 940,
  height: 480,
  plates: [...WIDE_DESIGN, WIDE_PROSE],
  hasSideLabels: false,
  design: { x: 140, top: 108, bottom: 446 },
  wording: { x: 216, top: 48, bottom: 92 },
  route: climb({ x: 326, y: 476 }, [...WIDE_DESIGN.map(plate => frontOf(plate, 0.62)), frontOf(WIDE_PROSE, 0.55)], 70, {
    x: 340,
    y: 6,
  }),
  pools: [
    { at: { x: 360, y: 280 }, r: 330, colour: 'mint', strength: 1 },
    { at: { x: 760, y: 120 }, r: 220, colour: 'cyan', strength: 0.5 },
  ],
};

const TALL_DESIGN = stackOf(40, 566, 70, { width: 128, depth: 22, skew: 26 });

const TALL_PROSE: Plate = { x: 64, y: 74, width: 78, depth: 18, skew: 18 };

const TALL: Layout = {
  width: 360,
  height: 640,
  plates: [...TALL_DESIGN, TALL_PROSE],
  hasSideLabels: true,
  design: { x: 22, top: 196, bottom: 610, caps: { x: SIDE_LABEL_X, y: 182 } },
  wording: { x: 22, top: 68, bottom: 112, caps: { x: SIDE_LABEL_X, y: 58 } },
  route: climb({ x: 117, y: 690 }, [...TALL_DESIGN.map(topOf), topOf(TALL_PROSE)], 46, { x: 117, y: -40 }),
  pools: [
    { at: { x: 180, y: 380 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 200, y: 80 }, r: 150, colour: 'cyan', strength: 0.5 },
  ],
};

interface BracketViewProps {
  bracket: Bracket;
  label: string;
  hasSideLabels: boolean;
  delay: number;
}

const BracketView = ({ bracket, label, hasSideLabels, delay }: BracketViewProps) => (
  <>
    <Span
      x={bracket.x}
      top={bracket.top}
      bottom={bracket.bottom}
      owner='project'
      label={hasSideLabels ? undefined : label}
      delay={delay}
    />
    {bracket.caps && (
      <FigureText x={bracket.caps.x} y={bracket.caps.y} kind='caps' className='fill-ink/50' delay={delay}>
        {label}
      </FigureText>
    )}
  </>
);

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} strength={pool.strength} />
    ))}
    <BracketView bracket={layout.design} label='system design' hasSideLabels={layout.hasSideLabels} delay={1000} />
    <BracketView bracket={layout.wording} label='wording' hasSideLabels={layout.hasSideLabels} delay={1200} />
    {layout.plates.map((plate, index) => {
      const part = PARTS[index];
      if (!part) return null;
      const middle = plate.y + plate.depth / 2 + THICKNESS / 2;
      return (
        <Part key={part.name} steps={[index + 1]}>
          <Layer
            {...plate}
            owner='project'
            name={layout.hasSideLabels ? undefined : part.name}
            note={layout.hasSideLabels ? undefined : part.note}
            delay={150}
          />
          {layout.hasSideLabels && (
            <FigureText x={SIDE_LABEL_X} y={middle + 5} kind='name' delay={250}>
              {part.name}
            </FigureText>
          )}
        </Part>
      );
    })}
    {layout.plates.map((plate, index) => (
      <OnArrival key={`${plate.x}-${plate.y}`} actor='designer' stop={index}>
        <Ping {...topOf(plate)} r={plate.width / 3} colour='holds' delay={100} />
      </OnArrival>
    ))}
    <Track
      d={legPaths(layout.route).slice(1).join(' ')}
      owner='agent'
      comets={2}
      periodMs={11000}
      isDashed
      delay={1100}
    />
    <Actor id='designer' route={layout.route} stepStops={STEP_STOPS} names={['a7f2']} />
  </>
);

export const DesigningTheBox = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

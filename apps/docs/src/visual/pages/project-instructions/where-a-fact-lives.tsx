import { useId } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { SoftShadow } from '@/figure/depth';
import { WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow, Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { APPEAR, at } from '@/figure/motion';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route, routeLine } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Who needs a fact decides its one home. On the left, five readers of a fact, each with an example. On the right, the _rusu folder. A fact every session needs, such as committing on main, is written in full in PROJECT.md. A fact one kind of work needs, such as how a test is named, is a convention in the conventions folder. A fact about one part of the project, such as how search works, is in the plan of that part. A fact a script reads, such as the formatter to run, is in project.toml. A fact that holds in every project, such as how a plan is written, is in the engine.';

const SUMMARY = 'a fact has one home, and who needs the fact decides which';

const STEPS: FigureStep[] = [
  { agent: '5d10', text: 'a fact every session needs went into PROJECT.md, in full' },
  { agent: '5d10', text: 'a fact for one kind of work became a convention' },
  { agent: '5d10', text: 'a fact about one part went into the plan of that part' },
  { agent: '5d10', text: 'a fact a script reads went into project.toml' },
  { text: 'a fact that holds in every project is the engine’s' },
];

const STEP_STOPS = [0, 1, 2, 3, ABSENT];

const NAMES = ['5d10', 'b871', '2f4c', 'e09a', '73bd', '91c6'];

type Fact = {
  need: string;
  narrowNeed: string[];
  example: string;
  narrowExample: string[];
  home: string;
  owner: Owner;
  where: string;
};

const FACTS: Fact[] = [
  {
    need: 'every session',
    narrowNeed: ['every session'],
    example: 'commit on main',
    narrowExample: ['commit on main'],
    home: 'PROJECT.md',
    owner: 'project',
    where: 'in full',
  },
  {
    need: 'one kind of work',
    narrowNeed: ['one kind', 'of work'],
    example: 'how a test is named',
    narrowExample: ['how a test', 'is named'],
    home: 'conventions/',
    owner: 'project',
    where: 'behind a line',
  },
  {
    need: 'one part of the project',
    narrowNeed: ['one part of', 'the project'],
    example: 'how search works',
    narrowExample: ['how search works'],
    home: 'plans/',
    owner: 'project',
    where: 'the plan of that part',
  },
  {
    need: 'a script',
    narrowNeed: ['a script'],
    example: 'the formatter to run',
    narrowExample: ['the formatter', 'to run'],
    home: 'project.toml',
    owner: 'project',
    where: 'read by rusu',
  },
  {
    need: 'every project',
    narrowNeed: ['every project'],
    example: 'how a plan is written',
    narrowExample: ['how a plan', 'is written'],
    home: 'docs/',
    owner: 'engine',
    where: 'the engine',
  },
];

const NEED_LINE = 19;
const EXAMPLE_LINE = 18;
const NEED_PAD = 14;
const NEED_NOTE_GAP = 22;
const NEED_INSET = 16;

type Layout = {
  width: number;
  height: number;
  isNarrow: boolean;
  caps: Point;
  needs: { x: number; width: number };
  folder: { x: number; y: number; width: number; height: number };
  rows: { x: number; width: number; first: number; gap: number };
  seam: number;
  bulge: number;
  entry: Point;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength?: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  isNarrow: false,
  caps: { x: 48, y: 44 },
  needs: { x: 40, width: 250 },
  folder: { x: 548, y: 14, width: 372, height: 446 },
  rows: { x: 572, width: 324, first: 80, gap: 74 },
  seam: 548,
  bulge: 26,
  entry: { x: 548, y: -40 },
  pools: [
    { at: { x: 470, y: 250 }, r: 330, colour: 'mint' },
    { at: { x: 734, y: 250 }, r: 240, colour: 'cyan', strength: 0.8 },
    { at: { x: 160, y: 250 }, r: 200, colour: 'blue', strength: 0.35 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 690,
  isNarrow: true,
  caps: { x: 8, y: 24 },
  needs: { x: 2, width: 146 },
  folder: { x: 158, y: 4, width: 200, height: 666 },
  rows: { x: 168, width: 182, first: 92, gap: 122 },
  seam: 158,
  bulge: 8,
  entry: { x: 158, y: -40 },
  pools: [
    { at: { x: 180, y: 320 }, r: 300, colour: 'mint' },
    { at: { x: 270, y: 320 }, r: 200, colour: 'cyan', strength: 0.8 },
  ],
};

const rowY = (layout: Layout, order: number): number => layout.rows.first + order * layout.rows.gap;

const rowMiddle = (layout: Layout, order: number): number => rowY(layout, order) + ROW_HEIGHT / 2;

const needLines = (layout: Layout, fact: Fact): string[] => (layout.isNarrow ? fact.narrowNeed : [fact.need]);

const exampleLines = (layout: Layout, fact: Fact): string[] => (layout.isNarrow ? fact.narrowExample : [fact.example]);

const needHeight = (needs: number, examples: number): number =>
  NEED_PAD * 2 + (needs - 1) * NEED_LINE + NEED_NOTE_GAP + (examples - 1) * EXAMPLE_LINE + 14;

const routeOf = (layout: Layout): Route => {
  const project = FACTS.filter(fact => fact.owner === 'project');
  const legs = project.map((_, order) => {
    const y = rowMiddle(layout, order);
    const before = order === 0 ? layout.entry.y : rowMiddle(layout, order - 1);
    return { to: { x: layout.seam, y }, via: { x: layout.seam - layout.bulge, y: (before + y) / 2 } };
  });
  return { from: layout.entry, legs };
};

interface NeedProps {
  layout: Layout;
  fact: Fact;
  order: number;
}

const Need = ({ layout, fact, order }: NeedProps) => {
  const shadowId = useId();
  const lines = needLines(layout, fact);
  const examples = exampleLines(layout, fact);
  const height = needHeight(lines.length, examples.length);
  const x = layout.needs.x;
  const y = rowMiddle(layout, order) - height / 2;
  const firstBaseline = y + NEED_PAD + 15;
  const exampleBaseline = firstBaseline + (lines.length - 1) * NEED_LINE + NEED_NOTE_GAP;
  const delay = 200 + order * 110;

  return (
    <Part steps={[order + 1]}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={10} blur={12} />
        </defs>
        <rect
          x={x}
          y={y}
          width={layout.needs.width}
          height={height}
          rx='18'
          filter={`url(#${shadowId})`}
          className='fill-surface stroke-ink/6 dark:stroke-ink/12'
        />
        {lines.map((line, index) => (
          <text
            key={line}
            x={x + NEED_INSET}
            y={firstBaseline + index * NEED_LINE}
            className='fill-ink font-text text-[15px] font-semibold'
          >
            {line}
          </text>
        ))}
        {examples.map((line, index) => (
          <text
            key={line}
            x={x + NEED_INSET}
            y={exampleBaseline + index * EXAMPLE_LINE}
            className='fill-ink/60 font-text text-[14px] font-medium'
          >
            {line}
          </text>
        ))}
      </g>
    </Part>
  );
};

const drawingOf = (layout: Layout) => {
  const route = routeOf(layout);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={pool.colour}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <FigureText x={layout.caps.x} y={layout.caps.y} kind='caps' delay={100}>
        who needs it
      </FigureText>
      <Track d={routeLine(route)} owner='agent' comets={2} periodMs={12000} isDashed delay={900} />
      {FACTS.map((fact, order) => (
        <Need key={fact.need} layout={layout} fact={fact} order={order} />
      ))}
      <FolderCard {...layout.folder} name='_rusu/' note={layout.isNarrow ? undefined : 'its home'} delay={150}>
        {FACTS.map((fact, order) => (
          <FolderRow
            key={fact.home}
            x={layout.rows.x}
            y={rowY(layout, order)}
            width={layout.rows.width}
            name={fact.home}
            owner={fact.owner}
            note={layout.isNarrow ? undefined : fact.where}
            state={fact.owner === 'project' ? 'holds' : 'standing'}
            delay={350 + order * 110}
            steps={[order + 1]}
          />
        ))}
      </FolderCard>
      {layout.isNarrow &&
        FACTS.map((fact, order) => (
          <FigureText
            key={fact.where}
            x={layout.rows.x + 6}
            y={rowY(layout, order) + ROW_HEIGHT + 22}
            kind='note'
            delay={500 + order * 110}
          >
            {fact.where}
          </FigureText>
        ))}
      {FACTS.map((fact, order) => (
        <Flow
          key={fact.home}
          from={{ x: layout.needs.x + layout.needs.width + 4, y: rowMiddle(layout, order) }}
          to={{ x: layout.rows.x - 6, y: rowMiddle(layout, order) }}
          via={{ x: (layout.needs.x + layout.needs.width + layout.rows.x) / 2, y: rowMiddle(layout, order) + 10 }}
          owner={fact.owner}
          phase={order * 420}
          delay={800 + order * 120}
          steps={[order + 1]}
        />
      ))}
      {FACTS.filter(fact => fact.owner === 'project').map((fact, order) => (
        <OnArrival key={fact.home} actor='helper' stop={order}>
          <WriteMark
            x={layout.rows.x}
            y={rowY(layout, order)}
            width={layout.rows.width}
            height={ROW_HEIGHT}
            check={{ x: layout.rows.x + layout.rows.width - 20, y: rowMiddle(layout, order) }}
          />
        </OnArrival>
      ))}
      <Actor id='helper' route={route} stepStops={STEP_STOPS} names={NAMES} size='subagent' />
    </>
  );
};

export const WhereAFactLives = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

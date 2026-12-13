import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { type Route, routeLine } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'One repository. An agent arrives cold and enters through AGENTS.md at the root. AGENTS.md sends it to two files in the _rusu folder: PROJECT.md, the rules of this project, and the plans manual of the engine. The manual leads it into the plans, to the cursor where the work stands.';

const SUMMARY = 'every agent finds its way in by the same path';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'arrived cold and entered through AGENTS.md' },
  { agent: 'a7f2', text: 'was sent to PROJECT.md, the rules of this project' },
  { agent: 'a7f2', text: 'was sent to the plans manual of the engine' },
  { agent: 'a7f2', text: 'followed the manual into the plans, to where the work stands' },
];

const STEP_STOPS = [0, 1, 2, 3];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa'];

const CARD_HEIGHT = 44;

type Layout = {
  width: number;
  height: number;
  agents: Point;
  folder: { x: number; y: number; width: number; height: number };
  rows: { x: number; width: number; project: number; manual: number };
  hasRowNotes: boolean;
  plansCaps: Point;
  tree: Plan[];
  route: Route;
  pool: { at: Point; r: number };
};

const treeAt = (x: number, y: number, spread: number, gap: number, isCursorLeft: boolean): Plan[] => {
  const side = isCursorLeft ? -1 : 1;
  return [
    { id: 'root', label: 'README', x, y, state: 'done' },
    { id: 'cli', label: 'cli', x: x - spread, y: y + gap, state: 'done', parent: 'root' },
    { id: 'docs', label: 'docs', x, y: y + gap, state: 'started', parent: 'root' },
    { id: 'engine', label: 'engine', x: x + spread, y: y + gap, state: 'done', parent: 'root' },
    { id: 'site', label: 'site', x: x - (side * spread) / 2, y: y + gap * 2, state: 'done', parent: 'docs' },
    {
      id: 'inside',
      label: 'inside',
      x: x + (side * spread) / 2,
      y: y + gap * 2,
      state: 'open',
      parent: 'docs',
      isCursor: true,
    },
  ];
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  agents: { x: 52, y: 300 },
  folder: { x: 372, y: 14, width: 548, height: 440 },
  rows: { x: 396, width: 500, project: 82, manual: 132 },
  hasRowNotes: true,
  plansCaps: { x: 412, y: 232 },
  tree: treeAt(676, 246, 112, 68, true),
  route: {
    from: { x: -60, y: 420 },
    legs: [
      { to: { x: 202, y: 322 }, via: { x: 100, y: 420 } },
      { to: { x: 350, y: 102 }, via: { x: 316, y: 290 } },
      { to: { x: 350, y: 152 }, via: { x: 330, y: 126 } },
      { to: { x: 552, y: 397 }, via: { x: 398, y: 424 } },
    ],
  },
  pool: { at: { x: 560, y: 250 }, r: 300 },
};

const TALL: Layout = {
  width: 360,
  height: 600,
  agents: { x: 22, y: 40 },
  folder: { x: 14, y: 134, width: 332, height: 446 },
  rows: { x: 30, width: 300, project: 192, manual: 242 },
  hasRowNotes: false,
  plansCaps: { x: 38, y: 328 },
  tree: treeAt(180, 356, 82, 68, false),
  route: {
    from: { x: -40, y: 10 },
    legs: [
      { to: { x: 170, y: 62 }, via: { x: 100, y: 6 } },
      { to: { x: 322, y: 212 }, via: { x: 330, y: 80 } },
      { to: { x: 322, y: 262 }, via: { x: 348, y: 237 } },
      { to: { x: 284, y: 507 }, via: { x: 354, y: 470 } },
    ],
  },
  pool: { at: { x: 180, y: 360 }, r: 280 },
};

const drawingOf = (layout: Layout) => {
  const { rows } = layout;
  const agentsWidth = fileWidth('AGENTS.md');

  return (
    <>
      <Pool cx={layout.pool.at.x} cy={layout.pool.at.y} r={layout.pool.r} colour='mint' />
      <FolderCard {...layout.folder} name='_rusu/'>
        <FolderRow
          x={rows.x}
          y={rows.project}
          width={rows.width}
          name='PROJECT.md'
          owner='project'
          note={layout.hasRowNotes ? 'the rules of this project' : undefined}
          delay={300}
          steps={[2]}
        />
        <FolderRow
          x={rows.x}
          y={rows.manual}
          width={rows.width}
          name='docs/plans/INSTRUCTIONS.md'
          owner='engine'
          note={layout.hasRowNotes ? 'plans manual' : undefined}
          delay={300}
          steps={[3]}
        />
        <Part steps={[4]}>
          <FigureText x={layout.plansCaps.x} y={layout.plansCaps.y} kind='caps' delay={300}>
            plans
          </FigureText>
          <PlanTree plans={layout.tree} delay={400} />
        </Part>
      </FolderCard>
      <FileCard
        x={layout.agents.x}
        y={layout.agents.y}
        name='AGENTS.md'
        owner='engine'
        note='at the root'
        delay={200}
        steps={[1]}
      />
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={layout.agents.x} y={layout.agents.y} width={agentsWidth} height={CARD_HEIGHT} corner={13} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep x={rows.x} y={rows.project} width={rows.width} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <ReadSweep x={rows.x} y={rows.manual} width={rows.width} height={ROW_HEIGHT} />
      </OnArrival>
      <Track d={routeLine(layout.route)} owner='agent' comets={2} periodMs={9000} isDashed delay={700} />
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const FindingTheWay = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

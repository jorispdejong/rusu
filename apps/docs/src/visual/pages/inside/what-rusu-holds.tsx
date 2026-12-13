import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { type Plan, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import type { FigureStep } from '@/figure/step-rail';

import { WorkGoesOn } from './work-goes-on';

const LABEL =
  'The _rusu folder, with its two halves. The instructions say how the work is done: PROJECT.md and the conventions for this project, and docs for the manual of the engine. The plans say what each part of the project is and why. They stand as a tree, and a cursor marks where the work stands. As the work goes on, the plan at the cursor is done, its parent is done with it, and the cursor moves on to what is next.';

const SUMMARY = '_rusu/ holds how the work is done, and what each part is and why';

const STEPS: FigureStep[] = [
  { text: 'the instructions say how the work is done' },
  { text: 'the plans say what each part is, and why' },
];

const ROWS = [
  { name: 'PROJECT.md', owner: 'project', note: 'every session' },
  { name: 'conventions/', owner: 'project', note: 'when they apply' },
  { name: 'docs/', owner: 'engine', note: 'the engine' },
] as const;

const ROW_GAP = 50;
const TREE_DELAY = 700;

type Layout = {
  width: number;
  height: number;
  folder: { x: number; y: number; width: number; height: number };
  instructions: { caps: Point; rows: { x: number; y: number; width: number } };
  plans: { caps: Point };
  tree: Plan[];
  caption: Point;
  divider: { from: Point; to: Point };
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' }>;
};

const treeAt = (x: number, y: number, spread: number, gap: number): Plan[] => [
  { id: 'root', label: 'README', x, y, state: 'started' },
  { id: 'cli', label: 'cli', x: x - spread, y: y + gap, state: 'done', parent: 'root' },
  { id: 'docs', label: 'docs', x, y: y + gap, state: 'started', parent: 'root' },
  { id: 'engine', label: 'engine', x: x + spread, y: y + gap, state: 'open', parent: 'root' },
  { id: 'site', label: 'site', x: x - spread / 2, y: y + gap * 2, state: 'done', parent: 'docs' },
  { id: 'inside', label: 'inside', x: x + spread / 2, y: y + gap * 2, state: 'open', parent: 'docs' },
];

const WIDE: Layout = {
  width: 940,
  height: 450,
  folder: { x: 96, y: 22, width: 748, height: 404 },
  instructions: { caps: { x: 132, y: 112 }, rows: { x: 128, y: 154, width: 316 } },
  plans: { caps: { x: 516, y: 112 } },
  tree: treeAt(668, 162, 88, 74),
  caption: { x: 668, y: 392 },
  divider: { from: { x: 480, y: 96 }, to: { x: 480, y: 392 } },
  pools: [
    { at: { x: 300, y: 260 }, r: 300, colour: 'mint' },
    { at: { x: 668, y: 240 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 690,
  folder: { x: 6, y: 10, width: 348, height: 664 },
  instructions: { caps: { x: 30, y: 96 }, rows: { x: 24, y: 134, width: 312 } },
  plans: { caps: { x: 30, y: 352 } },
  tree: treeAt(180, 388, 80, 70),
  caption: { x: 180, y: 640 },
  divider: { from: { x: 30, y: 312 }, to: { x: 330, y: 312 } },
  pools: [
    { at: { x: 180, y: 200 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 500 }, r: 200, colour: 'cyan' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { instructions, plans } = layout;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <FolderCard {...layout.folder} name='_rusu/'>
        <line
          x1={layout.divider.from.x}
          y1={layout.divider.from.y}
          x2={layout.divider.to.x}
          y2={layout.divider.to.y}
          className='stroke-ink/8'
          strokeWidth='1.5'
        />
        <Part steps={[1]}>
          <FigureText x={instructions.caps.x} y={instructions.caps.y} kind='caps' delay={300}>
            instructions
          </FigureText>
          <FigureText x={instructions.caps.x} y={instructions.caps.y + 22} kind='note' delay={300}>
            how the work is done
          </FigureText>
          {ROWS.map((row, order) => (
            <FolderRow
              key={row.name}
              x={instructions.rows.x}
              y={instructions.rows.y + order * ROW_GAP}
              width={instructions.rows.width}
              name={row.name}
              owner={row.owner}
              note={row.note}
              delay={400 + order * 90}
            />
          ))}
        </Part>
        <Part steps={[2]}>
          <FigureText x={plans.caps.x} y={plans.caps.y} kind='caps' delay={500}>
            plans
          </FigureText>
          <FigureText x={plans.caps.x} y={plans.caps.y + 22} kind='note' delay={500}>
            what each part is, and why
          </FigureText>
          <PlanTree plans={layout.tree} delay={TREE_DELAY} />
          <FigureText x={layout.caption.x} y={layout.caption.y} kind='note' anchor='middle' delay={1300}>
            the cursor marks where the work stands
          </FigureText>
          <WorkGoesOn
            tree={layout.tree}
            rows={{
              ...instructions.rows,
              height: ROW_GAP * (ROWS.length - 1) + ROW_HEIGHT,
            }}
            delay={TREE_DELAY + 700}
          />
        </Part>
      </FolderCard>
    </>
  );
};

export const WhatRusuHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

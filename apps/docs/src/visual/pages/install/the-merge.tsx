import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import type { TagSide } from '@/figure/name-tag';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';

import { DiffBadge } from './diff-badge';
import { type Gate, MergeWalls, type WallLabel } from './merge-walls';

const LABEL =
  'The merge, drawn as a box. Its walls always hold: the best possible engine comes first, a clear preference of the user is kept, an edit lands everywhere it reaches, and the merged text keeps no trace of the merge. Inside the walls an agent carries the project’s edits into merged. An edit that holds beside the change of the source merges easily, and the agent makes it alone. A clear preference is kept by its intent. An edit the agent cannot place is a conflict. Then the agent asks the user one fixed question, word for word, through a gate in the wall: resolve the conflicts automatically, or review each one.';

const SUMMARY = 'the agent merges freely inside the walls; a conflict goes to the user';

const STEPS: FigureStep[] = [
  { text: 'the walls hold, whatever the merge' },
  { agent: 'a7f2', text: 'merged an edit that holds beside the change of the source' },
  { agent: 'a7f2', text: 'kept a clear preference of the user, by its intent' },
  { agent: 'a7f2', text: 'met an edit it could not place: a conflict' },
  { agent: 'a7f2', text: 'asked the one fixed question, word for word' },
  { text: 'the user chose: resolve automatically, or review each conflict' },
  { agent: 'a7f2', text: 'landed the answer in merged/, with no trace of the merge' },
];

const STEP_STOPS = [-1, 1, 3, 4, 5, 5, 6];

const NAMES = ['a7f2'];

const EDITS = [
  { name: 'INSTRUCTIONS.md', note: 'merges easily', steps: [2] },
  { name: 'UPGRADE.md', note: 'a clear preference', steps: [3] },
  { name: 'CLOSE_OUT.md', note: 'a conflict', steps: [4] },
] as const;

const ROW_STEPS = [[2], [3], [7]];

const WRITES = [
  { stop: 1, row: 0 },
  { stop: 3, row: 1 },
  { stop: 6, row: 2 },
];

type Box = { x: number; y: number; width: number; height: number };

type Arc = { from: Point; to: Point; via?: Point };

type Layout = {
  width: number;
  height: number;
  box: Box;
  gate: Gate;
  gatePoint: Point;
  walls: WallLabel[];
  editCaps: Point;
  edits: Array<Point & { hasNote: boolean }>;
  merged: Box;
  rows: { x: number; y: number; width: number; gap: number };
  moves: Arc[];
  ask: Arc;
  user: Point;
  question: Point;
  answers: Point[];
  route: Route;
  tag: TagSide;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 470,
  box: { x: 60, y: 50, width: 560, height: 370 },
  gate: { side: 'right', from: 330, to: 384 },
  gatePoint: { x: 620, y: 357 },
  walls: [
    { x: 340, y: 34, text: 'the best possible engine comes first' },
    { x: 340, y: 450, text: 'the merged text keeps no trace of the merge' },
    { x: 40, y: 235, text: 'a clear preference of the user is kept', turn: -90 },
    { x: 642, y: 200, text: 'an edit lands everywhere it reaches', turn: 90 },
  ],
  editCaps: { x: 90, y: 92 },
  edits: [
    { x: 90, y: 108, hasNote: true },
    { x: 90, y: 200, hasNote: true },
    { x: 90, y: 292, hasNote: true },
  ],
  merged: { x: 338, y: 92, width: 254, height: 300 },
  rows: { x: 356, y: 160, width: 218, gap: 64 },
  moves: [
    { from: { x: 270, y: 130 }, to: { x: 350, y: 180 } },
    { from: { x: 227, y: 222 }, to: { x: 350, y: 244 } },
  ],
  ask: { from: { x: 630, y: 357 }, to: { x: 752, y: 222 }, via: { x: 700, y: 260 } },
  user: { x: 780, y: 208 },
  question: { x: 780, y: 118 },
  answers: [
    { x: 790, y: 322 },
    { x: 790, y: 376 },
  ],
  route: {
    from: { x: 300, y: -40 },
    legs: [
      { to: { x: 290, y: 130 }, via: { x: 300, y: 60 } },
      { to: { x: 340, y: 180 } },
      { to: { x: 250, y: 222 } },
      { to: { x: 340, y: 244 } },
      { to: { x: 260, y: 314 } },
      { to: { x: 600, y: 357 }, via: { x: 420, y: 420 } },
      { to: { x: 340, y: 308 }, via: { x: 470, y: 400 } },
    ],
  },
  tag: 'right',
  pools: [
    { at: { x: 340, y: 235 }, r: 320, colour: 'mint' },
    { at: { x: 790, y: 260 }, r: 180, colour: 'cyan', strength: 0.6 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 694,
  box: { x: 34, y: 40, width: 296, height: 438 },
  gate: { side: 'bottom', from: 236, to: 290 },
  gatePoint: { x: 263, y: 478 },
  walls: [
    { x: 182, y: 26, text: 'the best possible engine comes first' },
    { x: 132, y: 502, text: 'no trace of the merge' },
    { x: 18, y: 260, text: 'a clear preference of the user is kept', turn: -90 },
    { x: 348, y: 260, text: 'an edit lands everywhere it reaches', turn: 90 },
  ],
  editCaps: { x: 56, y: 74 },
  edits: [
    { x: 56, y: 88, hasNote: false },
    { x: 56, y: 138, hasNote: false },
    { x: 56, y: 188, hasNote: false },
  ],
  merged: { x: 52, y: 246, width: 260, height: 212 },
  rows: { x: 68, y: 306, width: 196, gap: 48 },
  moves: [],
  ask: { from: { x: 263, y: 486 }, to: { x: 263, y: 518 }, via: { x: 268, y: 502 } },
  user: { x: 263, y: 540 },
  question: { x: 120, y: 536 },
  answers: [
    { x: 180, y: 620 },
    { x: 180, y: 666 },
  ],
  route: {
    from: { x: 400, y: 110 },
    legs: [
      { to: { x: 296, y: 110 } },
      { to: { x: 290, y: 326 }, via: { x: 330, y: 220 } },
      { to: { x: 296, y: 160 }, via: { x: 330, y: 240 } },
      { to: { x: 290, y: 374 }, via: { x: 330, y: 270 } },
      { to: { x: 296, y: 210 }, via: { x: 330, y: 300 } },
      { to: { x: 263, y: 462 }, via: { x: 320, y: 440 }, tag: 'right' },
      { to: { x: 290, y: 422 } },
    ],
  },
  tag: 'above',
  pools: [
    { at: { x: 180, y: 260 }, r: 280, colour: 'mint' },
    { at: { x: 220, y: 620 }, r: 150, colour: 'cyan', strength: 0.6 },
  ],
};

const drawingOf = (layout: Layout) => {
  const { rows } = layout;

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
      <MergeWalls box={layout.box} gate={layout.gate} labels={layout.walls} delay={100} steps={[1, 7]} />
      <FigureText {...layout.editCaps} kind='caps' className='fill-ink/55' delay={300}>
        the project’s edits
      </FigureText>
      {EDITS.map((edit, order) => {
        const at = layout.edits[order];
        if (!at) return null;
        return (
          <FileCard
            key={edit.name}
            x={at.x}
            y={at.y}
            name={edit.name}
            owner='project'
            note={at.hasNote ? edit.note : undefined}
            delay={400 + order * 100}
            steps={[...edit.steps]}
          />
        );
      })}
      <FolderCard {...layout.merged} name='merged/' delay={300}>
        {EDITS.map((edit, order) => (
          <FolderRow
            key={edit.name}
            x={rows.x}
            y={rows.y + order * rows.gap}
            width={rows.width}
            name={edit.name}
            owner='engine'
            state='holds'
            delay={600 + order * 100}
            steps={ROW_STEPS[order]}
          />
        ))}
      </FolderCard>
      {layout.moves.map((move, order) => (
        <Part key={order} steps={ROW_STEPS[order]}>
          <Flow {...move} owner='agent' phase={order * 900} delay={900 + order * 150} />
        </Part>
      ))}
      <Part steps={[4, 5]}>
        <Call x={layout.gatePoint.x} y={layout.gatePoint.y} delay={1000} />
      </Part>
      <Part steps={[5, 6]}>
        <Flow {...layout.ask} owner='agent' width={2.5} delay={1100} />
        <User x={layout.user.x} y={layout.user.y} label='user' delay={1200} />
        <FigureText {...layout.question} kind='note' anchor='middle' delay={1300}>
          one fixed question
        </FigureText>
        <FigureText x={layout.question.x} y={layout.question.y + 20} kind='note' anchor='middle' delay={1300}>
          word for word
        </FigureText>
      </Part>
      <Part steps={[6]}>
        {layout.answers.map((answer, order) => (
          <DiffBadge
            key={order}
            {...answer}
            label={order === 0 ? 'resolve automatically' : 'review each conflict'}
            owner='user'
            delay={1400 + order * 120}
          />
        ))}
      </Part>
      {WRITES.map(({ stop, row }) => {
        const y = rows.y + row * rows.gap;
        return (
          <OnArrival key={stop} actor='agent' stop={stop}>
            <WriteMark
              x={rows.x}
              y={y}
              width={rows.width}
              height={ROW_HEIGHT}
              check={{ x: rows.x + rows.width - 20, y: y + ROW_HEIGHT / 2 }}
            />
          </OnArrival>
        );
      })}
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} tag={layout.tag} />
    </>
  );
};

export const TheMerge = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

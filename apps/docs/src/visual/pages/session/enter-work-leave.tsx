import { Actor } from '@/figure/actor';
import { ByArrivals, OnArrival } from '@/figure/arrivals';
import { type DiffLine, DiffLines } from '@/figure/diff-lines';
import { ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Track } from '@/figure/flow';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { type Route, routeLine } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'One session, from left to right. It enters in three steps: reconcile drift, find the plans of the request, and read each plan with the README.md and MEMORY.md of its folder. Then the agent does the work, writing code in its own way, which is not prescribed. It leaves in four steps: update the plan folders, commit by named path, stamp coverage, and confirm that no drift remains. A project that pushes adds a push, which takes the stamp out with its commits. Then the next session starts the same way.';

const SUMMARY = 'every session enters the tree the same way, and leaves it the same way';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'reconciled any drift before anything else' },
  { agent: 'a7f2', text: 'found the plans of its request, and read their folder' },
  { agent: 'a7f2', text: 'did the work, in its own way' },
  { agent: 'a7f2', text: 'updated the plan folders' },
  { agent: 'a7f2', text: 'committed by named path, then stamped coverage' },
  { agent: 'a7f2', text: 'found no drift, and pushed the stamp with its commits' },
];

const STEP_STOPS = [0, 2, 4, 5, 7, 9];

const WORK_STOP = 4;

const LEAVE_FIRST_STOP = 5;

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa', '0e8c', 'd36a'];

const SESSIONS = Array.from({ length: 60 }, (_, index) => `session ${index + 1}`);

const ENTER_ROWS = [
  { name: 'reconcile drift', step: 1 },
  { name: 'find the plans', step: 2 },
  { name: 'read its folder', step: 2 },
];

const LEAVE_ROWS: Array<{ name: string; owner: Owner; step: number; note?: string }> = [
  { name: 'update plan folders', owner: 'engine', step: 4 },
  { name: 'commit by path', owner: 'engine', step: 5 },
  { name: 'stamp coverage', owner: 'engine', step: 5 },
  { name: 'no drift', owner: 'engine', step: 6 },
  { name: 'push', owner: 'project', step: 6, note: 'if the project pushes' },
];

const WORK: DiffLine[] = [
  { kind: 'add', text: 'trash(file)' },
  { kind: 'add', text: 'restore(file)' },
  { kind: 'remove', text: 'remove(file)' },
];

const CODE_FILE = 'src/trash.ts';

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  rowGap: number;
  session: Point;
  enter: Box;
  work: Box;
  leave: Box;
  enterRows: { x: number; y: number; width: number };
  leaveRows: { x: number; y: number; width: number };
  code: Point;
  diff: { x: number; y: number; width: number };
  workNote: Point | null;
  route: Route;
  notes: Array<{ at: Point; text: string }>;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 450,
  rowGap: 52,
  session: { x: 470, y: 22 },
  enter: { x: 12, y: 44, width: 250, height: 384 },
  work: { x: 276, y: 44, width: 280, height: 384 },
  leave: { x: 570, y: 44, width: 358, height: 384 },
  enterRows: { x: 62, y: 110, width: 182 },
  leaveRows: { x: 620, y: 110, width: 290 },
  code: { x: 300, y: 150 },
  diff: { x: 300, y: 214, width: 206 },
  workNote: { x: 300, y: 102 },
  route: {
    from: { x: -50, y: 130 },
    legs: [
      { to: { x: 40, y: 130 }, via: { x: 0, y: 130 } },
      { to: { x: 40, y: 182 }, via: { x: 40, y: 156 } },
      { to: { x: 40, y: 234 }, via: { x: 40, y: 208 } },
      { to: { x: 470, y: 336 }, via: { x: 200, y: 400 } },
      { to: { x: 528, y: 240 }, via: { x: 560, y: 330 } },
      { to: { x: 598, y: 130 }, via: { x: 540, y: 150 } },
      { to: { x: 598, y: 182 }, via: { x: 598, y: 156 } },
      { to: { x: 598, y: 234 }, via: { x: 598, y: 208 } },
      { to: { x: 598, y: 286 }, via: { x: 598, y: 260 } },
      { to: { x: 598, y: 338 }, via: { x: 598, y: 312 } },
    ],
    exit: { x: 720, y: 540 },
    exitVia: { x: 600, y: 470 },
  },
  notes: [
    { at: { x: 137, y: 404 }, text: 'the same in every session' },
    { at: { x: 416, y: 404 }, text: 'not prescribed' },
    { at: { x: 749, y: 404 }, text: 'the tree is left true' },
  ],
  pools: [
    { at: { x: 137, y: 230 }, r: 220, colour: 'cyan', strength: 0.7 },
    { at: { x: 416, y: 262 }, r: 200, colour: 'blue', strength: 0.35 },
    { at: { x: 749, y: 240 }, r: 280, colour: 'mint', strength: 1 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 760,
  rowGap: 46,
  session: { x: 180, y: 22 },
  enter: { x: 8, y: 36, width: 344, height: 200 },
  work: { x: 8, y: 250, width: 344, height: 190 },
  leave: { x: 8, y: 452, width: 344, height: 296 },
  enterRows: { x: 58, y: 84, width: 274 },
  leaveRows: { x: 58, y: 500, width: 274 },
  code: { x: 32, y: 300 },
  diff: { x: 32, y: 352, width: 206 },
  workNote: null,
  route: {
    from: { x: -50, y: 104 },
    legs: [
      { to: { x: 34, y: 104 }, via: { x: -6, y: 104 } },
      { to: { x: 34, y: 150 }, via: { x: 34, y: 127 } },
      { to: { x: 34, y: 196 }, via: { x: 34, y: 173 } },
      { to: { x: 300, y: 322 }, via: { x: 200, y: 250 } },
      { to: { x: 290, y: 400 }, via: { x: 340, y: 360 } },
      { to: { x: 34, y: 520 }, via: { x: 60, y: 440 } },
      { to: { x: 34, y: 566 }, via: { x: 34, y: 543 } },
      { to: { x: 34, y: 612 }, via: { x: 34, y: 589 } },
      { to: { x: 34, y: 658 }, via: { x: 34, y: 635 } },
      { to: { x: 34, y: 704 }, via: { x: 34, y: 681 } },
    ],
    exit: { x: 200, y: 830 },
    exitVia: { x: 40, y: 790 },
  },
  notes: [],
  pools: [
    { at: { x: 180, y: 140 }, r: 200, colour: 'cyan', strength: 0.7 },
    { at: { x: 180, y: 345 }, r: 170, colour: 'blue', strength: 0.35 },
    { at: { x: 180, y: 600 }, r: 260, colour: 'mint', strength: 1 },
  ],
};

const leaveRowY = (layout: Layout, order: number): number => layout.leaveRows.y + order * layout.rowGap;

const drawingOf = (layout: Layout) => {
  const { enterRows, leaveRows, diff, rowGap } = layout;
  const work = <DiffLines x={diff.x} y={diff.y} width={diff.width} lines={WORK} delay={200} stagger={320} />;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.colour}-${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Place {...layout.enter} name='enter' delay={100} />
      <Part steps={[3]}>
        <Place {...layout.work} name='work' delay={200} />
        {layout.workNote && (
          <FigureText x={layout.workNote.x} y={layout.workNote.y} kind='note' delay={400}>
            its own way
          </FigureText>
        )}
        <FileCard x={layout.code.x} y={layout.code.y} name={CODE_FILE} owner='project' delay={500} />
      </Part>
      <OnArrival actor='agent' stop={WORK_STOP} still={work}>
        {work}
      </OnArrival>
      <Place {...layout.leave} name='leave' delay={300} />
      {ENTER_ROWS.map((row, order) => (
        <FolderRow
          key={row.name}
          x={enterRows.x}
          y={enterRows.y + order * rowGap}
          width={enterRows.width}
          name={row.name}
          owner='engine'
          delay={300 + order * 90}
          steps={[row.step]}
        />
      ))}
      {LEAVE_ROWS.map((row, order) => (
        <FolderRow
          key={row.name}
          x={leaveRows.x}
          y={leaveRowY(layout, order)}
          width={leaveRows.width}
          name={row.name}
          owner={row.owner}
          note={row.note}
          state='holds'
          delay={500 + order * 90}
          steps={[row.step]}
        />
      ))}
      {ENTER_ROWS.map((row, order) => (
        <OnArrival key={row.name} actor='agent' stop={order}>
          <ReadSweep x={enterRows.x} y={enterRows.y + order * rowGap} width={enterRows.width} height={ROW_HEIGHT} />
        </OnArrival>
      ))}
      {LEAVE_ROWS.map((row, order) => (
        <OnArrival key={row.name} actor='agent' stop={order + LEAVE_FIRST_STOP}>
          <WriteMark
            x={leaveRows.x}
            y={leaveRowY(layout, order)}
            width={leaveRows.width}
            height={ROW_HEIGHT}
            check={{ x: leaveRows.x + leaveRows.width - 20, y: leaveRowY(layout, order) + ROW_HEIGHT / 2 }}
          />
        </OnArrival>
      ))}
      {layout.notes.map(note => (
        <FigureText key={note.text} x={note.at.x} y={note.at.y} kind='note' anchor='middle' delay={900}>
          {note.text}
        </FigureText>
      ))}
      <g className='fill-ink/55 font-text text-[13.5px] font-bold tracking-[0.14em] uppercase'>
        <ByArrivals
          actor='agent'
          stop={0}
          shift={-1}
          items={SESSIONS.map(session => (
            <text key={session} x={layout.session.x} y={layout.session.y} textAnchor='middle'>
              {session}
            </text>
          ))}
        />
      </g>
      <Track d={routeLine(layout.route)} owner='agent' comets={2} periodMs={12000} isDashed delay={800} />
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} restStop={WORK_STOP} names={NAMES} />
    </>
  );
};

export const EnterWorkLeave = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

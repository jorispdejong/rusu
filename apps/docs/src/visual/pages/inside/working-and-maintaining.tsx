import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route, orbitPath } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Two paths. On the left an agent works in the repository, circling its code. At a moment to maintain, when something is told, caused or found, it hands a brief to a subagent and goes on working. The subagent follows the self-maintenance manual in the _rusu folder and writes to any part of the folder, leaving it true.';

const SUMMARY = 'the agent keeps working; a subagent keeps _rusu/ true beside it';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'got to work in the repository' },
  { agent: 'a7f2', text: 'was told something that holds beyond the session' },
  { agent: 'a7f2', text: 'handed a brief to a subagent and went on working' },
  { agent: '5d10', text: 'followed the self-maintenance manual' },
  { agent: '5d10', text: 'wrote to _rusu/ and left it true' },
];

const WORKER_STOPS = [0, 0, 0, 0, 0];

const HELPER_STOPS = [ABSENT, ABSENT, 0, 1, 2];

const HELPER_NAMES = ['5d10', 'b871', '2f4c', 'e09a', '73bd'];

const ROWS = [
  { name: 'docs/SELF_MAINTENANCE.md', owner: 'engine', steps: [4] },
  { name: 'PROJECT.md', owner: 'project', steps: [5] },
  { name: 'conventions/', owner: 'project', steps: [5] },
  { name: 'plans/', owner: 'project', steps: [5] },
] as const;

const ROW_GAP = 50;

type Layout = {
  width: number;
  height: number;
  repository: { x: number; y: number; width: number; height: number };
  code: Array<{ name: string; at: Point }>;
  work: Point;
  call: Point;
  callNote: Point;
  folder: { x: number; y: number; width: number; height: number };
  rows: { x: number; y: number; width: number };
  brief: Point;
  worker: Route;
  helper: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const WIDE_WORK = { x: 228, y: 284 };

const WIDE_CALL = { x: 228, y: 146 };

const WIDE: Layout = {
  width: 940,
  height: 470,
  repository: { x: 8, y: 14, width: 440, height: 442 },
  code: [
    { name: 'src/app.ts', at: { x: 162, y: 212 } },
    { name: 'src/store.ts', at: { x: 153, y: 264 } },
    { name: 'tests/', at: { x: 179, y: 316 } },
  ],
  work: WIDE_WORK,
  call: WIDE_CALL,
  callNote: { x: 228, y: 92 },
  folder: { x: 520, y: 84, width: 412, height: 300 },
  rows: { x: 542, y: 162, width: 368 },
  brief: { x: 372, y: 142 },
  worker: {
    from: { x: -60, y: 284 },
    legs: [{ to: { x: 90, y: 284 }, via: { x: 20, y: 284 }, orbit: WIDE_WORK }],
  },
  helper: {
    from: WIDE_CALL,
    legs: [
      { to: { x: 340, y: 100 }, via: { x: 280, y: 104 } },
      { to: { x: 500, y: 182 }, via: { x: 440, y: 110 } },
      { to: { x: 500, y: 332 }, via: { x: 476, y: 260 } },
    ],
  },
  pools: [
    { at: { x: 228, y: 284 }, r: 280, colour: 'cyan' },
    { at: { x: 726, y: 240 }, r: 300, colour: 'mint' },
  ],
};

const TALL_WORK = { x: 180, y: 268 };

const TALL_CALL = { x: 180, y: 158 };

const TALL: Layout = {
  width: 360,
  height: 770,
  repository: { x: 6, y: 8, width: 348, height: 380 },
  code: [
    { name: 'src/app.ts', at: { x: 114, y: 198 } },
    { name: 'src/store.ts', at: { x: 105, y: 250 } },
    { name: 'tests/', at: { x: 131, y: 302 } },
  ],
  work: TALL_WORK,
  call: TALL_CALL,
  callNote: { x: 180, y: 96 },
  folder: { x: 6, y: 440, width: 348, height: 316 },
  rows: { x: 22, y: 514, width: 316 },
  brief: { x: 236, y: 420 },
  worker: {
    from: { x: -60, y: 268 },
    legs: [{ to: { x: 70, y: 268 }, via: { x: 0, y: 268 }, orbit: TALL_WORK }],
  },
  helper: {
    from: TALL_CALL,
    legs: [
      { to: { x: 300, y: 412 }, via: { x: 330, y: 260 } },
      { to: { x: 316, y: 534 }, via: { x: 350, y: 470 } },
      { to: { x: 290, y: 684 }, via: { x: 352, y: 610 } },
    ],
  },
  pools: [
    { at: { x: 180, y: 260 }, r: 230, colour: 'cyan' },
    { at: { x: 180, y: 600 }, r: 240, colour: 'mint' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { rows } = layout;
  const last = ROWS.length - 1;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Part steps={[1]}>
        <Place {...layout.repository} name='repository' delay={100} />
        <Track d={orbitPath(layout.call, layout.work)} owner='agent' comets={2} periodMs={8000} delay={500} />
        {layout.code.map((file, order) => (
          <FileCard
            key={file.name}
            x={file.at.x}
            y={file.at.y}
            name={file.name}
            owner='project'
            delay={250 + order * 100}
          />
        ))}
      </Part>
      <Part steps={[2, 3]}>
        <Call x={layout.call.x} y={layout.call.y} delay={900} />
        <FigureText x={layout.callNote.x} y={layout.callNote.y} anchor='middle' delay={1000}>
          a moment to maintain
        </FigureText>
        <FigureText x={layout.callNote.x} y={layout.callNote.y + 20} kind='note' anchor='middle' delay={1000}>
          told, caused or found
        </FigureText>
      </Part>
      <FolderCard {...layout.folder} name='_rusu/' note='any part of it' delay={200}>
        {ROWS.map((row, order) => (
          <FolderRow
            key={row.name}
            x={rows.x}
            y={rows.y + order * ROW_GAP}
            width={rows.width}
            name={row.name}
            owner={row.owner}
            state={order === last ? 'holds' : 'standing'}
            delay={400 + order * 90}
            steps={[...row.steps]}
          />
        ))}
      </FolderCard>
      <OnArrival actor='helper' stop={1}>
        <ReadSweep x={rows.x} y={rows.y} width={rows.width} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='helper' stop={2}>
        <WriteMark
          x={rows.x}
          y={rows.y + last * ROW_GAP}
          width={rows.width}
          height={ROW_HEIGHT}
          check={{ x: rows.x + rows.width - 20, y: rows.y + last * ROW_GAP + ROW_HEIGHT / 2 }}
        />
      </OnArrival>
      <Part steps={[3]}>
        <FigureText x={layout.brief.x} y={layout.brief.y} kind='note' anchor='middle' delay={1200}>
          a brief
        </FigureText>
      </Part>
      <Actor id='worker' route={layout.worker} stepStops={WORKER_STOPS} rest='stay' />
      <Actor
        id='helper'
        route={layout.helper}
        stepStops={HELPER_STOPS}
        names={HELPER_NAMES}
        size='subagent'
        tether={layout.call}
      />
    </>
  );
};

export const WorkingAndMaintaining = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

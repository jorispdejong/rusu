import type { StaticImageData } from 'next/image';

import firstMark from '@rusu/brand/logo/var-01.svg';
import secondMark from '@rusu/brand/logo/var-02.svg';
import grownMark from '@rusu/brand/logo/var-03.svg';
import largeMark from '@rusu/brand/logo/var-04.svg';
import fifthMark from '@rusu/brand/logo/var-05.svg';
import sixthMark from '@rusu/brand/logo/var-09.svg';

import { Actor } from '@/figure/actor';
import { ArrivalNote, ByArrivals, OnArrival } from '@/figure/arrivals';
import { ReadSweep, Toast, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ProjectMark } from '@/figure/project-mark';
import { type Route, orbitPath } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'A loop. An agent arrives cold and reads the _rusu folder as the last agent left it. It works, and the project grows. Before it goes it writes back what changed and leaves the folder true. Then the next agent arrives and reads the folder the last one left, round and round.';

const SUMMARY = 'one agent after another; each reads _rusu/, works, and leaves it true for the next';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'arrived cold, knowing nothing of the last session' },
  { agent: 'a7f2', text: 'read _rusu/ as the last agent left it' },
  { agent: 'a7f2', text: 'built the data model, and the project grew' },
  { agent: 'a7f2', text: 'wrote back what changed and left _rusu/ true' },
];

const STEP_STOPS = [0, 1, 2, 3];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa', '0e8c', 'd36a'];

const MILESTONES = [
  'built the data model',
  'shipped the first feature',
  'added sign-in',
  'wired up payments',
  'covered it with tests',
  'opened a public API',
  'launched the mobile app',
  'shipped version 2',
];

const SESSIONS = Array.from({ length: 60 }, (_, index) => `session ${index + 1}`);

const MARKS: Array<{ mark: StaticImageData; share: number }> = [
  { mark: firstMark, share: 0.62 },
  { mark: secondMark, share: 0.7 },
  { mark: fifthMark, share: 0.78 },
  { mark: sixthMark, share: 0.86 },
  { mark: largeMark, share: 0.93 },
  { mark: grownMark, share: 1 },
];

const ROWS = [
  { name: 'PROJECT.md', owner: 'project' },
  { name: 'conventions/', owner: 'project' },
  { name: 'docs/', owner: 'engine' },
  { name: 'plans/', owner: 'project' },
] as const;

const ROW_GAP = 46;

type Layout = {
  width: number;
  height: number;
  session: Point;
  folder: { x: number; y: number; width: number; height: number };
  rows: { x: number; y: number; width: number };
  project: Point;
  markSize: number;
  route: Route;
  toast: Point;
  toastAnchor: 'start' | 'middle';
  notes: Array<{ at: Point; text: string; anchor: 'start' | 'middle' | 'end' }>;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' }>;
};

const WIDE_PROJECT = { x: 724, y: 252 };

const WIDE: Layout = {
  width: 940,
  height: 470,
  session: { x: 470, y: 22 },
  folder: { x: 72, y: 104, width: 308, height: 290 },
  rows: { x: 94, y: 170, width: 264 },
  project: WIDE_PROJECT,
  markSize: 240,
  route: {
    from: { x: 470, y: -50 },
    legs: [
      { to: { x: 470, y: 74 }, via: { x: 470, y: 10 } },
      { to: { x: 404, y: 252 }, via: { x: 470, y: 200 } },
      { to: { x: 584, y: 252 }, via: { x: 494, y: 136 }, orbit: WIDE_PROJECT },
      { to: { x: 404, y: 252 }, via: { x: 494, y: 368 } },
    ],
    exit: { x: 470, y: 540 },
    exitVia: { x: 430, y: 450 },
  },
  toast: { x: 724, y: 46 },
  toastAnchor: 'middle',
  notes: [
    { at: { x: 452, y: 79 }, text: 'arrives cold', anchor: 'end' },
    { at: { x: 494, y: 182 }, text: 'works', anchor: 'middle' },
    { at: { x: 494, y: 330 }, text: 'leaves it true', anchor: 'middle' },
    { at: { x: 226, y: 432 }, text: 'as the last agent left it', anchor: 'middle' },
    { at: { x: 724, y: 432 }, text: 'the project grows', anchor: 'middle' },
  ],
  pools: [
    { at: { x: 226, y: 252 }, r: 280, colour: 'mint' },
    { at: { x: 724, y: 252 }, r: 250, colour: 'cyan' },
  ],
};

const TALL_PROJECT = { x: 180, y: 584 };

const TALL: Layout = {
  width: 360,
  height: 760,
  session: { x: 180, y: 28 },
  folder: { x: 40, y: 112, width: 280, height: 266 },
  rows: { x: 60, y: 174, width: 240 },
  project: TALL_PROJECT,
  markSize: 170,
  route: {
    from: { x: -40, y: 74 },
    legs: [
      { to: { x: 96, y: 74 }, via: { x: 30, y: 70 }, tag: 'left' },
      { to: { x: 180, y: 400 }, via: { x: 360, y: 250 } },
      { to: { x: 180, y: 480 }, via: { x: 110, y: 440 }, orbit: TALL_PROJECT },
      { to: { x: 180, y: 400 }, via: { x: 250, y: 440 } },
    ],
    exit: { x: 420, y: 436 },
    exitVia: { x: 330, y: 386 },
  },
  toast: { x: 68, y: 724 },
  toastAnchor: 'start',
  notes: [
    { at: { x: 120, y: 79 }, text: 'arrives cold', anchor: 'start' },
    { at: { x: 132, y: 445 }, text: 'works', anchor: 'end' },
    { at: { x: 228, y: 445 }, text: 'leaves it true', anchor: 'start' },
    { at: { x: 180, y: 752 }, text: 'the project grows', anchor: 'middle' },
  ],
  pools: [
    { at: { x: 180, y: 240 }, r: 220, colour: 'mint' },
    { at: { x: 180, y: 584 }, r: 180, colour: 'cyan' },
  ],
};

const trackOf = (route: Route, project: Point): string => {
  const [, dock, work, back] = route.legs;
  if (!dock || !work || !back) return '';
  return [
    `M ${dock.to.x} ${dock.to.y}`,
    `Q ${work.via?.x} ${work.via?.y} ${work.to.x} ${work.to.y}`,
    orbitPath(work.to, project).replace(/^M [^A]+/, ''),
    `Q ${back.via?.x} ${back.via?.y} ${back.to.x} ${back.to.y}`,
  ].join(' ');
};

interface FolderProps {
  layout: Layout;
}

const Folder = ({ layout }: FolderProps) => {
  const { folder, rows } = layout;
  const rowsHeight = ROW_GAP * (ROWS.length - 1) + ROW_HEIGHT;
  const last = ROWS.length - 1;

  return (
    <>
      <FolderCard {...folder} name='_rusu/' delay={100}>
        {ROWS.map((row, order) => (
          <FolderRow
            key={row.name}
            x={rows.x}
            y={rows.y + order * ROW_GAP}
            width={rows.width}
            name={row.name}
            owner={row.owner}
            state='holds'
            delay={300 + order * 90}
          />
        ))}
      </FolderCard>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep x={rows.x} y={rows.y} width={rows.width} height={rowsHeight} />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <WriteMark
          x={rows.x}
          y={rows.y + last * ROW_GAP}
          width={rows.width}
          height={ROW_HEIGHT}
          check={{ x: rows.x + rows.width - 20, y: rows.y + last * ROW_GAP + ROW_HEIGHT / 2 }}
        />
      </OnArrival>
    </>
  );
};

interface ProjectProps {
  layout: Layout;
}

const Project = ({ layout }: ProjectProps) => (
  <>
    <ByArrivals
      actor='agent'
      stop={2}
      start={2}
      shift={2}
      items={MARKS.map(({ mark, share }, order) => (
        <ProjectMark
          key={mark.src}
          x={layout.project.x}
          y={layout.project.y}
          size={Math.round(layout.markSize * share)}
          mark={mark}
          driftSeconds={14 + order * 2}
        />
      ))}
    />
    <OnArrival actor='agent' stop={2}>
      <Toast x={layout.toast.x} y={layout.toast.y} anchor={layout.toastAnchor}>
        <ArrivalNote actor='agent' stop={2} items={MILESTONES} />
      </Toast>
    </OnArrival>
  </>
);

const drawingOf = (layout: Layout) => (
  <>
    {layout.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    <Track d={trackOf(layout.route, layout.project)} owner='agent' comets={3} periodMs={9000} delay={600} />
    <Folder layout={layout} />
    <Project layout={layout} />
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
    {layout.notes.map(note => (
      <FigureText key={note.text} x={note.at.x} y={note.at.y} kind='note' anchor={note.anchor} delay={900}>
        {note.text}
      </FigureText>
    ))}
    <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} restStop={2} names={NAMES} />
  </>
);

export const LoopOverSessions = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

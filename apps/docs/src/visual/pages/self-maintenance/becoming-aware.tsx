import { Actor } from '@/figure/actor';
import { OnArrival, OnLap } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow, Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { ABSENT, type Route, orbitPath } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { noteHeight } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';

const LABEL =
  'AGENTS.md names three moments when an agent must see to _rusu. The user says something that holds beyond the session, such as "Use bun, never npm." The agent\'s work changes what _rusu describes. The agent reads something false in _rusu. At that moment the agent spawns a subagent, tells it what it saw in a few neutral sentences, and keeps circling its own task. The subagent follows SELF_MAINTENANCE.md, a manual of the engine, and keeps the _rusu folder true.';

const SUMMARY = 'three moments to maintain; the agent briefs a subagent and keeps its task';

const STEPS: FigureStep[] = [
  { text: 'the user said “Use bun, never npm.”, which holds beyond this session' },
  { agent: 'a7f2', text: 'changed the code, and its work changed what _rusu/ describes' },
  { agent: 'a7f2', text: 'read a line of _rusu/ that is false' },
  { agent: 'a7f2', text: 'told a subagent what it saw, and went on with its task' },
  { agent: '5d10', text: 'followed SELF_MAINTENANCE.md and kept _rusu/ true' },
];

const SPAWN_AT = 4;

const MAINTAIN_AT = 5;

const WORKER_STOPS = [0, 0, 0, 0, 0];

const HELPER_STOPS = [ABSENT, ABSENT, ABSENT, 0, 2];

const HELPER_NAMES = ['5d10', 'b871', '2f4c', 'e09a', '73bd', 'c41f'];

const MOMENTS: Array<{ caps: string; body: string; isQuote: boolean; owner: Owner }> = [
  { caps: 'the user says', body: '“Use bun, never npm.”', isQuote: true, owner: 'user' },
  { caps: 'its work changes', body: 'what _rusu/ describes', isQuote: false, owner: 'agent' },
  { caps: 'it reads', body: 'something false in _rusu/', isQuote: false, owner: 'agent' },
];

const BRIEF_LINES = ['what the agent saw', 'only what no file holds', 'a few neutral sentences'];

const ROWS = [
  { name: 'PROJECT.md', owner: 'project' },
  { name: 'plans/', owner: 'project' },
] as const;

const ROW_GAP = 48;

const MANUAL = 'SELF_MAINTENANCE.md';

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  user: Point;
  moments: Array<{ x: number; y: number; width: number; out: Point; via: Point }>;
  call: Point;
  task: Point;
  brief: { x: number; y: number; width: number };
  manual: Point;
  manualNote: boolean;
  folder: Box;
  folderNote?: string;
  rows: { x: number; y: number; width: number };
  worker: Route;
  helper: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const MOMENT_HEIGHT = noteHeight(1);

const WIDE_CALL = { x: 404, y: 228 };

const WIDE_TASK = { x: 486, y: 228 };

const WIDE_MOMENT_WIDTH = 256;

const wideMoment = (order: number, via: Point) => {
  const y = [56, 195, 334][order] ?? 0;
  return { x: 70, y, width: WIDE_MOMENT_WIDTH, out: { x: 70 + WIDE_MOMENT_WIDTH, y: y + MOMENT_HEIGHT / 2 }, via };
};

const WIDE: Layout = {
  width: 940,
  height: 480,
  user: { x: 34, y: 89 },
  moments: [wideMoment(0, { x: 376, y: 100 }), wideMoment(1, { x: 360, y: 228 }), wideMoment(2, { x: 376, y: 356 })],
  call: WIDE_CALL,
  task: WIDE_TASK,
  brief: { x: 620, y: 26, width: 230 },
  manual: { x: 706, y: 188 },
  manualNote: true,
  folderNote: 'kept true',
  folder: { x: 628, y: 288, width: 300, height: 182 },
  rows: { x: 650, y: 366, width: 256 },
  worker: {
    from: { x: 404, y: 540 },
    legs: [{ to: WIDE_CALL, via: { x: 330, y: 400 }, orbit: WIDE_TASK }],
  },
  helper: {
    from: WIDE_CALL,
    legs: [
      { to: { x: 590, y: 82 }, via: { x: 440, y: 70 }, tag: 'left' },
      { to: { x: 692, y: 210 }, via: { x: 640, y: 160 }, tag: 'left' },
      { to: { x: 636, y: 410 }, via: { x: 590, y: 300 }, tag: 'left' },
    ],
    exit: { x: 760, y: 560 },
    exitVia: { x: 640, y: 520 },
  },
  pools: [
    { at: { x: 486, y: 228 }, r: 230, colour: 'cyan' },
    { at: { x: 780, y: 360 }, r: 260, colour: 'mint' },
  ],
};

const TALL_CALL = { x: 300, y: 300 };

const TALL_TASK = { x: 232, y: 300 };

const tallMoment = (order: number) => {
  const y = [10, 86, 162][order] ?? 0;
  return {
    x: 58,
    y,
    width: 270,
    out: { x: 328, y: y + MOMENT_HEIGHT / 2 },
    via: { x: 352, y: y + MOMENT_HEIGHT / 2 + (TALL_CALL.y - y) * 0.55 },
  };
};

const TALL: Layout = {
  width: 360,
  height: 756,
  user: { x: 26, y: 43 },
  moments: [tallMoment(0), tallMoment(1), tallMoment(2)],
  call: TALL_CALL,
  task: TALL_TASK,
  brief: { x: 96, y: 390, width: 214 },
  manual: { x: 96, y: 524 },
  manualNote: false,
  folder: { x: 20, y: 590, width: 320, height: 160 },
  rows: { x: 40, y: 638, width: 250 },
  worker: {
    from: { x: 420, y: 300 },
    legs: [{ to: TALL_CALL, via: { x: 360, y: 300 }, orbit: TALL_TASK }],
  },
  helper: {
    from: TALL_CALL,
    legs: [
      { to: { x: 334, y: 412 }, via: { x: 350, y: 350 }, tag: 'above' },
      { to: { x: 336, y: 546 }, via: { x: 356, y: 480 }, tag: 'above' },
      { to: { x: 316, y: 658 }, via: { x: 350, y: 610 }, tag: 'above' },
    ],
    exit: { x: 420, y: 800 },
    exitVia: { x: 380, y: 740 },
  },
  pools: [
    { at: { x: 232, y: 300 }, r: 200, colour: 'cyan' },
    { at: { x: 180, y: 660 }, r: 220, colour: 'mint' },
  ],
};

const LIT_PAD = 5;

const drawingOf = (layout: Layout) => {
  const { rows, folder, brief } = layout;
  const manualWidth = fileWidth(MANUAL);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <User x={layout.user.x} y={layout.user.y} label='user' delay={100} steps={[1]} />
      {layout.moments.map((moment, order) => {
        const card = MOMENTS[order];
        if (!card) return null;
        return (
          <g key={card.caps}>
            <OnLap actor='helper' stop={0} laps={MOMENTS.length} lap={order}>
              <rect
                x={moment.x - LIT_PAD}
                y={moment.y - LIT_PAD}
                width={moment.width + LIT_PAD * 2}
                height={MOMENT_HEIGHT + LIT_PAD * 2}
                rx='20'
                strokeWidth='2'
                className={card.owner === 'agent' ? 'fill-coral/8 stroke-coral' : 'fill-ink/5 stroke-ink/60'}
                style={{ animation: 'figure-flash 3400ms ease-out both' }}
                aria-hidden='true'
              />
            </OnLap>
            <Sheet
              x={moment.x}
              y={moment.y}
              width={moment.width}
              caps={card.caps}
              lines={[{ text: card.body, kind: card.isQuote ? 'quote' : 'note' }]}
              owner={card.owner}
              delay={200 + order * 110}
              steps={[order + 1]}
            />
            <Flow
              from={moment.out}
              to={{ x: layout.call.x - 12, y: layout.call.y }}
              via={moment.via}
              owner={card.owner}
              phase={order * 650}
              delay={700 + order * 120}
              steps={[order + 1]}
            />
          </g>
        );
      })}
      <Part steps={[SPAWN_AT]}>
        <Track d={orbitPath(layout.call, layout.task)} owner='agent' comets={2} periodMs={8000} delay={600} />
        <FigureText x={layout.task.x} y={layout.task.y - 2} anchor='middle' delay={800}>
          its own task
        </FigureText>
        <FigureText x={layout.task.x} y={layout.task.y + 20} kind='note' anchor='middle' delay={800}>
          keeps working
        </FigureText>
      </Part>
      <Call x={layout.call.x} y={layout.call.y} delay={900} steps={[1, 2, 3, SPAWN_AT]} />
      <Sheet
        x={brief.x}
        y={brief.y}
        width={brief.width}
        caps='the brief'
        lines={BRIEF_LINES.map(text => ({ text }))}
        owner='agent'
        delay={1000}
        steps={[SPAWN_AT]}
      />
      <FileCard
        x={layout.manual.x}
        y={layout.manual.y}
        name={MANUAL}
        owner='engine'
        note={layout.manualNote ? 'the manual it follows' : undefined}
        delay={1100}
        steps={[MAINTAIN_AT]}
      />
      <OnArrival actor='helper' stop={1}>
        <ReadSweep x={layout.manual.x} y={layout.manual.y} width={manualWidth} height={44} />
      </OnArrival>
      <FolderCard {...folder} name='_rusu/' note={layout.folderNote} delay={1200} steps={[MAINTAIN_AT]}>
        {ROWS.map((row, order) => (
          <FolderRow
            key={row.name}
            x={rows.x}
            y={rows.y + order * ROW_GAP}
            width={rows.width}
            name={row.name}
            owner={row.owner}
            state='holds'
            delay={1300 + order * 90}
          />
        ))}
      </FolderCard>
      <OnArrival actor='helper' stop={2}>
        <WriteMark
          x={rows.x}
          y={rows.y}
          width={rows.width}
          height={ROW_HEIGHT}
          check={{ x: rows.x + rows.width - 20, y: rows.y + ROW_HEIGHT / 2 }}
        />
      </OnArrival>
      <Actor id='worker' route={layout.worker} stepStops={WORKER_STOPS} rest='stay' names={['a7f2']} />
      <Actor id='helper' route={layout.helper} stepStops={HELPER_STOPS} names={HELPER_NAMES} size='subagent' />
    </>
  );
};

export const BecomingAware = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

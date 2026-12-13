import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Choice } from '@/figure/choice';
import { Flash, Ping } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Track } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route } from '@/figure/route';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { type Moment, Timeline } from '@/figure/timeline';
import { User } from '@/figure/user';

import { TRIGGER_HEIGHT, TriggerRow } from './trigger-row';

const LABEL =
  'The conventions of one project over time. A timeline runs along the top with five moments, and the _rusu folder below holds the lines of PROJECT.md beside the files of the conventions folder. A new project starts with the fixed lines of PROJECT.md and an empty folder. When FastAPI arrives, the agent asks the user, and on a yes the conventions for Python and for FastAPI are written in from templates, each with its line. When Go arrives, no template fits, and on a yes a convention for Go is researched. When the user says to remember the layout, a layout convention is written. When FastAPI leaves, the agent asks again, and on a yes its file and its line are struck.';

const SUMMARY = 'the conventions follow the stack, and every change waits for a yes';

const STEPS: FigureStep[] = [
  { text: 'a new project: the fixed lines, and no convention yet' },
  { agent: 'a7f2', text: 'FastAPI arrived; on a yes, two templates were written in' },
  { agent: 'a7f2', text: 'Go arrived; no template fits, so on a yes one was researched' },
  { agent: 'a7f2', text: 'the user said to remember the layout' },
  { agent: 'a7f2', text: 'FastAPI left; on a yes, its file and its line went' },
];

const ASK_STOPS = [0, 2, 6];

const STEP_STOPS = [ABSENT, 1, 3, 5, 7];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

type Row = { trigger: string; file: string; source: string; from: number; until?: number };

const ROWS: Row[] = [
  { trigger: 'when writing Python', file: 'python-best-practices.md', source: 'template', from: 2 },
  { trigger: 'when adding a FastAPI route', file: 'python-fastapi.md', source: 'template', from: 2, until: 5 },
  { trigger: 'when writing Go', file: 'go.md', source: 'researched', from: 3 },
  { trigger: 'when placing a file', file: 'layout.md', source: 'remembered', from: 4 },
];

const REMOVED = 1;

const WRITES = [
  { stop: 1, rows: [0, 1] },
  { stop: 3, rows: [2] },
  { stop: 5, rows: [3] },
];

type Layout = {
  width: number;
  height: number;
  timeline: { x: number; y: number; width: number; moments: Moment[] };
  user: Point;
  choice: Point;
  folder: { x: number; y: number; width: number; height: number };
  lines: { x: number; width: number; caps: Point; fixed: number; ys: number[] };
  files: { x: number; width: number; caps: Point; empty: Point; ys: number[] };
  links: boolean;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const WIDE_ASK = { x: 160, y: 300 };

const wideRow = (y: number) => ({ x: 559, y: y + TRIGGER_HEIGHT / 2 });

const WIDE: Layout = {
  width: 940,
  height: 500,
  timeline: {
    x: 110,
    y: 66,
    width: 720,
    moments: [
      { offset: 0, label: 'a new project', note: 'an empty folder' },
      { offset: 180, label: 'FastAPI arrives', note: 'two templates' },
      { offset: 360, label: 'Go arrives', note: 'researched' },
      { offset: 540, label: 'the user speaks', note: 'remember the layout' },
      { offset: 720, label: 'FastAPI leaves', note: 'removed' },
    ],
  },
  user: { x: 100, y: 286 },
  choice: { x: 54, y: 352 },
  folder: { x: 210, y: 126, width: 716, height: 356 },
  lines: { x: 236, width: 300, caps: { x: 242, y: 204 }, fixed: 220, ys: [272, 318, 364, 410] },
  files: { x: 582, width: 326, caps: { x: 588, y: 204 }, empty: { x: 598, y: 245 }, ys: [272, 318, 364, 410] },
  links: true,
  route: {
    from: { x: 60, y: 210 },
    legs: [
      { to: WIDE_ASK, via: { x: 100, y: 220 } },
      { to: wideRow(295), via: { x: 360, y: 250 }, tag: 'above' },
      { to: WIDE_ASK, via: { x: 360, y: 340 } },
      { to: wideRow(364), via: { x: 360, y: 300 }, tag: 'above' },
      { to: WIDE_ASK, via: { x: 360, y: 400 } },
      { to: wideRow(410), via: { x: 360, y: 350 }, tag: 'above' },
      { to: WIDE_ASK, via: { x: 360, y: 450 } },
      { to: wideRow(318), via: { x: 360, y: 260 }, tag: 'above' },
    ],
  },
  pools: [
    { at: { x: 220, y: 320 }, r: 280, colour: 'mint' },
    { at: { x: 720, y: 280 }, r: 300, colour: 'cyan' },
  ],
};

const TALL_ASK = { x: 200, y: 150 };

const tallRow = (y: number) => ({ x: 334, y: y + TRIGGER_HEIGHT / 2 });

const TALL: Layout = {
  width: 360,
  height: 752,
  timeline: {
    x: 34,
    y: 52,
    width: 292,
    moments: [
      { offset: 0, label: 'start' },
      { offset: 73, label: '+FastAPI' },
      { offset: 146, label: '+Go' },
      { offset: 219, label: '+layout' },
      { offset: 292, label: '-FastAPI' },
    ],
  },
  user: { x: 46, y: 146 },
  choice: { x: 82, y: 130 },
  folder: { x: 4, y: 210, width: 352, height: 536 },
  lines: { x: 16, width: 328, caps: { x: 24, y: 276 }, fixed: 290, ys: [336, 380, 424, 468] },
  files: { x: 16, width: 328, caps: { x: 24, y: 544 }, empty: { x: 32, y: 588 }, ys: [558, 602, 646, 690] },
  links: false,
  route: {
    from: { x: 260, y: 112 },
    legs: [
      { to: TALL_ASK, via: { x: 240, y: 120 } },
      { to: tallRow(358), via: { x: 330, y: 240 } },
      { to: TALL_ASK, via: { x: 310, y: 230 } },
      { to: tallRow(424), via: { x: 340, y: 270 } },
      { to: TALL_ASK, via: { x: 310, y: 250 } },
      { to: tallRow(468), via: { x: 350, y: 300 } },
      { to: TALL_ASK, via: { x: 310, y: 280 } },
      { to: tallRow(380), via: { x: 330, y: 250 } },
    ],
  },
  pools: [
    { at: { x: 180, y: 360 }, r: 260, colour: 'mint' },
    { at: { x: 180, y: 640 }, r: 240, colour: 'cyan' },
  ],
};

interface ConventionProps {
  layout: Layout;
  row: Row;
  index: number;
  isStruck: boolean;
  step: number;
}

const Convention = ({ layout, row, index, isStruck, step }: ConventionProps) => {
  const { lines, files } = layout;
  const lineY = lines.ys[index] ?? 0;
  const fileY = files.ys[index] ?? 0;
  const delay = isStruck ? 200 : 300 + (index % 2) * 500;

  return (
    <>
      <TriggerRow
        x={lines.x}
        y={lineY}
        width={lines.width}
        text={row.trigger}
        isStruck={isStruck}
        isTyped={!isStruck}
        delay={delay}
        steps={[step]}
      />
      {layout.links && (
        <Part steps={[step]}>
          <line
            x1={lines.x + lines.width + 2}
            x2={files.x - 2}
            y1={lineY + TRIGGER_HEIGHT / 2}
            y2={fileY + ROW_HEIGHT / 2}
            strokeWidth='1.5'
            strokeDasharray={isStruck ? '3 4' : undefined}
            className={isStruck ? 'stroke-ink/25' : 'stroke-cyan/50'}
          />
        </Part>
      )}
      <FolderRow
        x={files.x}
        y={fileY}
        width={files.width}
        name={row.file}
        owner='project'
        note={row.source}
        state={isStruck ? 'struck' : 'standing'}
        delay={delay + 120}
        steps={[step]}
      />
    </>
  );
};

const Arrivals = ({ layout }: { layout: Layout }) => {
  const { lines, files, choice } = layout;

  return (
    <>
      {ASK_STOPS.map(stop => (
        <OnArrival key={stop} actor='agent' stop={stop}>
          <Ping x={choice.x + 23} y={choice.y + 16} r={20} colour='holds' />
        </OnArrival>
      ))}
      {WRITES.map(write => (
        <OnArrival key={write.stop} actor='agent' stop={write.stop}>
          {write.rows.map((row, order) => (
            <g key={row}>
              <Ping
                x={lines.x + 8}
                y={(lines.ys[row] ?? 0) + TRIGGER_HEIGHT / 2}
                r={16}
                colour='holds'
                delay={order * 300}
              />
              <Ping
                x={files.x + 15}
                y={(files.ys[row] ?? 0) + ROW_HEIGHT / 2}
                r={16}
                colour='holds'
                delay={order * 300 + 200}
              />
            </g>
          ))}
        </OnArrival>
      ))}
      <OnArrival actor='agent' stop={7}>
        <Flash x={lines.x} y={lines.ys[REMOVED] ?? 0} width={lines.width} height={TRIGGER_HEIGHT} />
        <Flash x={files.x} y={files.ys[REMOVED] ?? 0} width={files.width} height={ROW_HEIGHT} />
      </OnArrival>
    </>
  );
};

const MomentMarks = ({ layout }: { layout: Layout }) => {
  const { timeline } = layout;

  return (
    <>
      {timeline.moments.map((moment, index) => {
        const single = { x: timeline.x + moment.offset, y: timeline.y, width: 0, delay: 0 };
        return (
          <StepGate
            key={moment.label}
            from={index + 1}
            otherwise={<Timeline {...single} moments={[{ ...moment, offset: 0, isAhead: true }]} />}
          >
            <Timeline {...single} moments={[{ ...moment, offset: 0 }]} />
          </StepGate>
        );
      })}
      {timeline.moments.map((moment, index) => (
        <StepGate key={moment.label} at={[index + 1]}>
          <circle
            cx={timeline.x + moment.offset}
            cy={timeline.y}
            r='13'
            strokeWidth='2'
            data-alive=''
            className='origin-center animate-breathe fill-blue/12 stroke-blue [transform-box:fill-box]'
          />
        </StepGate>
      ))}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { timeline, lines, files } = layout;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Timeline x={timeline.x} y={timeline.y} width={timeline.width} moments={[]} delay={100} />
      <Track
        d={`M ${timeline.x} ${timeline.y} H ${timeline.x + timeline.width}`}
        owner='project'
        comets={1}
        periodMs={6000}
        delay={900}
      />
      <MomentMarks layout={layout} />
      <User x={layout.user.x} y={layout.user.y} label='the user' delay={200} steps={[2, 3, 4, 5]} />
      <Choice x={layout.choice.x} y={layout.choice.y} delay={400} steps={[2, 3, 5]} />
      <FolderCard {...layout.folder} name='_rusu/' delay={200}>
        <FigureText x={lines.caps.x} y={lines.caps.y} kind='path' delay={350}>
          PROJECT.md
        </FigureText>
        <FigureText x={files.caps.x} y={files.caps.y} kind='path' delay={350}>
          conventions/
        </FigureText>
        <TriggerRow
          x={lines.x}
          y={lines.fixed}
          width={lines.width}
          text='the fixed lines: a yes first'
          isFixed
          delay={420}
          steps={[1]}
        />
        <StepGate from={1} until={2}>
          <FigureText x={files.empty.x} y={files.empty.y} kind='note'>
            empty, until a part of the stack arrives
          </FigureText>
        </StepGate>
        {ROWS.map((row, index) => (
          <g key={row.file}>
            <StepGate from={row.from} until={row.until}>
              <Convention layout={layout} row={row} index={index} isStruck={false} step={row.from} />
            </StepGate>
            {row.until !== undefined && (
              <StepGate from={row.until}>
                <Convention layout={layout} row={row} index={index} isStruck step={row.until} />
              </StepGate>
            )}
          </g>
        ))}
      </FolderCard>
      <Arrivals layout={layout} />
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const ALivingSet = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);

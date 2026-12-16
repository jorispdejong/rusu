import { Actor } from '@/figure/agent/actor';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { FigureText } from '@/figure/look/figure-text';
import { DRAW, at, drawable } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { type Box, type Row, routeThrough } from '@/visual/pages/thoughts-in-progress/orchestration/parts';

export const WRITER = 'd07b';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const PROJECTS = ['shop/', 'move-abroad/'];

type Edge = { from: Point; to: Point; label: Point; anchor: 'middle' | 'end' };

export type GridLayout = {
  width: number;
  height: number;
  panel: Box;
  projectAt: (project: number) => Point;
  dayAt: (day: number) => Point;
  cellAt: (day: number, project: number) => Row;
  agentAt: (day: number) => Point;
  asleepAt: (day: number) => Point;
  edgeAt: (day: number) => Edge;
  enters: Point;
  pools: PoolSpot[];
};

const COLUMN = { start: 158, pitch: 153, width: 145 };
const WIDE_BOTTOM = 214;

export const WIDE_GRID: GridLayout = {
  width: 940,
  height: 250,
  panel: { x: 8, y: 16, width: 924, height: WIDE_BOTTOM - 16 },
  projectAt: project => ({ x: 28, y: 107 + project * 56 }),
  dayAt: day => ({ x: COLUMN.start + day * COLUMN.pitch + 14, y: 54 }),
  cellAt: (day, project) => ({ x: COLUMN.start + day * COLUMN.pitch, y: 82 + project * 56, width: COLUMN.width }),
  agentAt: day => ({ x: COLUMN.start + day * COLUMN.pitch + 118, y: 46 }),
  asleepAt: day => ({ x: COLUMN.start + day * COLUMN.pitch + 52, y: 54 }),
  edgeAt: day => {
    const x = COLUMN.start + day * COLUMN.pitch + COLUMN.width + 4;
    const isLast = day === DAYS.length - 1;
    return {
      from: { x, y: 28 },
      to: { x, y: WIDE_BOTTOM + 6 },
      label: { x: isLast ? x + 8 : x, y: WIDE_BOTTOM + 26 },
      anchor: isLast ? 'end' : 'middle',
    };
  },
  enters: { x: 40, y: 46 },
  pools: [
    { at: { x: 300, y: 110 }, r: 260, colour: 'mint' },
    { at: { x: 720, y: 160 }, r: 240, colour: 'cyan' },
  ],
};

const TALL_ROW = { start: 72, pitch: 82 };
const TALL_COLUMN = { start: 70, pitch: 140, width: 134 };

export const TALL_GRID: GridLayout = {
  width: 360,
  height: 506,
  panel: { x: 6, y: 16, width: 348, height: 474 },
  projectAt: project => ({ x: TALL_COLUMN.start + project * TALL_COLUMN.pitch + 8, y: 52 }),
  dayAt: day => ({ x: 24, y: TALL_ROW.start + day * TALL_ROW.pitch + 14 }),
  cellAt: (day, project) => ({
    x: TALL_COLUMN.start + project * TALL_COLUMN.pitch,
    y: TALL_ROW.start + day * TALL_ROW.pitch,
    width: TALL_COLUMN.width,
  }),
  agentAt: day => ({ x: 38, y: TALL_ROW.start + day * TALL_ROW.pitch + 43 }),
  asleepAt: day => ({ x: TALL_COLUMN.start + 8, y: TALL_ROW.start + day * TALL_ROW.pitch + 60 }),
  edgeAt: day => {
    const y = TALL_ROW.start + day * TALL_ROW.pitch + 69;
    return { from: { x: 22, y }, to: { x: 340, y }, label: { x: 340, y: y - 8 }, anchor: 'end' };
  },
  enters: { x: 38, y: 30 },
  pools: [
    { at: { x: 180, y: 150 }, r: 230, colour: 'mint' },
    { at: { x: 180, y: 380 }, r: 220, colour: 'cyan' },
  ],
};

export type DayEntry = { day: number; project: number; text: string; step: number };

export type Check = { day: number; step: number };

interface DayGridProps {
  layout: GridLayout;
  entries: DayEntry[];
  checks: Check[];
  asleep?: { days: number[]; step: number };
  stepStops: number[];
}

export const DayGrid = ({ layout, entries, checks, asleep, stepStops }: DayGridProps) => (
  <>
    <Pools pools={layout.pools} />
    <Place {...layout.panel} steps={[1]} />
    {PROJECTS.map((name, project) => (
      <Part key={name} steps={[1]}>
        <FigureText {...layout.projectAt(project)} kind='path' delay={200 + project * 160}>
          {name}
        </FigureText>
      </Part>
    ))}
    {DAYS.map((name, day) => (
      <Part key={name} steps={[1]}>
        <FigureText {...layout.dayAt(day)} delay={300 + day * 110}>
          {name}
        </FigureText>
      </Part>
    ))}
    {asleep?.days.map((day, index) => (
      <Part key={day} steps={[asleep.step]}>
        <FigureText {...layout.asleepAt(day)} kind='note' delay={index * 250}>
          asleep
        </FigureText>
      </Part>
    ))}
    {entries.map(({ day, project, text, step }) => (
      <FolderRow
        key={`${day}-${project}`}
        {...layout.cellAt(day, project)}
        name={text}
        owner='project'
        nameKind='thing'
        delay={project * 250}
        steps={[step]}
      />
    ))}
    {checks.map(({ day, step }, index) => {
      const edge = layout.edgeAt(day);
      const next = checks[index + 1]?.step;
      return (
        <Part key={day} steps={stepStops.map((_, at) => at + 1).filter(at => at >= step)} until={next}>
          <line
            x1={edge.from.x}
            y1={edge.from.y}
            x2={edge.to.x}
            y2={edge.to.y}
            {...drawable}
            strokeWidth='3'
            strokeLinecap='round'
            className={`stroke-mint ${DRAW}`}
            style={at(600)}
          />
          <FigureText {...edge.label} kind='note' anchor={edge.anchor} delay={800}>
            checked until
          </FigureText>
        </Part>
      );
    })}
    <Actor
      id={WRITER}
      route={routeThrough(
        layout.enters,
        DAYS.map((_, day) => layout.agentAt(day)),
      )}
      stepStops={stepStops}
      rest='stay'
      restStop={DAYS.length - 1}
      delay={0}
    />
  </>
);

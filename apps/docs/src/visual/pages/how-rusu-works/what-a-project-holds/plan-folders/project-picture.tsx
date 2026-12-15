import { Track } from '@/figure/drawings/flow';
import { Place } from '@/figure/drawings/place';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OwnerOutline } from '@/visual/pages/how-rusu-works/owner-outline';
import { type Box, capsuleBox, chipBox, openPlan } from '@/visual/pages/how-rusu-works/parts';
import { CHIP_HEIGHT, WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import { elbowPath } from './scene';

const ELBOW_INSET = 14;
const ELBOW_CORNER = 8;
const GROUP_PAD = 6;
const GROUP_NAME_INSET = 12;
const TEXT_DROP = 19.5;
const LINK_PERIOD_MS = 4200;

export type TreeRow = { id: string; label: string; level: number; y: number; parent?: string };

export type Columns = { treeX: number; indent: number; chipX: number };

export type Frame = {
  width: number;
  height: number;
  project: Box;
  outline: Box;
  work: Box;
  columns: Columns;
  codeNameY?: number;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const widthOf = (label: string): number => capsuleBox({ x: 0, y: 0, label }).width;

export const capsuleOfRow = (columns: Columns, row: TreeRow): Box => {
  const width = widthOf(row.label);
  return capsuleBox({ x: columns.treeX + row.level * columns.indent + width / 2, y: row.y, label: row.label });
};

export const chipOfRow = (columns: Columns, row: TreeRow, name: string, inset = 0): Box =>
  chipBox({ x: columns.chipX + inset, y: row.y }, name);

export const rowCentre = (row: TreeRow): number => row.y + CHIP_HEIGHT / 2;

export const linkPath = (columns: Columns, row: TreeRow, inset = 0): string => {
  const plan = capsuleOfRow(columns, row);
  return `M ${plan.x + plan.width} ${rowCentre(row)} L ${columns.chipX + inset} ${rowCentre(row)}`;
};

export const groupOfRows = (columns: Columns, first: TreeRow, last: TreeRow, right: number, inset = 0): Box => {
  const x = columns.chipX - GROUP_NAME_INSET * 2 + inset;
  const y = first.y - GROUP_PAD;
  return { x, y, width: right - x, height: last.y + CHIP_HEIGHT + GROUP_PAD * 2 - y };
};

interface FrameGroundProps {
  frame: Frame;
  steps?: number[];
}

export const FrameGround = ({ frame, steps }: FrameGroundProps) => (
  <>
    {frame.pools.map(pool => (
      <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
    ))}
    <Place {...frame.project} name='project' delay={100} steps={steps} />
    <Part steps={steps}>
      <rect {...frame.work} rx='18' className='fill-surface' />
      <rect
        {...frame.work}
        rx='18'
        fill={OWNER_COLOUR.project}
        fillOpacity='0.05'
        stroke={OWNER_COLOUR.project}
        strokeOpacity='0.4'
        strokeWidth='1.2'
      />
      <FigureText
        x={frame.work.x + 16}
        y={frame.codeNameY === undefined ? frame.work.y - 10 : frame.codeNameY + TEXT_DROP}
        kind='caps'
        className='fill-ink/55'
      >
        code
      </FigureText>
    </Part>
    <OwnerOutline {...frame.outline} owner='plans' label='plan folders' delay={150} steps={steps} />
  </>
);

interface CodeGroupProps {
  box: Box;
  name: string;
  nameY: number;
  delay?: number;
}

export const CodeGroup = ({ box, name, nameY, delay = 0 }: CodeGroupProps) => (
  <g className={FADE} style={at(delay)}>
    <rect
      {...box}
      rx='12'
      strokeWidth='1.2'
      fill={OWNER_COLOUR.project}
      fillOpacity='0.08'
      stroke={OWNER_COLOUR.project}
      strokeOpacity='0.4'
    />
    <text
      x={box.x + GROUP_NAME_INSET}
      y={nameY + TEXT_DROP}
      className='fill-ink/75 font-code text-[13.5px] font-semibold'
    >
      {name}
    </text>
  </g>
);

interface TreePartProps {
  rows: TreeRow[];
  all: TreeRow[];
  columns: Columns;
  delay?: number;
}

export const TreeEdges = ({ rows, all, columns, delay = 0 }: TreePartProps) => {
  const byId = new Map(all.map(row => [row.id, row]));
  return (
    <>
      {rows.map((row, index) => {
        const parent = row.parent ? byId.get(row.parent) : undefined;
        if (!parent) return null;
        const from = capsuleOfRow(columns, parent);
        const to = capsuleOfRow(columns, row);
        const x = from.x + ELBOW_INSET;
        return (
          <path
            key={row.id}
            d={elbowPath(
              [
                { x, y: from.y + from.height },
                { x, y: rowCentre(row) },
                { x: to.x, y: rowCentre(row) },
              ],
              ELBOW_CORNER,
            )}
            fill='none'
            strokeWidth='1.5'
            className={`stroke-ink/25 ${FADE}`}
            style={at(delay + index * 90)}
          />
        );
      })}
    </>
  );
};

interface TreeCapsulesProps {
  rows: TreeRow[];
  columns: Columns;
  delay?: number;
}

export const TreeCapsules = ({ rows, columns, delay = 0 }: TreeCapsulesProps) => (
  <PlanTree
    plans={rows.map(row => {
      const box = capsuleOfRow(columns, row);
      return openPlan(row.id, row.label, { x: box.x + box.width / 2, y: row.y });
    })}
    delay={delay}
  />
);

interface LinkProps {
  columns: Columns;
  row: TreeRow;
  inset?: number;
  delay?: number;
  steps?: number[];
}

export const Link = ({ columns, row, inset = 0, delay = 0, steps }: LinkProps) => (
  <Track
    d={linkPath(columns, row, inset)}
    owner='project'
    comets={1}
    periodMs={LINK_PERIOD_MS}
    delay={delay}
    steps={steps}
  />
);

interface OutgrownProps {
  box: Box;
  corner: number;
  delay: number;
}

export const Outgrown = ({ box, corner, delay }: OutgrownProps) => (
  <rect
    {...box}
    rx={corner}
    strokeWidth='1.8'
    strokeDasharray='5 4'
    className={`fill-coral/[0.06] stroke-coral ${FADE}`}
    style={at(delay)}
  />
);

interface ChipProps {
  columns: Columns;
  row: TreeRow;
  name: string;
  inset?: number;
  delay?: number;
}

export const Chip = ({ columns, row, name, inset = 0, delay = 0 }: ChipProps) => (
  <WorkChip x={columns.chipX + inset} y={row.y} name={name} delay={delay} />
);

import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

import { AgentBody } from '@/figure/agent/agent-body';
import { OWNER_COLOUR, type Owner } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';

const CORNER = 8;
const GROUP_CORNER = 9;
const GROUP_DASH = '3 3';
export const OUTSIDE_DASH = '4 4';
const NAME_BASELINE = 4.5;
const GROUP_NAME_BASELINE = 17;
const MAP_AGENT_SCALE = 0.72;

const NAME_FONTS = { file: 'font-code', thing: 'font-text' } as const;

export type NameKind = keyof typeof NAME_FONTS;

interface MapFrameProps {
  children: ReactNode;
}

export const MapFrame = ({ children }: MapFrameProps) => (
  <svg viewBox='0 0 300 184' width='300' height='184' fill='none' aria-hidden='true' className='h-auto max-w-full'>
    {children}
  </svg>
);

interface NameProps extends Point {
  kind: NameKind;
  children: string;
}

export const Name = ({ x, y, kind, children }: NameProps) => (
  <text x={x} y={y} textAnchor='middle' className={cn('fill-ink text-[12px] font-semibold', NAME_FONTS[kind])}>
    {children}
  </text>
);

export const PlaceName = ({ x, y, kind, children }: NameProps) => (
  <text x={x} y={y} className={cn('fill-ink/75 text-[12px] font-semibold', NAME_FONTS[kind])}>
    {children}
  </text>
);

interface PanelProps extends Box {
  corner: number;
}

export const ProjectPanel = ({ corner, ...box }: PanelProps) => (
  <rect {...box} rx={corner} className='fill-surface/78' />
);

export const FolderPanel = ({ corner, ...box }: PanelProps) => (
  <rect {...box} rx={corner} strokeWidth='1.5' className='fill-surface stroke-ink/8' />
);

interface FaintPartProps extends Box {
  corner?: number;
}

export const FaintPart = ({ corner = CORNER, ...box }: FaintPartProps) => (
  <rect {...box} rx={corner} className='fill-ink/6' />
);

interface LitPartProps extends Box {
  owner: Owner;
  corner?: number;
}

export const LitPart = ({ owner, corner = CORNER, ...box }: LitPartProps) => (
  <g>
    <rect {...box} rx={corner} className='fill-surface' />
    <rect
      {...box}
      rx={corner}
      fill={OWNER_COLOUR[owner]}
      fillOpacity='0.2'
      stroke={OWNER_COLOUR[owner]}
      strokeWidth='1.5'
    />
  </g>
);

interface NamedPartProps extends Box {
  owner: Owner;
  name: string;
  nameKind: NameKind;
}

export const NamedPart = ({ owner, name, nameKind, ...box }: NamedPartProps) => (
  <g>
    <LitPart {...box} owner={owner} />
    <Name x={box.x + box.width / 2} y={box.y + box.height / 2 + NAME_BASELINE} kind={nameKind}>
      {name}
    </Name>
  </g>
);

export const FaintGroup = (box: Box) => (
  <rect {...box} rx={GROUP_CORNER} strokeWidth='1.5' strokeDasharray={GROUP_DASH} className='stroke-ink/16' />
);

interface LitGroupProps extends Box {
  owner: Owner;
  name: string;
}

export const LitGroup = ({ owner, name, ...box }: LitGroupProps) => (
  <g>
    <rect
      {...box}
      rx={GROUP_CORNER}
      fill={OWNER_COLOUR[owner]}
      fillOpacity='0.1'
      stroke={OWNER_COLOUR[owner]}
      strokeWidth='1.5'
      strokeDasharray={GROUP_DASH}
    />
    <Name x={box.x + box.width / 2} y={box.y + GROUP_NAME_BASELINE} kind='thing'>
      {name}
    </Name>
  </g>
);

export const FaintOutside = (box: Box) => (
  <rect {...box} rx={CORNER} strokeWidth='1.5' strokeDasharray={OUTSIDE_DASH} className='stroke-ink/16' />
);

interface LitOutsideProps extends Box {
  owner: Owner;
  name: string;
}

export const LitOutside = ({ owner, name, ...box }: LitOutsideProps) => (
  <g>
    <rect
      {...box}
      rx={CORNER}
      fill={OWNER_COLOUR[owner]}
      fillOpacity='0.16'
      stroke={OWNER_COLOUR[owner]}
      strokeWidth='1.5'
      strokeDasharray={OUTSIDE_DASH}
    />
    <Name x={box.x + box.width / 2} y={box.y + box.height / 2 + NAME_BASELINE} kind='thing'>
      {name}
    </Name>
  </g>
);

export const MapAgent = ({ x, y }: Point) => (
  <g transform={`translate(${x} ${y}) scale(${MAP_AGENT_SCALE})`}>
    <AgentBody size='agent' />
  </g>
);

interface TailProps {
  points: Point[];
}

export const Tail = ({ points }: TailProps) => (
  <g className='fill-coral'>
    {points.map(({ x, y }, index) => (
      <circle key={index} cx={x} cy={y} r={1.4 + index * 0.35} fillOpacity={0.2 + (0.6 * index) / points.length} />
    ))}
  </g>
);

interface PointerProps {
  path: string;
  owner: Owner;
}

export const Pointer = ({ path, owner }: PointerProps) => (
  <path d={path} stroke={OWNER_COLOUR[owner]} strokeWidth='1.7' strokeLinecap='round' strokeLinejoin='round' />
);

const LINE_WIDTHS = [1, 1, 0.6];
const LINE_GAP = 13;

interface LinesProps {
  x: number;
  y: number;
  width: number;
  className: string;
}

export const Lines = ({ x, y, width, className }: LinesProps) => (
  <g className={className}>
    {LINE_WIDTHS.map((share, index) => (
      <rect key={index} x={x} y={y + index * LINE_GAP} width={width * share} height='5' rx='2.5' />
    ))}
  </g>
);

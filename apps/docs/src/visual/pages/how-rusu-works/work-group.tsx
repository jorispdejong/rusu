import { APPEAR, at } from '@/figure/motion';
import { OUTSIDE_DASH, OWNER_COLOUR, isOutside } from '@/figure/owner';
import { Part } from '@/figure/part';

export const CHIP_HEIGHT = 30;
const CHIP_SIZE = 12.5;
const CHIP_ROOM = 26;
const SPINE_INSET = 8;
const GROUP_NAME_INSET = 12;

export const chipWidth = (name: string): number => Math.round(name.length * CHIP_SIZE * 0.6 + CHIP_ROOM);

type Box = { x: number; y: number; width: number; height: number };

interface WorkChipProps {
  x: number;
  y: number;
  name: string;
  owner?: 'project' | 'engine' | 'outside';
  delay?: number;
  steps?: number[];
}

export const WorkChip = ({ x, y, name, owner = 'project', delay = 0, steps }: WorkChipProps) => {
  const width = chipWidth(name);
  const isAway = isOutside(owner);

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <rect
          x={x}
          y={y}
          width={width}
          height={CHIP_HEIGHT}
          rx='9'
          strokeWidth='1'
          strokeDasharray={isAway ? OUTSIDE_DASH : undefined}
          className={isAway ? 'fill-surface/60 stroke-ink/40' : 'fill-surface stroke-ink/12'}
        />
        {!isAway && (
          <rect x={x + SPINE_INSET} y={y + 8} width='3' height={CHIP_HEIGHT - 16} rx='1.5' fill={OWNER_COLOUR[owner]} />
        )}
        <text
          x={isAway ? x + CHIP_ROOM / 2 : x + SPINE_INSET + 10}
          y={y + 19.5}
          className='fill-ink font-code text-[12.5px] font-medium'
        >
          {name}
        </text>
      </g>
    </Part>
  );
};

interface WorkGroupProps extends Box {
  name: string;
  nameAt?: { x: number; y: number };
  delay?: number;
  steps?: number[];
}

export const WorkGroup = ({ x, y, width, height, name, nameAt, delay = 0, steps }: WorkGroupProps) => (
  <Part steps={steps}>
    <g className={APPEAR} style={at(delay)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx='12'
        strokeWidth='1.2'
        fill={OWNER_COLOUR.project}
        fillOpacity='0.08'
        stroke={OWNER_COLOUR.project}
        strokeOpacity='0.4'
      />
      <text
        x={nameAt?.x ?? x + GROUP_NAME_INSET}
        y={nameAt?.y ?? y + height / 2 + 4.5}
        className='fill-ink/75 font-code text-[12.5px] font-semibold'
      >
        {name}/
      </text>
    </g>
  </Part>
);

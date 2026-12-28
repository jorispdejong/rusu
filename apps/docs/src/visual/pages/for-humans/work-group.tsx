import { APPEAR, at } from '@/figure/look/motion';
import { OUTSIDE_DASH, OWNER_COLOUR, isOutside } from '@/figure/look/owner';
import type { Box } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';

export const CHIP_HEIGHT = 30;
export const CHIP_CORNER = 9;
export const CHIP_TEXT_SIZE = 13.5;
export const GROUP_CORNER = 12;
export const GROUP_NAME_INSET = 12;
const CHIP_ROOM = 26;
const SPINE_INSET = 8;

export const chipWidth = (name: string): number => Math.round(monoWidth(name, CHIP_TEXT_SIZE) + CHIP_ROOM);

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
          rx={CHIP_CORNER}
          strokeWidth='1'
          strokeDasharray={isAway ? OUTSIDE_DASH : undefined}
          className={isAway ? 'fill-surface/60 stroke-ink/40' : 'fill-surface stroke-ink/12'}
        />
        {!isAway && (
          <rect x={x + SPINE_INSET} y={y + 8} width='3' height={CHIP_HEIGHT - 16} rx='1.5' fill={OWNER_COLOUR[owner]} />
        )}
        <text
          x={isAway ? x + CHIP_ROOM / 2 : x + SPINE_INSET + 10}
          y={y + 20}
          className='fill-ink font-code text-[13.5px] font-medium'
        >
          {name}
        </text>
      </g>
    </Part>
  );
};

interface GroupBoxProps {
  box: Box;
}

export const GroupBox = ({ box }: GroupBoxProps) => (
  <rect
    {...box}
    rx={GROUP_CORNER}
    strokeWidth='1.2'
    fill={OWNER_COLOUR.project}
    fillOpacity='0.08'
    stroke={OWNER_COLOUR.project}
    strokeOpacity='0.4'
  />
);

interface WorkGroupProps extends Box {
  name: string;
  delay?: number;
  steps?: number[];
}

export const WorkGroup = ({ x, y, width, height, name, delay = 0, steps }: WorkGroupProps) => (
  <Part steps={steps}>
    <g className={APPEAR} style={at(delay)}>
      <GroupBox box={{ x, y, width, height }} />
      <text
        x={x + GROUP_NAME_INSET}
        y={y + height / 2 + 5}
        className='fill-ink/75 font-code text-[13.5px] font-semibold'
      >
        {name}/
      </text>
    </g>
  </Part>
);

import { cn } from '@rusu/ui/class-names';

import { APPEAR, at } from '@/figure/look/motion';
import { OWNER_COLOUR, type Owner } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';

export const BLOCK_HEIGHT = 36;
export const BLOCK_CORNER = 10;
const BASELINE = 23;

const NAME_LOOK = {
  file: 'font-code text-[14.5px] font-medium',
  thing: 'font-text text-[15px] font-semibold',
} as const;

interface BlockProps {
  x: number;
  y: number;
  width: number;
  name: string;
  owner: Owner;
  nameKind?: keyof typeof NAME_LOOK;
  delay?: number;
  steps?: number[];
}

export const Block = ({ x, y, width, name, owner, nameKind = 'file', delay = 0, steps }: BlockProps) => {
  const colour = OWNER_COLOUR[owner];

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <rect x={x} y={y} width={width} height={BLOCK_HEIGHT} rx={BLOCK_CORNER} className='fill-surface' />
        <rect
          x={x}
          y={y}
          width={width}
          height={BLOCK_HEIGHT}
          rx={BLOCK_CORNER}
          fill={colour}
          fillOpacity='0.16'
          stroke={colour}
          strokeOpacity='0.5'
          strokeWidth='1.2'
        />
        <text x={x + width / 2} y={y + BASELINE} textAnchor='middle' className={cn('fill-ink', NAME_LOOK[nameKind])}>
          {name}
        </text>
      </g>
    </Part>
  );
};

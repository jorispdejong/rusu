import { cn } from '@rusu/ui/class-names';

import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

export type OutlineOwner = 'engine' | 'project' | 'user' | 'plans' | 'agent';

const STROKE: Record<OutlineOwner, string> = {
  engine: 'stroke-blue',
  project: 'stroke-cyan',
  user: 'stroke-ink/55',
  plans: 'stroke-[color-mix(in_oklab,var(--color-mint)_75%,var(--color-ink))]',
  agent: 'stroke-coral',
};

const INK: Record<OutlineOwner, string> = {
  engine: 'fill-blue',
  project: 'fill-[color-mix(in_oklab,var(--color-cyan)_55%,var(--color-ink))]',
  user: 'fill-ink/70',
  plans: 'fill-[color-mix(in_oklab,var(--color-mint)_45%,var(--color-ink))]',
  agent: 'fill-[color-mix(in_oklab,var(--color-coral)_75%,var(--color-ink))]',
};

const DOTS = '2 5';
const LABEL_INSET = 18;
const LABEL_SIZE = 13.5;
const LABEL_ROOM = 8;
const CAPS_UNIT = 0.8;

interface OwnerOutlineProps {
  x: number;
  y: number;
  width: number;
  height: number;
  owner: OutlineOwner;
  label: string;
  delay?: number;
  steps?: number[];
}

export const OwnerOutline = ({ x, y, width, height, owner, label, delay = 0, steps }: OwnerOutlineProps) => {
  const labelWidth = label.length * LABEL_SIZE * CAPS_UNIT + LABEL_ROOM * 2;

  return (
    <Part steps={steps}>
      <g className={FADE} style={at(delay)}>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx='14'
          fill='none'
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeDasharray={DOTS}
          className={STROKE[owner]}
        />
        <rect
          x={x + LABEL_INSET - LABEL_ROOM}
          y={y - 10}
          width={labelWidth}
          height='20'
          rx='10'
          className='fill-surface'
        />
        <text
          x={x + LABEL_INSET}
          y={y + 5}
          className={cn('font-text text-[13.5px] font-bold tracking-[0.13em] uppercase', INK[owner])}
        >
          {label}
        </text>
      </g>
    </Part>
  );
};

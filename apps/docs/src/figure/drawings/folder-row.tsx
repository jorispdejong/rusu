import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { APPEAR, at } from '@/figure/look/motion';
import { OWNER_COLOUR, type Owner } from '@/figure/look/owner';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';

export const ROW_HEIGHT = 40;
export const NAME_SIZE = 14.5;
export const NAME_INSET = 30;
const SPINE_INSET = 13;
const BASELINE = 25;
const CHECK_INSET = 20;

export type RowState = 'standing' | 'holds' | 'struck';

export type RowName = 'file' | 'thing' | 'heading';

const NAME_LOOK: Record<RowName, string> = {
  file: 'font-code text-[14.5px] font-medium',
  thing: 'font-text text-[15px] font-semibold',
  heading: 'font-display text-[15.5px] font-semibold tracking-[-0.01em]',
};

interface HoldsCheckProps {
  x: number;
  y: number;
}

export const HoldsCheck = ({ x, y }: HoldsCheckProps) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r='9' className='fill-mint stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]' />
    <path
      d='M -4 0.2 L -1.2 3 L 4.2 -2.8'
      fill='none'
      strokeWidth='1.8'
      strokeLinecap='round'
      strokeLinejoin='round'
      className='stroke-ink'
    />
  </g>
);

interface FolderRowProps {
  x: number;
  y: number;
  width: number;
  name: string;
  owner: Owner;
  note?: string;
  nameKind?: RowName;
  state?: RowState;
  delay?: number;
  steps?: number[];
}

export const FolderRow = ({
  x,
  y,
  width,
  name,
  owner,
  note,
  nameKind = 'file',
  state = 'standing',
  delay = 0,
  steps,
}: FolderRowProps) => {
  const spineId = useId();
  const isStruck = state === 'struck';
  const colour = OWNER_COLOUR[owner];

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <linearGradient id={spineId} x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor={colour} stopOpacity='0.65' />
            <stop offset='1' stopColor={colour} />
          </linearGradient>
        </defs>
        <g opacity={isStruck ? 0.45 : 1}>
          <rect
            x={x}
            y={y}
            width={width}
            height={ROW_HEIGHT}
            rx='12'
            className={cn('fill-ink/[0.035] dark:fill-ink/[0.06]', isStruck && 'fill-none')}
          />
          <rect x={x + SPINE_INSET} y={y + 11} width='5' height={ROW_HEIGHT - 22} rx='2.5' fill={`url(#${spineId})`} />
          <text x={x + NAME_INSET} y={y + BASELINE} className={cn('fill-ink', NAME_LOOK[nameKind])}>
            {name}
          </text>
          {isStruck && (
            <line
              x1={x + NAME_INSET - 3}
              x2={x + NAME_INSET + monoWidth(name, NAME_SIZE) + 3}
              y1={y + BASELINE - 5}
              y2={y + BASELINE - 5}
              strokeWidth='1.5'
              className='stroke-ink'
            />
          )}
          {note && (
            <text
              x={x + width - (state === 'holds' ? CHECK_INSET * 2 + 4 : 16)}
              y={y + BASELINE}
              textAnchor='end'
              className='fill-ink/55 font-text text-[14px] font-medium'
            >
              {note}
            </text>
          )}
        </g>
        {state === 'holds' && <HoldsCheck x={x + width - CHECK_INSET} y={y + ROW_HEIGHT / 2} />}
      </g>
    </Part>
  );
};

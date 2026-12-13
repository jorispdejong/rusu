import { useId } from 'react';

import { SoftShadow } from '@/figure/depth';
import { APPEAR, at } from '@/figure/motion';
import { OWNER_COLOUR, type Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import { monoWidth } from '@/figure/text-width';

const HEIGHT = 40;
const LABEL_SIZE = 14.5;
const SIDE_ROOM = 44;
const NOTE_GAP = 22;

interface DiffBadgeProps {
  x: number;
  y: number;
  label: string;
  owner: Owner;
  note?: string;
  delay?: number;
  steps?: number[];
}

export const DiffBadge = ({ x, y, label, owner, note, delay = 0, steps }: DiffBadgeProps) => {
  const shadowId = useId();
  const tintId = useId();
  const colour = OWNER_COLOUR[owner];
  const width = Math.round(monoWidth(label, LABEL_SIZE) + SIDE_ROOM);
  const left = x - width / 2;
  const top = y - HEIGHT / 2;

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={10} blur={12} />
          <linearGradient id={tintId} x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stopColor={colour} stopOpacity='0.06' />
            <stop offset='1' stopColor={colour} stopOpacity='0.22' />
          </linearGradient>
        </defs>
        <rect
          x={left}
          y={top}
          width={width}
          height={HEIGHT}
          rx={HEIGHT / 2}
          filter={`url(#${shadowId})`}
          className='fill-surface'
        />
        <rect
          x={left}
          y={top}
          width={width}
          height={HEIGHT}
          rx={HEIGHT / 2}
          fill={`url(#${tintId})`}
          stroke={colour}
          strokeWidth='2'
        />
        <text x={x} y={y + 5} textAnchor='middle' className='fill-ink font-code text-[14.5px] font-semibold'>
          {label}
        </text>
        {note && (
          <text
            x={x}
            y={y + HEIGHT / 2 + NOTE_GAP}
            textAnchor='middle'
            className='fill-ink/60 font-text text-[14px] font-medium'
          >
            {note}
          </text>
        )}
      </g>
    </Part>
  );
};

const BAR_HEIGHT = 34;

interface SplitBarProps {
  x: number;
  y: number;
  width: number;
  before: string;
  since: string;
  owner: Owner;
  delay?: number;
  steps?: number[];
}

export const SplitBar = ({ x, y, width, before, since, owner, delay = 0, steps }: SplitBarProps) => {
  const colour = OWNER_COLOUR[owner];
  const half = width / 2;
  const top = y - BAR_HEIGHT / 2;

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <rect
          x={x - half}
          y={top}
          width={half - 3}
          height={BAR_HEIGHT}
          rx='10'
          fill={colour}
          fillOpacity='0.1'
          stroke={colour}
          strokeOpacity='0.5'
        />
        <rect
          x={x + 3}
          y={top}
          width={half - 3}
          height={BAR_HEIGHT}
          rx='10'
          fill={colour}
          fillOpacity='0.22'
          stroke={colour}
          strokeOpacity='0.7'
        />
        <text
          x={x - half / 2}
          y={y + 5}
          textAnchor='middle'
          className='fill-ink/75 font-text text-[13.5px] font-semibold'
        >
          {before}
        </text>
        <text x={x + half / 2} y={y + 5} textAnchor='middle' className='fill-ink font-text text-[13.5px] font-semibold'>
          {since}
        </text>
        <line
          x1={x}
          x2={x}
          y1={top - 10}
          y2={top + BAR_HEIGHT + 10}
          strokeWidth='3'
          strokeLinecap='round'
          className='stroke-mint'
        />
        <circle
          cx={x}
          cy={top - 10}
          r='6'
          fill='none'
          strokeWidth='1.5'
          data-alive=''
          className='origin-center animate-[figure-ping_2.4s_ease-out_infinite] stroke-mint [transform-box:fill-box]'
        />
        <circle
          cx={x}
          cy={top - 10}
          r='5'
          className='fill-mint stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'
        />
      </g>
    </Part>
  );
};

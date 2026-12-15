import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, at } from '@/figure/look/motion';
import { OUTSIDE_DASH, OWNER_COLOUR, type Owner, isOutside } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';

const THICKNESS = 14;
const LABEL_GAP = 34;

const point = (x: number, y: number): string => `${x},${y}`;

interface LayerProps {
  x: number;
  y: number;
  width: number;
  depth: number;
  skew: number;
  owner: Owner;
  name?: string;
  note?: string;
  isLabelAbove?: boolean;
  delay?: number;
  steps?: number[];
}

export const Layer = ({
  x,
  y,
  width,
  depth,
  skew,
  owner,
  name,
  note,
  isLabelAbove = false,
  delay = 0,
  steps,
}: LayerProps) => {
  const shadowId = useId();
  const topId = useId();
  const colour = OWNER_COLOUR[owner];
  const isAway = isOutside(owner);
  const backLeft = { x: x + skew, y };
  const backRight = { x: x + width + skew, y };
  const frontRight = { x: x + width, y: y + depth };
  const frontLeft = { x, y: y + depth };
  const top = [backLeft, backRight, frontRight, frontLeft].map(corner => point(corner.x, corner.y)).join(' ');
  const front = [
    point(frontLeft.x, frontLeft.y),
    point(frontRight.x, frontRight.y),
    point(frontRight.x, frontRight.y + THICKNESS),
    point(frontLeft.x, frontLeft.y + THICKNESS),
  ].join(' ');
  const side = [
    point(frontRight.x, frontRight.y),
    point(backRight.x, backRight.y),
    point(backRight.x, backRight.y + THICKNESS),
    point(frontRight.x, frontRight.y + THICKNESS),
  ].join(' ');
  const labelX = isLabelAbove ? backLeft.x : backRight.x + LABEL_GAP;
  const labelY = isLabelAbove ? y - (note ? 40 : 18) : y + depth / 2;

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={18} blur={16} />
          <linearGradient id={topId} x1='0' y1='0' x2='0.3' y2='1'>
            <stop offset='0' stopColor={colour} stopOpacity='0.16' />
            <stop offset='1' stopColor={colour} stopOpacity='0.42' />
          </linearGradient>
        </defs>
        {isAway ? (
          <polygon
            points={top}
            fill='none'
            strokeDasharray={OUTSIDE_DASH}
            strokeWidth='1.5'
            className='stroke-ink/45'
          />
        ) : (
          <g>
            <g filter={`url(#${shadowId})`}>
              <polygon points={top} className='fill-surface' />
              <polygon points={front} className='fill-surface' />
              <polygon points={side} className='fill-surface' />
            </g>
            <polygon points={top} fill={`url(#${topId})`} />
            <polygon points={front} fill={colour} fillOpacity='0.55' />
            <polygon points={side} fill={colour} fillOpacity='0.35' />
            <line
              x1={backLeft.x}
              y1={backLeft.y}
              x2={backRight.x}
              y2={backRight.y}
              strokeWidth='1.5'
              strokeLinecap='round'
              className='stroke-white/80 dark:stroke-ink/20'
            />
          </g>
        )}
        {name && (
          <text
            x={labelX}
            y={labelY - (note ? 4 : -5)}
            className={cn(
              'font-text text-[13.5px] font-bold tracking-[0.13em] uppercase',
              owner === 'engine' ? 'fill-blue' : 'fill-ink',
            )}
          >
            {name}
          </text>
        )}
        {note && (
          <text x={labelX} y={labelY + 18} className='fill-ink/60 font-text text-[14px] font-medium'>
            {note}
          </text>
        )}
      </g>
    </Part>
  );
};

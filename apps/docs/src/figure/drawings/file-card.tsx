import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, at } from '@/figure/look/motion';
import { OUTSIDE_DASH, OWNER_COLOUR, type Owner, isOutside } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';

import { type RowState } from './folder-row';
import { HoldsCheck } from './holds-check';

export const CARD_CORNER = 13;

const HEIGHT = 44;
const NAME_SIZE = 14.5;
const NAME_INSET = 26;
const SIDE_ROOM = 46;
const BASELINE = 27;
const CHECK_ROOM = 26;
const NOTE_GAP = 22;

export const fileWidth = (name: string, state: RowState = 'standing'): number =>
  Math.round(monoWidth(name, NAME_SIZE) + SIDE_ROOM + (state === 'holds' ? CHECK_ROOM : 0));

export const cardBox = (at: Point, name: string): Box => ({ ...at, width: fileWidth(name), height: HEIGHT });

interface FileCardProps {
  x: number;
  y: number;
  name: string;
  owner: Owner;
  note?: string;
  width?: number;
  state?: RowState;
  delay?: number;
  steps?: number[];
}

export const FileCard = ({ x, y, name, owner, note, width, state = 'standing', delay = 0, steps }: FileCardProps) => {
  const shadowId = useId();
  const spineId = useId();
  const cardWidth = width ?? fileWidth(name, state);
  const isStruck = state === 'struck';
  const isAway = isOutside(owner);
  const colour = OWNER_COLOUR[owner];

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={8} blur={9} />
          <linearGradient id={spineId} x1='0' y1='0' x2='0' y2='1'>
            <stop offset='0' stopColor={colour} stopOpacity='0.6' />
            <stop offset='1' stopColor={colour} />
          </linearGradient>
        </defs>
        <g opacity={isStruck ? 0.45 : 1}>
          <rect
            x={x}
            y={y}
            width={cardWidth}
            height={HEIGHT}
            rx={CARD_CORNER}
            filter={isAway || isStruck ? undefined : `url(#${shadowId})`}
            strokeDasharray={isAway ? OUTSIDE_DASH : undefined}
            className={cn(
              isAway || isStruck ? 'fill-surface/30 stroke-ink/40' : 'fill-surface stroke-ink/6 dark:stroke-ink/12',
            )}
          />
          {!isAway && <rect x={x + 11} y={y + 12} width='5' height={HEIGHT - 24} rx='2.5' fill={`url(#${spineId})`} />}
          <text x={x + NAME_INSET} y={y + BASELINE} className='fill-ink font-code text-[14.5px] font-medium'>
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
        </g>
        {state === 'holds' && <HoldsCheck x={x + cardWidth - 20} y={y + HEIGHT / 2} />}
        {note && (
          <text
            x={x + cardWidth / 2}
            y={y + HEIGHT + NOTE_GAP}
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

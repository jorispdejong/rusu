import { type ReactNode, useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';

const TAB_HEIGHT = 36;
const TAB_OVERLAP = 14;
const TAB_ROOM = 58;
export const FOLDER_CORNER = 24;
const NAME_SIZE = 16;
const GLOW_REACH = 1.45;

const bodyOf = (x: number, y: number, width: number, height: number): string =>
  [
    `M ${x} ${y}`,
    `H ${x + width - FOLDER_CORNER}`,
    `Q ${x + width} ${y} ${x + width} ${y + FOLDER_CORNER}`,
    `V ${y + height - FOLDER_CORNER}`,
    `Q ${x + width} ${y + height} ${x + width - FOLDER_CORNER} ${y + height}`,
    `H ${x + FOLDER_CORNER}`,
    `Q ${x} ${y + height} ${x} ${y + height - FOLDER_CORNER}`,
    'Z',
  ].join(' ');

const tabOf = (x: number, y: number, width: number): string =>
  [
    `M ${x} ${y + TAB_HEIGHT}`,
    `V ${y + 14}`,
    `Q ${x} ${y} ${x + 14} ${y}`,
    `H ${x + width - 14}`,
    `Q ${x + width} ${y} ${x + width} ${y + 14}`,
    `V ${y + TAB_HEIGHT}`,
    'Z',
  ].join(' ');

interface FolderCardProps {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  note?: string;
  delay?: number;
  steps?: number[];
  children?: ReactNode;
}

export const FolderCard = ({ x, y, width, height, name, note, delay = 0, steps, children }: FolderCardProps) => {
  const shadowId = useId();
  const glowId = useId();
  const sheenId = useId();
  const iconId = useId();
  const tabWidth = monoWidth(name, NAME_SIZE) + TAB_ROOM;
  const top = y + TAB_HEIGHT - TAB_OVERLAP;
  const bodyHeight = height - TAB_HEIGHT + TAB_OVERLAP;

  return (
    <Part steps={steps}>
      <defs>
        <SoftShadow id={shadowId} lift={22} blur={24} />
        <radialGradient id={glowId}>
          <stop offset='0' stopColor='var(--color-mint)' style={{ stopOpacity: 'var(--figure-glow)' }} />
          <stop offset='0.55' stopColor='var(--color-cyan)' stopOpacity='0.12' />
          <stop offset='1' stopColor='var(--color-cyan)' stopOpacity='0' />
        </radialGradient>
        <linearGradient id={sheenId} x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='var(--color-white)' stopOpacity='0.9' />
          <stop offset='0.4' stopColor='var(--color-white)' stopOpacity='0' />
        </linearGradient>
        <linearGradient id={iconId} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='var(--color-blue)' />
          <stop offset='1' stopColor='var(--color-cyan)' />
        </linearGradient>
      </defs>
      <ellipse
        cx={x + width / 2}
        cy={y + height / 2}
        rx={(width / 2) * GLOW_REACH}
        ry={(height / 2) * GLOW_REACH}
        fill={`url(#${glowId})`}
        aria-hidden='true'
        data-alive=''
        className={cn('origin-center animate-breathe [transform-box:fill-box]', FADE)}
        style={at(delay)}
      />
      <g className={APPEAR} style={at(delay)}>
        <g filter={`url(#${shadowId})`}>
          <path d={tabOf(x, y, tabWidth)} className='fill-surface' />
          <path d={bodyOf(x, top, width, bodyHeight)} className='fill-surface' />
        </g>
        <path d={bodyOf(x, top, width, bodyHeight)} fill={`url(#${sheenId})`} className='dark:opacity-0' />
        <path d={bodyOf(x, top, width, bodyHeight)} fill='none' className='stroke-ink/6 dark:stroke-ink/12' />
        <rect x={x + 18} y={y + 11} width='18' height='14' rx='4' fill={`url(#${iconId})`} />
        <rect x={x + 18} y={y + 9} width='9' height='5' rx='2' fill={`url(#${iconId})`} />
        <text x={x + 46} y={y + 24} className='fill-ink font-code text-[16px] font-semibold'>
          {name}
        </text>
        {note && (
          <text
            x={x + width - 22}
            y={top + 30}
            textAnchor='end'
            className='fill-ink/55 font-text text-[13.5px] font-semibold tracking-[0.12em] uppercase'
          >
            {note}
          </text>
        )}
      </g>
      {children}
    </Part>
  );
};

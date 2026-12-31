import { cn } from '@rusu/ui/class-names';

import { LINE_CORNER, wrapText } from '@/figure/drawings/sheet-layout';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';

const TEXT_INSET = 26;
const CHECK_ROOM = 34;
const CHAR_WIDTH = 7.2;
const ROW = 21;
const PAD = 9;
const BASELINE = 21;
const MARK_DROP = 16;

export const RULE_LOOK = 'fill-ink/85 font-text text-[14px] font-medium';

const rowsOf = (text: string, width: number): string[] =>
  wrapText(text, Math.floor((width - TEXT_INSET - CHECK_ROOM) / CHAR_WIDTH));

export const rowHeight = (texts: string[], width: number): number =>
  Math.max(...texts.map(text => rowsOf(text, width).length)) * ROW + PAD * 2;

export const markOf = (box: Box): Point => ({
  x: box.x + box.width - 17,
  y: box.y + MARK_DROP,
});

export const textAt = (box: Box): Point => ({ x: box.x + TEXT_INSET, y: box.y + BASELINE });

interface RowBandProps {
  box: Box;
}

export const RowBand = ({ box }: RowBandProps) => (
  <rect
    x={box.x}
    y={box.y}
    width={box.width}
    height={box.height}
    rx={LINE_CORNER}
    className='fill-ink/[0.035] dark:fill-ink/[0.06]'
  />
);

interface LinkArrowProps {
  box: Box;
}

export const LinkArrow = ({ box }: LinkArrowProps) => (
  <path
    d={`M ${box.x + 9} ${box.y + MARK_DROP} h 9 m -3.5 -3.5 l 3.5 3.5 l -3.5 3.5`}
    fill='none'
    stroke={OWNER_COLOUR.project}
    strokeWidth='1.8'
    strokeLinecap='round'
    strokeLinejoin='round'
  />
);

interface RowTextProps {
  box: Box;
  text: string;
  kind?: 'rule' | 'link';
  isStruck?: boolean;
}

export const RowText = ({ box, text, kind = 'rule', isStruck = false }: RowTextProps) => {
  const start = textAt(box);

  return (
    <g opacity={isStruck ? 0.45 : 1}>
      {kind === 'link' ? (
        <LinkArrow box={box} />
      ) : (
        <circle cx={box.x + 13} cy={box.y + MARK_DROP} r='3' fill={OWNER_COLOUR.project} />
      )}
      <text
        {...start}
        className={cn(
          'font-text text-[14px] font-medium',
          kind === 'link' ? 'fill-ink underline decoration-ink/30 underline-offset-4' : 'fill-ink/85',
          isStruck && 'line-through',
        )}
      >
        {rowsOf(text, box.width).map((row, index) => (
          <tspan key={row} x={start.x} dy={index === 0 ? 0 : ROW}>
            {row}
          </tspan>
        ))}
      </text>
    </g>
  );
};

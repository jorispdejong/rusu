import { cn } from '@rusu/ui/class-names';

import { type LineBox, wrapText } from '@/figure/drawings/sheet-layout';
import { OWNER_COLOUR } from '@/figure/look/owner';

const TEXT_INSET = 26;
const CHECK_ROOM = 34;
const CHAR_WIDTH = 7.2;
const ROW = 21;
const PAD = 9;
const BASELINE = 21;
const MARK_DROP = 16;

export const rowsOf = (text: string, width: number): string[] =>
  wrapText(text, Math.floor((width - TEXT_INSET - CHECK_ROOM) / CHAR_WIDTH));

export const rowHeight = (texts: string[], width: number): number =>
  Math.max(...texts.map(text => rowsOf(text, width).length)) * ROW + PAD * 2;

export const markOf = (box: LineBox): { x: number; y: number } => ({
  x: box.x + box.width - 17,
  y: box.y + MARK_DROP,
});

interface RowBandProps {
  box: LineBox;
  isStruck?: boolean;
}

export const RowBand = ({ box, isStruck = false }: RowBandProps) => (
  <rect
    x={box.x}
    y={box.y}
    width={box.width}
    height={box.height}
    rx='11'
    className={cn(isStruck ? 'fill-none' : 'fill-ink/[0.035] dark:fill-ink/[0.06]')}
  />
);

interface RowTextProps {
  box: LineBox;
  text: string;
  kind?: 'rule' | 'link';
  isStruck?: boolean;
}

export const RowText = ({ box, text, kind = 'rule', isStruck = false }: RowTextProps) => {
  const colour = OWNER_COLOUR.project;
  const markY = box.y + MARK_DROP;
  const textX = box.x + TEXT_INSET;

  return (
    <g opacity={isStruck ? 0.45 : 1}>
      {kind === 'link' ? (
        <path
          d={`M ${box.x + 9} ${markY} h 9 m -3.5 -3.5 l 3.5 3.5 l -3.5 3.5`}
          fill='none'
          stroke={colour}
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      ) : (
        <circle cx={box.x + 13} cy={markY} r='3' fill={colour} />
      )}
      <text
        x={textX}
        y={box.y + BASELINE}
        className={cn(
          'font-text text-[14px] font-medium',
          kind === 'link' ? 'fill-ink underline decoration-ink/30 underline-offset-4' : 'fill-ink/85',
          isStruck && 'line-through',
        )}
      >
        {rowsOf(text, box.width).map((row, index) => (
          <tspan key={row} x={textX} dy={index === 0 ? 0 : ROW}>
            {row}
          </tspan>
        ))}
      </text>
    </g>
  );
};

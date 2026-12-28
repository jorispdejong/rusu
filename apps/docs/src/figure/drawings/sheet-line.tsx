import { cn } from '@rusu/ui/class-names';

import { APPEAR, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

import type { RowState } from './folder-row';
import { HoldsCheck } from './holds-check';
import { LINE_CORNER, type LineBox, type SheetLineKind, boxHeight, isBoxed, lineRows, textInset } from './sheet-layout';

const BOXED_BASELINE = 21;
const PLAIN_BASELINE = 16;
const MARK_DROP = 16;

const PLAIN_LOOK: Record<SheetLineKind, string> = {
  rule: '',
  link: '',
  name: 'fill-ink font-text text-[15px] font-semibold',
  note: 'fill-ink/65 font-text text-[14px] font-medium',
  quote: 'fill-ink font-text text-[15px] font-medium italic',
  mono: 'fill-ink font-code text-[14px] font-medium',
};

export type LineLook = { text: string; kind?: SheetLineKind; state?: RowState; steps?: number[] };

interface SheetLineViewProps {
  line: LineLook;
  defaultKind: SheetLineKind;
  box: LineBox;
  colour: string;
  delay: number;
}

export const SheetLineView = ({ line, defaultKind, box, colour, delay }: SheetLineViewProps) => {
  const kind = line.kind ?? defaultKind;
  const isStruck = line.state === 'struck';
  const markY = box.y + MARK_DROP;
  const textX = box.x + textInset(kind);
  const baseline = box.y + (isBoxed(kind) ? BOXED_BASELINE : PLAIN_BASELINE);
  const rowHeight = isBoxed(kind) ? 21 : 22;
  const rows = lineRows(kind, line.text, box.width);

  return (
    <Part steps={line.steps}>
      <g className={APPEAR} style={at(delay)}>
        <g opacity={isStruck ? 0.45 : 1}>
          {isBoxed(kind) && (
            <rect
              x={box.x}
              y={box.y}
              width={box.width}
              height={boxHeight(kind, rows.length)}
              rx={LINE_CORNER}
              className={cn(isStruck ? 'fill-none' : 'fill-ink/[0.035] dark:fill-ink/[0.06]')}
            />
          )}
          {kind === 'link' && (
            <path
              d={`M ${box.x + 9} ${markY} h 9 m -3.5 -3.5 l 3.5 3.5 l -3.5 3.5`}
              fill='none'
              stroke={colour}
              strokeWidth='1.8'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          )}
          {kind === 'rule' && <circle cx={box.x + 13} cy={markY} r='3' fill={colour} />}
          <text
            x={textX}
            y={baseline}
            className={cn(
              isBoxed(kind) ? 'font-text text-[14px] font-medium' : PLAIN_LOOK[kind],
              kind === 'link' && 'fill-ink underline decoration-ink/30 underline-offset-4',
              kind === 'rule' && 'fill-ink/85',
              isStruck && 'line-through',
            )}
          >
            {rows.map((row, index) => (
              <tspan key={`${index}-${row}`} x={textX} dy={index === 0 ? 0 : rowHeight}>
                {row}
              </tspan>
            ))}
          </text>
        </g>
        {line.state === 'holds' && <HoldsCheck x={box.x + box.width - 17} y={markY} />}
      </g>
    </Part>
  );
};

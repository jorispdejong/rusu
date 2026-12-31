import { cn } from '@rusu/ui/class-names';

import { APPEAR, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import type { RowState } from './folder-row';
import { HoldsCheck } from './holds-check';
import {
  LINE_CORNER,
  type LineBox,
  type SheetLineKind,
  boxHeight,
  isBoxed,
  lineMarkAt,
  lineRows,
  lineTextAt,
  rowHeight,
} from './sheet-layout';

export const RULE_LOOK = 'fill-ink/85 font-text text-[14px] font-medium';

export const LINK_LOOK = 'fill-ink underline decoration-ink/30 underline-offset-4';

const LOOK: Record<SheetLineKind, string> = {
  rule: RULE_LOOK,
  link: `${LINK_LOOK} font-text text-[14px] font-medium`,
  name: 'fill-ink font-text text-[15px] font-semibold',
  note: 'fill-ink/65 font-text text-[14px] font-medium',
  quote: 'fill-ink font-text text-[15px] font-medium italic',
  mono: 'fill-ink font-code text-[14px] font-medium',
};

export type LineLook = { text: string; kind?: SheetLineKind; state?: RowState; steps?: number[] };

interface LineBandProps {
  box: Box;
}

export const LineBand = ({ box }: LineBandProps) => (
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
  colour: string;
}

export const LinkArrow = ({ box, colour }: LinkArrowProps) => (
  <path
    d={`M ${box.x + 9} ${lineMarkAt(box).y} h 9 m -3.5 -3.5 l 3.5 3.5 l -3.5 3.5`}
    fill='none'
    stroke={colour}
    strokeWidth='1.8'
    strokeLinecap='round'
    strokeLinejoin='round'
  />
);

interface SheetLineViewProps {
  line: LineLook;
  defaultKind?: SheetLineKind;
  box: LineBox;
  colour: string;
  delay?: number;
}

export const SheetLineView = ({ line, defaultKind = 'rule', box, colour, delay = 0 }: SheetLineViewProps) => {
  const kind = line.kind ?? defaultKind;
  const isStruck = line.state === 'struck';
  const mark = lineMarkAt(box);
  const start = lineTextAt(box, kind);
  const rows = lineRows(kind, line.text, box.width);

  return (
    <Part steps={line.steps}>
      <g className={APPEAR} style={at(delay)}>
        <g opacity={isStruck ? 0.45 : 1}>
          {isBoxed(kind) && !isStruck && <LineBand box={{ ...box, height: boxHeight(kind, rows.length) }} />}
          {kind === 'link' && <LinkArrow box={box} colour={colour} />}
          {kind === 'rule' && <circle cx={box.x + 13} cy={mark.y} r='3' fill={colour} />}
          <text {...start} className={cn(LOOK[kind], isStruck && 'line-through')}>
            {rows.map((row, index) => (
              <tspan key={`${index}-${row}`} x={start.x} dy={index === 0 ? 0 : rowHeight(kind)}>
                {row}
              </tspan>
            ))}
          </text>
        </g>
        {line.state === 'holds' && <HoldsCheck {...mark} />}
      </g>
    </Part>
  );
};

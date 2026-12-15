import { type ReactNode, useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, FADE, at } from '@/figure/look/motion';
import { OUTSIDE_DASH, OWNER_COLOUR, type Owner, isOutside } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import { HoldsCheck, type RowState } from './folder-row';
import {
  type LineBox,
  SHEET_HEAD,
  type SheetLineKind,
  boxHeight,
  isBoxed,
  kindOf,
  lineBoxes,
  lineRows,
  sheetHeight,
  textInset,
} from './sheet-layout';

const CORNER = 20;
const HEAD_BASELINE = 31;
const NOTE_BASELINE = 25;
const NAME_INSET = 30;
const GLOW_REACH = 1.3;
const STAGGER = 90;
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

type LineLook = { text: string; kind?: SheetLineKind; state?: RowState; steps?: number[] };

export type SheetLine = LineLook & { change?: { step: number; before?: LineLook } };

interface SheetLineViewProps {
  line: LineLook;
  defaultKind: SheetLineKind;
  box: LineBox;
  colour: string;
  delay: number;
}

const SheetLineView = ({ line, defaultKind, box, colour, delay }: SheetLineViewProps) => {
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
              rx='11'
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

interface SheetProps {
  x: number;
  y: number;
  width: number;
  height?: number;
  owner: Owner;
  name?: string;
  caps?: string;
  note?: string;
  lines?: SheetLine[];
  hasGlow?: boolean;
  delay?: number;
  steps?: number[];
  children?: ReactNode;
}

export const Sheet = ({
  x,
  y,
  width,
  height,
  owner,
  name,
  caps,
  note,
  lines = [],
  hasGlow = false,
  delay = 0,
  steps,
  children,
}: SheetProps) => {
  const shadowId = useId();
  const spineId = useId();
  const sheenId = useId();
  const glowId = useId();
  const colour = OWNER_COLOUR[owner];
  const isAway = isOutside(owner);
  const isNote = name === undefined;
  const spot = { x, y, width, isNote };
  const cardHeight = height ?? sheetHeight(spot, lines);
  const boxes = lineBoxes(spot, lines);

  return (
    <Part steps={steps}>
      <defs>
        <SoftShadow id={shadowId} lift={16} blur={18} />
        <linearGradient id={spineId} x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor={colour} stopOpacity='0.55' />
          <stop offset='1' stopColor={colour} />
        </linearGradient>
        <linearGradient id={sheenId} x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='var(--color-white)' stopOpacity='0.9' />
          <stop offset='0.35' stopColor='var(--color-white)' stopOpacity='0' />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop offset='0' stopColor={colour} stopOpacity='0.22' />
          <stop offset='0.6' stopColor={colour} stopOpacity='0.07' />
          <stop offset='1' stopColor={colour} stopOpacity='0' />
        </radialGradient>
      </defs>
      {hasGlow && (
        <ellipse
          cx={x + width / 2}
          cy={y + cardHeight / 2}
          rx={(width / 2) * GLOW_REACH}
          ry={(cardHeight / 2) * GLOW_REACH}
          fill={`url(#${glowId})`}
          aria-hidden='true'
          data-alive=''
          className={cn('origin-center animate-breathe [transform-box:fill-box]', FADE)}
          style={at(delay)}
        />
      )}
      <g className={APPEAR} style={at(delay)}>
        <rect
          x={x}
          y={y}
          width={width}
          height={cardHeight}
          rx={CORNER}
          filter={isAway ? undefined : `url(#${shadowId})`}
          strokeDasharray={isAway ? OUTSIDE_DASH : undefined}
          className={isAway ? 'fill-surface/30 stroke-ink/40' : 'fill-surface stroke-ink/6 dark:stroke-ink/12'}
        />
        {!isAway && (
          <rect
            x={x}
            y={y}
            width={width}
            height={cardHeight}
            rx={CORNER}
            fill={`url(#${sheenId})`}
            className='dark:opacity-0'
          />
        )}
        {!isAway && (
          <rect
            x={x + 14}
            y={y + 15}
            width='5'
            height={isNote ? cardHeight - 30 : 20}
            rx='2.5'
            fill={`url(#${spineId})`}
          />
        )}
        {name && (
          <text x={x + NAME_INSET} y={y + HEAD_BASELINE} className='fill-ink font-code text-[15px] font-semibold'>
            {name}
          </text>
        )}
        {caps && (
          <text
            x={x + NAME_INSET}
            y={y + (isNote ? NOTE_BASELINE : HEAD_BASELINE)}
            className={cn(
              'font-text text-[13.5px] font-bold tracking-[0.13em] uppercase',
              owner === 'agent' ? 'fill-[color-mix(in_oklab,var(--color-coral)_80%,var(--color-ink))]' : 'fill-ink/60',
            )}
          >
            {caps}
          </text>
        )}
        {note && (
          <text
            x={x + width - 22}
            y={y + HEAD_BASELINE}
            textAnchor='end'
            className='fill-ink/55 font-text text-[13.5px] font-semibold tracking-[0.12em] uppercase'
          >
            {note}
          </text>
        )}
        {!isNote && (
          <line x1={x + 16} x2={x + width - 16} y1={y + SHEET_HEAD} y2={y + SHEET_HEAD} className='stroke-ink/8' />
        )}
      </g>
      {lines.map((line, index) => {
        const box = boxes[index];
        if (!box) return null;
        const look = { box, colour, defaultKind: kindOf(spot, undefined), delay: delay + (index + 1) * STAGGER };
        const key = `${index}-${line.text}`;
        if (!line.change) return <SheetLineView key={key} line={line} {...look} />;
        const { before } = line.change;
        return (
          <StepGate
            key={key}
            from={line.change.step}
            otherwise={before && <SheetLineView line={{ kind: line.kind, ...before }} {...look} />}
          >
            <SheetLineView line={line} {...look} />
          </StepGate>
        );
      })}
      {children}
    </Part>
  );
};

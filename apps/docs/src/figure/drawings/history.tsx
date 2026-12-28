import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, DRAW, FADE, at, drawable } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { Comet } from './flow';
import { HoldsCheck } from './holds-check';

export const BEAD = 17;

const STAMP_RING = 26;
const LABEL_GAP = 48;
const SIDE_GAP = 34;
const NOTE_GAP = 21;

export type CommitKind = 'work' | 'stamp' | 'merge' | 'changed';

export type LabelSide = 'below' | 'above' | 'right' | 'left';

interface RailProps {
  d: string;
  comets?: number;
  periodMs?: number;
  delay?: number;
  steps?: number[];
}

export const Rail = ({ d, comets = 2, periodMs = 6500, delay = 0, steps }: RailProps) => (
  <Part steps={steps}>
    <path d={d} fill='none' strokeWidth='14' strokeLinecap='round' className='stroke-ink/[0.045]' />
    <path
      d={d}
      {...drawable}
      fill='none'
      strokeWidth='3'
      strokeLinecap='round'
      className={cn('stroke-ink/22 dark:stroke-ink/30', DRAW, 'duration-[1600ms]')}
      style={at(delay)}
    />
    {Array.from({ length: comets }, (_, order) => (
      <Comet
        key={order}
        d={d}
        colour='var(--color-cyan)'
        width={2}
        periodMs={periodMs}
        delay={delay + 900 - (order * periodMs) / comets}
      />
    ))}
  </Part>
);

const labelPlace = (at: Point, side: LabelSide): { x: number; y: number; anchor: 'start' | 'middle' | 'end' } => {
  if (side === 'above') return { x: at.x, y: at.y - LABEL_GAP + 8, anchor: 'middle' };
  if (side === 'right') return { x: at.x + SIDE_GAP, y: at.y + 5, anchor: 'start' };
  if (side === 'left') return { x: at.x - SIDE_GAP, y: at.y + 5, anchor: 'end' };
  return { x: at.x, y: at.y + LABEL_GAP, anchor: 'middle' };
};

interface CommitProps {
  x: number;
  y: number;
  kind?: CommitKind;
  label?: string;
  note?: string;
  side?: LabelSide;
  delay?: number;
  steps?: number[];
}

export const Commit = ({ x, y, kind = 'work', label, note, side = 'below', delay = 0, steps }: CommitProps) => {
  const shadowId = useId();
  const coreId = useId();
  const glowId = useId();
  const place = labelPlace({ x, y }, side);
  const core = kind === 'changed' ? 'var(--color-coral)' : 'var(--color-cyan)';

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={5} blur={6} />
          <radialGradient id={coreId} cx='0.35' cy='0.3' r='0.85'>
            <stop offset='0' stopColor='var(--color-white)' stopOpacity='0.7' />
            <stop offset='0.4' stopColor={core} />
            <stop offset='1' stopColor={kind === 'changed' ? core : 'var(--color-blue)'} stopOpacity='0.85' />
          </radialGradient>
        </defs>
        {kind === 'stamp' && (
          <>
            <radialGradient id={glowId}>
              <stop offset='0' stopColor='var(--color-mint)' style={{ stopOpacity: 'var(--figure-glow)' }} />
              <stop offset='1' stopColor='var(--color-mint)' stopOpacity='0' />
            </radialGradient>
            <circle
              cx={x}
              cy={y}
              r={STAMP_RING * 2.2}
              fill={`url(#${glowId})`}
              data-alive=''
              className='origin-center animate-breathe [transform-box:fill-box]'
            />
            <circle
              cx={x}
              cy={y}
              r={STAMP_RING}
              strokeWidth='3'
              className='fill-mint/30 stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))]'
            />
          </>
        )}
        <circle
          cx={x}
          cy={y}
          r={BEAD}
          filter={`url(#${shadowId})`}
          strokeWidth='1.5'
          className={cn('fill-surface', kind === 'merge' ? 'stroke-ink/70' : 'stroke-ink/10 dark:stroke-ink/20')}
        />
        {(kind === 'work' || kind === 'changed') && <circle cx={x} cy={y} r='8' fill={`url(#${coreId})`} />}
        {kind === 'merge' && (
          <>
            <circle cx={x} cy={y} r='9' fill='none' strokeWidth='1.5' className='stroke-ink/35' />
            <circle cx={x} cy={y} r='5' className='fill-ink' />
          </>
        )}
        {kind === 'stamp' && (
          <g transform={`translate(${x} ${y}) scale(1.35) translate(${-x} ${-y})`}>
            <HoldsCheck x={x} y={y} />
          </g>
        )}
      </g>
      {label && (
        <FigureText x={place.x} y={place.y} kind='mono' anchor={place.anchor} className='font-medium' delay={delay}>
          {label}
        </FigureText>
      )}
      {note && (
        <FigureText x={place.x} y={place.y + NOTE_GAP} kind='note' anchor={place.anchor} delay={delay}>
          {note}
        </FigureText>
      )}
    </Part>
  );
};

interface LandingProps {
  from: Point;
  to: Point;
  isStamp?: boolean;
}

export const Landing = ({ from, to, isStamp = false }: LandingProps) => {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const share = (length - BEAD - 4) / length;
  const end = { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };

  return (
    <g aria-hidden='true'>
      <line
        x1={from.x}
        y1={from.y}
        x2={end.x}
        y2={end.y}
        strokeWidth='2.5'
        strokeLinecap='round'
        strokeDasharray='2 6'
        className='stroke-coral'
        style={{ animation: 'figure-flash 1300ms ease-out both' }}
      />
      <circle
        cx={to.x}
        cy={to.y}
        r={BEAD + 2}
        fill='none'
        strokeWidth='2.5'
        className={cn('origin-center [transform-box:fill-box]', isStamp ? 'stroke-mint' : 'stroke-coral')}
        style={{ animation: 'figure-ping 1100ms ease-out 250ms both' }}
      />
    </g>
  );
};

interface BracketProps {
  from: Point;
  to: Point;
  arm?: number;
  label?: string;
  labelAt?: Point;
  anchor?: 'start' | 'middle' | 'end';
  delay?: number;
  steps?: number[];
}

export const Bracket = ({ from, to, arm = -9, label, labelAt, anchor = 'middle', delay = 0, steps }: BracketProps) => {
  const isAcross = Math.abs(to.x - from.x) > Math.abs(to.y - from.y);
  const d = isAcross
    ? `M ${from.x} ${from.y + arm} V ${from.y} H ${to.x} V ${to.y + arm}`
    : `M ${from.x + arm} ${from.y} H ${from.x} V ${to.y} H ${to.x + arm}`;
  const place = labelAt ?? { x: (from.x + to.x) / 2, y: from.y + 28 };

  return (
    <Part steps={steps}>
      <path
        d={d}
        {...drawable}
        fill='none'
        strokeWidth='2.5'
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn('stroke-[color-mix(in_oklab,var(--color-mint)_75%,var(--color-cyan))]', DRAW)}
        style={at(delay)}
      />
      {label && (
        <FigureText x={place.x} y={place.y} kind='note' anchor={anchor} delay={delay + 300}>
          {label}
        </FigureText>
      )}
    </Part>
  );
};

interface PointerProps {
  from: Point;
  to: Point;
  via: Point;
  delay?: number;
  steps?: number[];
}

export const Pointer = ({ from, to, via, delay = 0, steps }: PointerProps) => {
  const d = `M ${from.x} ${from.y} Q ${via.x} ${via.y} ${to.x} ${to.y}`;

  return (
    <Part steps={steps}>
      <path
        d={d}
        fill='none'
        strokeWidth='2.5'
        strokeLinecap='round'
        className={cn('stroke-[color-mix(in_oklab,var(--color-mint)_65%,var(--color-cyan))]', FADE)}
        style={at(delay)}
      />
      <Comet d={d} colour='var(--color-mint)' width={2.5} periodMs={2600} delay={delay + 600} />
      <circle cx={to.x} cy={to.y} r='4' className={cn('fill-mint', FADE)} style={at(delay + 200)} />
    </Part>
  );
};

interface HoldsRingProps {
  x: number;
  y: number;
  delay?: number;
  steps?: number[];
}

export const HoldsRing = ({ x, y, delay = 0, steps }: HoldsRingProps) => (
  <Part steps={steps}>
    <circle
      cx={x}
      cy={y}
      r={STAMP_RING}
      fill='none'
      strokeWidth='3'
      className={cn('stroke-mint', FADE)}
      style={at(delay)}
    />
  </Part>
);

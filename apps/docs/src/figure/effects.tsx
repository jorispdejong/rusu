import { type CSSProperties, type ReactNode, useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { HoldsCheck } from './folder-row';

const SWEEP_BAND = 40;
const CHECK_AFTER_FLASH = 500;

type Box = { x: number; y: number; width: number; height: number };

interface ReadSweepProps extends Box {
  corner?: number;
  periodMs?: number;
  delay?: number;
}

export const ReadSweep = ({ x, y, width, height, corner = 14, periodMs, delay = 0 }: ReadSweepProps) => {
  const clipId = useId();
  const bandId = useId();
  const isLooping = periodMs !== undefined;
  const sweep = {
    '--sweep-distance': `${height + (isLooping ? SWEEP_BAND : 0)}px`,
    animation: isLooping
      ? `figure-sweep ${periodMs}ms var(--ease-settle) ${delay}ms infinite both`
      : `figure-sweep 1500ms var(--ease-settle) ${delay}ms both`,
  } as CSSProperties;

  return (
    <g aria-hidden='true'>
      <defs>
        <clipPath id={clipId}>
          <rect x={x} y={y} width={width} height={height} rx={corner} />
        </clipPath>
        <linearGradient id={bandId} x1='0' y1='0' x2='0' y2='1'>
          <stop offset='0' stopColor='var(--color-cyan)' stopOpacity='0' />
          <stop offset='0.7' stopColor='var(--color-cyan)' stopOpacity={isLooping ? 0.25 : 0.4} />
          <stop offset='1' stopColor='var(--color-cyan)' stopOpacity={isLooping ? 0.6 : 0.85} />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <g data-alive={isLooping ? '' : undefined} style={sweep}>
          <rect x={x} y={y - SWEEP_BAND} width={width} height={SWEEP_BAND} fill={`url(#${bandId})`} />
          <rect x={x} y={y - 1.5} width={width} height='1.5' className='fill-cyan' />
        </g>
      </g>
    </g>
  );
};

interface FlashProps extends Box {
  corner?: number;
}

export const Flash = ({ x, y, width, height, corner = 14 }: FlashProps) => (
  <rect
    aria-hidden='true'
    x={x - 3}
    y={y - 3}
    width={width + 6}
    height={height + 6}
    rx={corner}
    strokeWidth='2'
    className='fill-coral/12 stroke-coral'
    style={{ animation: 'figure-flash 1600ms ease-out both' }}
  />
);

interface PingProps {
  x: number;
  y: number;
  r: number;
  colour?: 'agent' | 'holds';
  delay?: number;
}

export const Ping = ({ x, y, r, colour = 'agent', delay = 0 }: PingProps) => (
  <circle
    aria-hidden='true'
    cx={x}
    cy={y}
    r={r}
    fill='none'
    strokeWidth='2'
    className={cn('origin-center [transform-box:fill-box]', colour === 'agent' ? 'stroke-coral' : 'stroke-mint')}
    style={{ animation: `figure-ping 1400ms ease-out ${delay}ms both` }}
  />
);

interface PopCheckProps {
  x: number;
  y: number;
  delay?: number;
}

export const PopCheck = ({ x, y, delay = 0 }: PopCheckProps) => (
  <g aria-hidden='true'>
    <Ping x={x} y={y} r={12} colour='holds' delay={delay + 300} />
    <g
      className='origin-center [transform-box:fill-box]'
      style={{ animation: `figure-pop 700ms var(--ease-spring) ${delay}ms both` }}
    >
      <circle cx={x} cy={y} r='15' className='fill-mint/70' />
      <HoldsCheck x={x} y={y} />
    </g>
  </g>
);

interface WriteMarkProps extends Box {
  check: { x: number; y: number };
}

export const WriteMark = ({ x, y, width, height, check }: WriteMarkProps) => (
  <g aria-hidden='true'>
    <Flash x={x} y={y} width={width} height={height} />
    <PopCheck x={check.x} y={check.y} delay={CHECK_AFTER_FLASH} />
  </g>
);

interface ToastProps {
  x: number;
  y: number;
  anchor?: 'start' | 'middle';
  children: ReactNode;
}

const ToastLine = ({ x, y, anchor = 'start', children }: ToastProps) => (
  <>
    <HoldsCheck x={anchor === 'middle' ? x : x + 9} y={y - 5} />
    <text
      x={anchor === 'middle' ? x : x + 26}
      y={anchor === 'middle' ? y + 24 : y}
      textAnchor={anchor}
      className='fill-ink font-code text-[14px] font-medium'
    >
      {children}
    </text>
  </>
);

export const Toast = (props: ToastProps) => (
  <g aria-hidden='true' style={{ animation: 'figure-toast 4200ms var(--ease-settle) both' }}>
    <ToastLine {...props} />
  </g>
);

export const StillToast = (props: ToastProps) => (
  <g aria-hidden='true'>
    <ToastLine {...props} />
  </g>
);

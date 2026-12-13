import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

import { BEAD } from '@/figure/history';
import { monoWidth } from '@/figure/text-width';

const GHOST_DASH = '5 5';

interface GhostRailProps {
  d: string;
}

export const GhostRail = ({ d }: GhostRailProps) => (
  <path
    d={d}
    fill='none'
    strokeWidth='2'
    strokeLinecap='round'
    strokeDasharray={GHOST_DASH}
    className='stroke-ink/30'
  />
);

interface GhostCommitProps {
  x: number;
  y: number;
  label?: string;
  labelAt?: { x: number; y: number; anchor: 'start' | 'middle' | 'end' };
}

export const GhostCommit = ({ x, y, label, labelAt }: GhostCommitProps) => {
  const width = label ? monoWidth(label, 14) : 0;
  const start = labelAt
    ? labelAt.anchor === 'middle'
      ? labelAt.x - width / 2
      : labelAt.anchor === 'end'
        ? labelAt.x - width
        : labelAt.x
    : 0;

  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={BEAD}
        strokeWidth='1.6'
        strokeDasharray='4 4'
        className='fill-surface/40 stroke-ink/40'
      />
      {label && labelAt && (
        <g opacity='0.55'>
          <text
            x={labelAt.x}
            y={labelAt.y}
            textAnchor={labelAt.anchor}
            className='fill-ink font-code text-[14px] font-medium'
          >
            {label}
          </text>
          <line
            x1={start - 2}
            x2={start + width + 2}
            y1={labelAt.y - 4.5}
            y2={labelAt.y - 4.5}
            strokeWidth='1.5'
            className='stroke-ink'
          />
        </g>
      )}
    </g>
  );
};

interface MiniBeadProps {
  x: number;
  y: number;
}

export const MiniBead = ({ x, y }: MiniBeadProps) => (
  <g>
    <circle cx={x} cy={y} r='10' className='fill-surface stroke-ink/15' strokeWidth='1.2' />
    <circle cx={x} cy={y} r='6' className='fill-cyan' />
  </g>
);

interface PopInProps {
  delay: number;
  children: ReactNode;
}

export const PopIn = ({ delay, children }: PopInProps) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: `figure-pop 700ms var(--ease-spring) ${delay}ms both` }}
  >
    {children}
  </g>
);

interface FadeInProps {
  delay: number;
  className?: string;
  children: ReactNode;
}

export const FadeIn = ({ delay, className, children }: FadeInProps) => (
  <g
    data-act=''
    className={cn(className)}
    style={{ animation: `figure-enter 600ms var(--ease-settle) ${delay}ms both` }}
  >
    {children}
  </g>
);

interface LostLinkProps {
  d: string;
}

export const LostLink = ({ d }: LostLinkProps) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray='0.02 0.025'
    fill='none'
    strokeWidth='2.2'
    strokeLinecap='round'
    data-act=''
    className='stroke-coral'
    style={{ animation: 'figure-enter 700ms var(--ease-settle) 200ms both' }}
  />
);

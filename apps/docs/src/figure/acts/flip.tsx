import type { ReactNode } from 'react';

import { HoldsCheck } from '@/figure/drawings/holds-check';

const OUT_MS = 260;
const IN_MS = 420;

const TURN = 'origin-center [transform-box:fill-box]';

interface FlipProps {
  from: ReactNode;
  to: ReactNode;
  delay?: number;
}

export const Flip = ({ from, to, delay = 0 }: FlipProps) => (
  <g>
    <g data-act='' className={TURN} style={{ animation: `figure-flip-out ${OUT_MS}ms ease-in ${delay}ms both` }}>
      {from}
    </g>
    <g
      data-act=''
      className={TURN}
      style={{ animation: `figure-flip-in ${IN_MS}ms var(--ease-spring) ${delay + OUT_MS}ms both` }}
    >
      {to}
    </g>
  </g>
);

export type MarkKind = 'holds' | 'stale' | 'open';

interface MarkProps {
  x: number;
  y: number;
  kind: MarkKind;
}

export const Mark = ({ x, y, kind }: MarkProps) => {
  if (kind === 'holds') return <HoldsCheck x={x} y={y} />;
  if (kind === 'open') return <circle cx={x} cy={y} r='8' fill='none' strokeWidth='1.6' className='stroke-ink/35' />;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r='9' className='fill-coral' />
      <rect x='-1.2' y='-5' width='2.4' height='6' rx='1.2' className='fill-white' />
      <circle cy='3.6' r='1.3' className='fill-white' />
    </g>
  );
};

interface FlipMarkProps {
  x: number;
  y: number;
  from: MarkKind;
  to: MarkKind;
  delay?: number;
}

export const FlipMark = ({ x, y, from, to, delay }: FlipMarkProps) => (
  <Flip from={<Mark x={x} y={y} kind={from} />} to={<Mark x={x} y={y} kind={to} />} delay={delay} />
);

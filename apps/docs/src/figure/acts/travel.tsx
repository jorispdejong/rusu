import type { CSSProperties, ReactNode } from 'react';

import type { Point } from '@/figure/look/point';

import { PopIn } from './pop-in';

export const TRAVEL_MS = 1150;
const CARRY_RESTS_MS = 120;
const CARRY_LEAVES_MS = 240;
const LIFT = 34;
const LAND_MS = 520;
const CONVERGE_MS = 1000;
const INTO_AFTER = 0.78;

interface TravelProps {
  from: Point;
  to: Point;
  delay?: number;
  ms?: number;
  lift?: number;
  children: ReactNode;
}

export const Travel = ({ from, to, delay = 0, ms = TRAVEL_MS, lift = LIFT, children }: TravelProps) => {
  const dx = from.x - to.x;
  const dy = from.y - to.y;
  const across = {
    '--travel-dx': `${dx}px`,
    animation: `figure-travel-x ${ms}ms cubic-bezier(0.45, 0, 0.25, 1) ${delay}ms both`,
  } as CSSProperties;
  const down = {
    '--travel-dy': `${dy}px`,
    '--travel-mid': `${dy / 2 - lift}px`,
    animation: `figure-travel-y ${ms}ms linear ${delay}ms both`,
  } as CSSProperties;

  return (
    <g data-act='' style={across}>
      <g data-act='' style={down}>
        <g
          data-act=''
          className='origin-center [transform-box:fill-box]'
          style={{ animation: `figure-land ${LAND_MS}ms var(--ease-spring) ${delay + ms}ms both` }}
        >
          {children}
        </g>
      </g>
    </g>
  );
};

interface CarryProps {
  from: Point;
  to: Point;
  delay?: number;
  children: ReactNode;
}

export const Carry = ({ from, to, delay = 0, children }: CarryProps) => (
  <Travel from={from} to={to} delay={delay}>
    <g
      data-act=''
      style={{ animation: `figure-gone ${CARRY_LEAVES_MS}ms ease-in ${delay + TRAVEL_MS + CARRY_RESTS_MS}ms both` }}
    >
      {children}
    </g>
  </Travel>
);

interface MergeProps {
  a: ReactNode;
  b: ReactNode;
  into: ReactNode;
  spread?: Point;
  delay?: number;
  ms?: number;
}

export const Merge = ({ a, b, into, spread = { x: 70, y: 0 }, delay = 0, ms = CONVERGE_MS }: MergeProps) => {
  const converge = (sign: number): CSSProperties =>
    ({
      '--merge-from': `${sign * spread.x}px ${sign * spread.y}px`,
      animation: `figure-converge ${ms}ms var(--ease-settle) ${delay}ms both`,
    }) as CSSProperties;

  return (
    <g>
      <g data-act='' style={converge(-1)}>
        {a}
      </g>
      <g data-act='' style={converge(1)}>
        {b}
      </g>
      <PopIn delay={delay + ms * INTO_AFTER}>{into}</PopIn>
    </g>
  );
};

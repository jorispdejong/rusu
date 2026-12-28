import type { ReactNode } from 'react';

interface PopInProps {
  delay?: number;
  ms?: number;
  children: ReactNode;
}

export const PopIn = ({ delay = 0, ms = 700, children }: PopInProps) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: `figure-pop ${ms}ms var(--ease-spring) ${delay}ms both` }}
  >
    {children}
  </g>
);

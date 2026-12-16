'use client';

import { type ReactNode, useContext } from 'react';

import { cn } from '@rusu/ui/class-names';

import { PlayContext } from '@/figure/player/player-context';

interface ScrolledProps {
  shifts: number[];
  children: ReactNode;
}

export const Scrolled = ({ shifts, children }: ScrolledProps) => {
  const { target } = useContext(PlayContext);
  const step = Math.min(target ?? shifts.length, shifts.length);

  return (
    <g
      className={cn(step > 1 && 'transition-transform duration-700 ease-settle motion-reduce:transition-none')}
      style={{ transform: `translateY(${shifts[step - 1] ?? 0}px)` }}
    >
      {children}
    </g>
  );
};

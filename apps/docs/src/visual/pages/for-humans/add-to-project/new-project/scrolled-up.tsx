'use client';

import { type ReactNode, useContext } from 'react';

import { cn } from '@rusu/ui/class-names';

import { PlayContext } from '@/figure/player/player-context';

interface ScrolledUpProps {
  from: number;
  distance: number;
  children: ReactNode;
}

export const ScrolledUp = ({ from, distance, children }: ScrolledUpProps) => {
  const { target } = useContext(PlayContext);
  const isScrolled = target === null || target >= from;

  return (
    <g
      className={cn(isScrolled && 'transition-transform duration-700 ease-settle motion-reduce:transition-none')}
      style={{ transform: `translateY(${isScrolled ? 0 : distance}px)` }}
    >
      {children}
    </g>
  );
};

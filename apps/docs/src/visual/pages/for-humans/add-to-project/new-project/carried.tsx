'use client';

import { type ReactNode, useContext } from 'react';

import { cn } from '@rusu/ui/class-names';

import { travelMs } from '@/figure/agent/route-walk';
import type { Point } from '@/figure/look/point';
import { PlayContext } from '@/figure/player/player-context';

interface CarriedProps {
  from: number;
  by: Point;
  children: ReactNode;
}

export const Carried = ({ from, by, children }: CarriedProps) => {
  const { target } = useContext(PlayContext);
  const isCarried = target === null || target >= from;

  return (
    <g
      className={cn(
        isCarried && 'transition-transform ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
      )}
      style={{
        transform: isCarried ? `translate(${by.x}px, ${by.y}px)` : 'translate(0px, 0px)',
        transitionDuration: `${travelMs(Math.hypot(by.x, by.y))}ms`,
      }}
    >
      {children}
    </g>
  );
};

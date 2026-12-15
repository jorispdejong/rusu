'use client';

import { type ReactNode, useContext, useReducer } from 'react';

import { cn } from '@rusu/ui/class-names';

import { useIsHydrated } from '@/figure/player/hydration';
import { ArrivalsContext, PlayContext, StandContext } from '@/figure/player/player-context';

import { NO_STANDING, arrivalKey, flatArrivals, standArrivals } from './arrival-count';

const countOf = (arrivals: ReadonlyMap<string, number>, actor: string, stop: number): number =>
  arrivals.get(arrivalKey({ actor, stop })) ?? 0;

interface StillArrivalsProps {
  children: ReactNode;
}

export const StillArrivals = ({ children }: StillArrivalsProps) => {
  const { isStill } = useContext(PlayContext);
  const played = useContext(ArrivalsContext);
  const [standing, stand] = useReducer(standArrivals, NO_STANDING);

  return (
    <StandContext value={stand}>
      <ArrivalsContext value={isStill ? flatArrivals(standing) : played}>{children}</ArrivalsContext>
    </StandContext>
  );
};

interface OnArrivalProps {
  actor: string;
  stop: number;
  still?: ReactNode;
  children: ReactNode;
}

export const OnArrival = ({ actor, stop, still, children }: OnArrivalProps) => {
  const { isStill } = useContext(PlayContext);
  const isHydrated = useIsHydrated();
  const count = countOf(useContext(ArrivalsContext), actor, stop);
  const standsStill = !isHydrated || (isStill && count > 0);

  return (
    <>
      {standsStill && <g data-still=''>{still ?? children}</g>}
      {!isStill && count > 0 && <g key={count}>{children}</g>}
    </>
  );
};

interface ByArrivalsProps {
  actor: string;
  stop: number;
  start?: number;
  shift?: number;
  items: ReactNode[];
}

export const ByArrivals = ({ actor, stop, start = 0, shift = 0, items }: ByArrivalsProps) => {
  const count = countOf(useContext(ArrivalsContext), actor, stop);
  const shown = Math.min(Math.max(start, count + shift), items.length - 1);

  return (
    <>
      {items.map((item, index) => (
        <g
          key={index}
          aria-hidden={index === shown ? undefined : true}
          className={cn(
            'origin-center transition-[opacity,scale] duration-1000 ease-spring [transform-box:fill-box]',
            index === shown ? 'opacity-100' : 'scale-50 opacity-0',
          )}
        >
          {item}
        </g>
      ))}
    </>
  );
};

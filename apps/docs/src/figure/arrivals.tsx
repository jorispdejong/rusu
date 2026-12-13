'use client';

import { type ReactNode, useContext, useState } from 'react';

import { cn } from '@rusu/ui/class-names';

import { arrivalKey } from './arrival-count';
import { ArrivalsContext } from './player-context';

const countOf = (arrivals: ReadonlyMap<string, number>, actor: string, stop: number): number =>
  arrivals.get(arrivalKey({ actor, stop })) ?? 0;

interface OnArrivalProps {
  actor: string;
  stop: number;
  still?: ReactNode;
  children: ReactNode;
}

export const OnArrival = ({ actor, stop, still, children }: OnArrivalProps) => {
  const count = countOf(useContext(ArrivalsContext), actor, stop);

  return (
    <>
      {still && <g data-still=''>{still}</g>}
      {count > 0 && <g key={count}>{children}</g>}
    </>
  );
};

interface OnLapProps {
  actor: string;
  stop: number;
  laps: number;
  lap: number;
  children: ReactNode;
}

export const OnLap = ({ actor, stop, laps, lap, children }: OnLapProps) => {
  const count = countOf(useContext(ArrivalsContext), actor, stop);

  if (count === 0 || (count - 1) % laps !== lap) return null;

  return <g key={count}>{children}</g>;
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

interface ArrivalNoteProps {
  actor: string;
  stop: number;
  items: string[];
}

export const ArrivalNote = ({ actor, stop, items }: ArrivalNoteProps) => {
  const count = countOf(useContext(ArrivalsContext), actor, stop);

  return <>{items[Math.max(count - 1, 0) % items.length]}</>;
};

type Latest = { counts: number[]; stop: number | null };

interface ByLatestArrivalProps {
  actor: string;
  items: ReactNode[];
}

export const ByLatestArrival = ({ actor, items }: ByLatestArrivalProps) => {
  const arrivals = useContext(ArrivalsContext);
  const counts = items.map((_, stop) => countOf(arrivals, actor, stop));
  const [latest, setLatest] = useState<Latest>({ counts, stop: null });

  const risen = counts.findLastIndex((count, stop) => count > (latest.counts[stop] ?? 0));
  if (risen !== -1) setLatest({ counts, stop: risen });

  if (latest.stop === null) return null;

  return <g key={`${latest.stop}-${latest.counts[latest.stop]}`}>{items[latest.stop]}</g>;
};

'use client';

import { type ReactNode, useContext, useEffect, useState } from 'react';

import { cn } from '@rusu/ui/class-names';

import { PlayContext } from './player-context';

const useRestRound = (everyMs: number): number => {
  const { phase, isRunning } = useContext(PlayContext);
  const [round, setRound] = useState(0);
  const isLooping = phase === 'rest' && isRunning;

  useEffect(() => {
    if (!isLooping) return;
    const timer = window.setInterval(() => setRound(told => told + 1), everyMs);
    return () => window.clearInterval(timer);
  }, [isLooping, everyMs]);

  return round;
};

interface RestRepeatProps {
  everyMs: number;
  children: ReactNode;
}

export const RestRepeat = ({ everyMs, children }: RestRepeatProps) => {
  const round = useRestRound(everyMs);

  return <g key={round}>{children}</g>;
};

interface RestCycleProps {
  everyMs: number;
  items: ReactNode[];
}

export const RestCycle = ({ everyMs, items }: RestCycleProps) => {
  const { phase } = useContext(PlayContext);
  const round = useRestRound(everyMs);
  const count = Math.max(items.length, 1);
  const shown = round % count;
  const turnOf = (index: number): number => round - ((((round - index) % count) + count) % count);

  if (phase !== 'rest' && phase !== 'waiting') return null;

  return (
    <g data-part={phase === 'waiting' ? 'ahead' : undefined}>
      {items.map((item, index) => (
        <g
          key={`${index}-${turnOf(index)}`}
          aria-hidden={index === shown ? undefined : true}
          className={cn('transition-opacity duration-700 ease-settle', index === shown ? 'opacity-100' : 'opacity-0')}
        >
          {item}
        </g>
      ))}
    </g>
  );
};

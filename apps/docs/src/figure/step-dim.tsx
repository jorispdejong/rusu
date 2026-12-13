'use client';

import { type ReactNode, useContext, useSyncExternalStore } from 'react';

import { cn } from '@rusu/ui/class-names';

import { PlayContext, isBeforeStory } from './player-context';
import { isGateOpen } from './step-sequence';

const watchNothing = () => () => {};

interface StepDimProps {
  from?: number;
  until?: number;
  at?: number[];
  children: ReactNode;
}

export const StepDim = ({ from, until, at, children }: StepDimProps) => {
  const play = useContext(PlayContext);
  const isHydrated = useSyncExternalStore(
    watchNothing,
    () => true,
    () => false,
  );
  const step = isHydrated && isBeforeStory(play) ? 0 : play.step;
  const isDim = step !== 0 && isGateOpen(step, { from, until, at });

  return (
    <g
      className={cn(
        'transition-[opacity,filter] duration-700 ease-settle',
        isDim && 'opacity-30 [filter:saturate(0.2)] dark:opacity-25',
      )}
    >
      {children}
    </g>
  );
};

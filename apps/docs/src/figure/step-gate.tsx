'use client';

import { type ReactNode, useContext, useSyncExternalStore } from 'react';

import { cn } from '@rusu/ui/class-names';

import { PlayContext, isBeforeStory } from './player-context';
import { isGateOpen } from './step-sequence';

const SHIFT = 'transition-opacity duration-500 ease-settle';

interface StepGateProps {
  from?: number;
  until?: number;
  at?: number[];
  otherwise?: ReactNode;
  children: ReactNode;
}

const watchNothing = () => () => {};

export const StepGate = ({ from, until, at, otherwise, children }: StepGateProps) => {
  const play = useContext(PlayContext);
  const isHydrated = useSyncExternalStore(
    watchNothing,
    () => true,
    () => false,
  );
  const step = isHydrated && isBeforeStory(play) ? 0 : play.step;
  const isOpen = isGateOpen(step, { from, until, at });

  return (
    <>
      {otherwise && (
        <g aria-hidden={isOpen ? true : undefined} className={cn(SHIFT, isOpen ? 'opacity-0' : 'opacity-100')}>
          {otherwise}
        </g>
      )}
      <g aria-hidden={isOpen ? undefined : true} className={cn(SHIFT, isOpen ? 'opacity-100' : 'opacity-0')}>
        {children}
      </g>
    </>
  );
};

interface OnStepProps {
  at: number[];
  children: ReactNode;
}

export const OnStep = ({ at, children }: OnStepProps) => {
  const { step, story } = useContext(PlayContext);

  if (step === null || !at.includes(step)) return null;

  return <g key={`${story}-${step}`}>{children}</g>;
};

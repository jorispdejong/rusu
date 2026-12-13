'use client';

import { type ReactNode, useContext, useSyncExternalStore } from 'react';

import { PlayContext, isBeforeStory } from '@/figure/player-context';

export type Phase = { from: number; still: ReactNode; acted?: ReactNode };

const watchNothing = () => () => {};

const phaseAt = (phases: Phase[], step: number | null): Phase | undefined =>
  step === null ? phases.at(-1) : phases.findLast(phase => phase.from <= step);

interface StepPhasesProps {
  phases: Phase[];
}

export const StepPhases = ({ phases }: StepPhasesProps) => {
  const play = useContext(PlayContext);
  const isHydrated = useSyncExternalStore(
    watchNothing,
    () => true,
    () => false,
  );
  const step = isHydrated && isBeforeStory(play) ? 0 : play.step;
  const phase = phaseAt(phases, step);

  if (!phase) return null;
  if (phase.acted && step === phase.from) return <g key={`${play.story}-${step}`}>{phase.acted}</g>;

  return <g key={`still-${phase.from}`}>{phase.still}</g>;
};

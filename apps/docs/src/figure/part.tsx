'use client';

import { type ReactNode, useContext, useState } from 'react';

import { PlayContext, isBeforeStory } from './player-context';
import { type PartState, partState } from './step-sequence';

const isAbsent = (state: PartState): boolean => state === 'ahead' || state === 'gone';

interface PartProps {
  steps?: number[];
  until?: number;
  children: ReactNode;
}

export const Part = ({ steps, until, children }: PartProps) => {
  const play = useContext(PlayContext);
  const state = partState(play.step, play.phase === 'waiting' || isBeforeStory(play), { steps, until });
  const [seen, setSeen] = useState({ state, appearances: 0 });

  if (seen.state !== state)
    setSeen({
      state,
      appearances: isAbsent(seen.state) && !isAbsent(state) ? seen.appearances + 1 : seen.appearances,
    });

  return (
    <g data-part={state} aria-hidden={isAbsent(state) ? true : undefined}>
      <g key={seen.appearances}>{children}</g>
    </g>
  );
};

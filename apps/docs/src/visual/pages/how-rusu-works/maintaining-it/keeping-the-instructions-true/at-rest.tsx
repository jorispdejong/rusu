'use client';

import { type ReactNode, useContext } from 'react';

import { PlayContext } from '@/figure/player/player-context';

interface AtRestProps {
  children: ReactNode;
}

export const AtRest = ({ children }: AtRestProps) => {
  const { phase } = useContext(PlayContext);

  if (phase !== 'rest') return null;

  return <>{children}</>;
};

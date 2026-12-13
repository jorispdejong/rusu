'use client';

import { type ReactNode, useContext } from 'react';

import { arrivalKey } from '@/figure/arrival-count';
import { ArrivalsContext } from '@/figure/player-context';

interface OnArrivalOrProps {
  actor: string;
  stop: number;
  before: ReactNode;
  children: ReactNode;
}

export const OnArrivalOr = ({ actor, stop, before, children }: OnArrivalOrProps) => {
  const count = useContext(ArrivalsContext).get(arrivalKey({ actor, stop })) ?? 0;

  if (count === 0) return <>{before}</>;

  return <g key={count}>{children}</g>;
};

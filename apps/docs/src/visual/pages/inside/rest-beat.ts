'use client';

import { useContext, useEffect, useState } from 'react';

import { PlayContext } from '@/figure/player-context';

export type RestBeat = { lap: number; beat: number } | null;

export const useRestBeat = (beats: number, everyMs: number): RestBeat => {
  const { phase, isRunning } = useContext(PlayContext);
  const [round, setRound] = useState(0);
  const isLooping = phase === 'rest' && isRunning;

  useEffect(() => {
    if (!isLooping) return;
    const timer = window.setInterval(() => setRound(told => told + 1), everyMs);
    return () => window.clearInterval(timer);
  }, [isLooping, everyMs]);

  if (!isLooping) return null;
  return { lap: Math.floor(round / beats), beat: round % beats };
};

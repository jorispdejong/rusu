'use client';

import { useRef, useState } from 'react';

import type { Settling } from './player-context';
import { SETTLE_MOST_MS, type Settle } from './step-sequence';

type Waiting = { request: number; onSettled: () => void };

export const useSettling = (isStill: boolean): { settling: Settling; request: number; settle: Settle } => {
  const requests = useRef(0);
  const walkers = useRef(new Set<string>());
  const settled = useRef(new Map<string, number>());
  const waiting = useRef<Waiting | null>(null);
  const [request, setRequest] = useState(0);

  const finishWaiting = () => {
    const current = waiting.current;
    if (!current) return;
    const hasSettled = [...walkers.current].every(walker => (settled.current.get(walker) ?? 0) >= current.request);
    if (!hasSettled) return;
    waiting.current = null;
    current.onSettled();
  };

  const [settling] = useState<Settling>(() => ({
    join: walker => {
      walkers.current.add(walker);
      return () => {
        walkers.current.delete(walker);
        settled.current.delete(walker);
        finishWaiting();
      };
    },
    settle: (walker, settledRequest) => {
      if ((settled.current.get(walker) ?? 0) >= settledRequest) return;
      settled.current.set(walker, settledRequest);
      finishWaiting();
    },
  }));

  const settle: Settle = (_step, onSettled) => {
    requests.current += 1;
    const current = { request: requests.current, onSettled };
    setRequest(current.request);
    if (isStill) {
      onSettled();
      return () => {};
    }
    waiting.current = current;
    const latest = window.setTimeout(() => {
      if (waiting.current !== current) return;
      waiting.current = null;
      onSettled();
    }, SETTLE_MOST_MS);
    const first = window.setTimeout(finishWaiting, 0);
    return () => {
      window.clearTimeout(latest);
      window.clearTimeout(first);
      if (waiting.current === current) waiting.current = null;
    };
  };

  return { settling, request, settle };
};

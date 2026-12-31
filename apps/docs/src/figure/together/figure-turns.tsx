'use client';

import { type ReactNode, createContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { cn } from '@rusu/ui/class-names';

import type { FigurePlay } from '@/figure/player/player-context';
import { prefersReducedMotion, watchReducedMotion } from '@/figure/player/reduced-motion';
import { STORY_LEAD_MS, STORY_SHARE, VIEW_THRESHOLDS, isInViewEnough, viewOf } from '@/figure/player/view-share';

export type TurnStart = 'asked' | 'next';

export type TurnSlot = {
  goesOnWhenPassed: boolean;
  join: (start: (how: TurnStart) => void) => () => void;
  onRest: () => void;
  onPlay?: (play: FigurePlay) => void;
};

export const TurnContext = createContext<TurnSlot | null>(null);

export type Turn = { name: string; figure: ReactNode };

interface FigureTurnsProps {
  turns: Turn[];
}

export const FigureTurns = ({ turns }: FigureTurnsProps) => {
  const root = useRef<HTMLDivElement>(null);
  const starters = useRef(new Map<number, (how: TurnStart) => void>());
  const focusRef = useRef<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const isStill = useSyncExternalStore(watchReducedMotion, prefersReducedMotion, () => false);

  const startAt = (index: number, how: TurnStart) => {
    focusRef.current = index;
    setFocus(index);
    starters.current.get(index)?.(how);
  };

  const [slots] = useState<TurnSlot[]>(() =>
    turns.map((_, index) => ({
      goesOnWhenPassed: true,
      join: start => {
        starters.current.set(index, start);
        return () => {
          starters.current.delete(index);
        };
      },
      onRest: () => {
        if (focusRef.current !== index) return;
        if (index + 1 < turns.length) {
          startAt(index + 1, 'next');
          return;
        }
        focusRef.current = null;
        setFocus(null);
      },
    })),
  );

  useEffect(() => {
    const target = root.current;
    if (!target || isStill) return;

    let startTimer = 0;
    const observer = new IntersectionObserver(
      entries => {
        const entry = entries.at(-1);
        if (!entry) return;
        const view = viewOf(entry);
        if (!isInViewEnough(view, STORY_SHARE)) return;
        observer.disconnect();
        startTimer = window.setTimeout(() => startAt(0, 'next'), STORY_LEAD_MS);
      },
      { threshold: VIEW_THRESHOLDS },
    );
    observer.observe(target);

    return () => {
      observer.disconnect();
      window.clearTimeout(startTimer);
    };
  }, [isStill]);

  return (
    <div ref={root} className='grid gap-x-6 gap-y-8 xl:grid-cols-2'>
      {turns.map((turn, index) => (
        <div
          key={turn.name}
          className={cn(
            'transition-[opacity,filter] duration-700 ease-settle',
            focus !== null && focus !== index && 'opacity-45 saturate-50',
          )}
        >
          <p className='mb-3 px-2 font-text text-[12px] font-semibold tracking-[0.14em] text-ink/60 uppercase'>
            {turn.name}
          </p>
          <div className='relative'>
            <TurnContext value={slots[index] ?? null}>{turn.figure}</TurnContext>
            {!isStill && (
              <button
                type='button'
                aria-label={`Play ${turn.name} from the start`}
                onClick={() => startAt(index, 'asked')}
                className='absolute inset-0 cursor-pointer rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-blue xl:rounded-[40px]'
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

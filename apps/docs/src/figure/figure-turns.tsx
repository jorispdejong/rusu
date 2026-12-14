'use client';

import { type ReactNode, createContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { cn } from '@rusu/ui/class-names';

import type { FigurePlay } from './player-context';
import { prefersReducedMotion, watchReducedMotion } from './reduced-motion';
import { isInViewEnough } from './view-share';

const STORY_SHARE = 0.4;
const STORY_LEAD_MS = 1500;
const THRESHOLDS = Array.from({ length: 21 }, (_, index) => index / 20);

export type TurnSlot = {
  join: (start: () => void) => () => void;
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
  const starters = useRef(new Map<number, () => void>());
  const focusRef = useRef<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const isStill = useSyncExternalStore(watchReducedMotion, prefersReducedMotion, () => false);

  const startAt = (index: number) => {
    focusRef.current = index;
    setFocus(index);
    starters.current.get(index)?.();
  };

  const [slots] = useState<TurnSlot[]>(() =>
    turns.map((_, index) => ({
      join: start => {
        starters.current.set(index, start);
        return () => {
          starters.current.delete(index);
        };
      },
      onRest: () => {
        if (focusRef.current !== index) return;
        if (index + 1 < turns.length) {
          startAt(index + 1);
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
        const view = {
          shownHeight: entry.intersectionRect.height,
          height: entry.boundingClientRect.height,
          screenHeight: window.innerHeight,
        };
        if (!isInViewEnough(view, STORY_SHARE)) return;
        observer.disconnect();
        startTimer = window.setTimeout(() => startAt(0), STORY_LEAD_MS);
      },
      { threshold: THRESHOLDS },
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
                onClick={() => startAt(index)}
                className='absolute inset-0 cursor-pointer rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-blue xl:rounded-[40px]'
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

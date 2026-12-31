'use client';

import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { cn } from '@rusu/ui/class-names';

import type { FigureStep } from '@/figure/frame/step-rail';
import type { FigurePhase, FigurePlay } from '@/figure/player/player-context';
import { prefersReducedMotion, watchReducedMotion } from '@/figure/player/reduced-motion';
import { type CurrentStep, stepForKey } from '@/figure/player/step-sequence';

import { TurnContext, type TurnSlot, type TurnStart } from './figure-turns';
import { EMPTY_STORY, storyOf } from './story-store';

const FOCUS_LEAD_MS = 600;
const TICK_INSET = 0.14;

type NodeState = 'plain' | 'upcoming' | 'current' | 'done';

const NODE_LOOK: Record<NodeState, string> = {
  plain: 'bg-surface text-ink/65 ring-1 ring-ink/20',
  upcoming: 'bg-surface text-ink/55 ring-1 ring-ink/15',
  current: 'bg-blue text-white ring-4 dark:text-ground ring-blue/15',
  done: 'bg-mint text-ink ring-1 ring-mint',
};

interface NodeProps {
  state: NodeState;
  number: number;
}

const Node = ({ state, number }: NodeProps) => (
  <span
    aria-hidden='true'
    className={cn(
      'absolute top-0 left-0 grid size-3 -translate-1/2 place-items-center rounded-full font-code text-[12px] font-semibold transition-[background-color,color,box-shadow] duration-500 ease-settle sm:size-6',
      NODE_LOOK[state],
    )}
  >
    {state === 'done' ? (
      <svg width='12' height='12' viewBox='0 0 12 12' fill='none' className='hidden sm:block'>
        <path
          d='M2.5 6.2L5 8.5L9.5 3.5'
          stroke='currentColor'
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ) : (
      <span className='hidden sm:inline'>{number}</span>
    )}
  </span>
);

type Shown = { target: CurrentStep; phase: FigurePhase };

interface StoryStopProps {
  story: string;
  index: number;
  name: string;
  steps: FigureStep[];
  children: ReactNode;
}

export const StoryStop = ({ story, index, name, steps, children }: StoryStopProps) => {
  const root = useRef<HTMLDivElement>(null);
  const starter = useRef<((how: TurnStart) => void) | null>(null);
  const play = useRef<FigurePlay | null>(null);
  const hasStarted = useRef(false);
  const [store] = useState(() => storyOf(story));
  const [shown, setShown] = useState<Shown>({ target: null, phase: 'waiting' });
  const snapshot = useSyncExternalStore(store.subscribe, store.read, () => EMPTY_STORY);
  const isStill = useSyncExternalStore(watchReducedMotion, prefersReducedMotion, () => false);

  const [slot] = useState<TurnSlot>(() => ({
    goesOnWhenPassed: false,
    join: start => {
      starter.current = start;
      return () => {
        starter.current = null;
      };
    },
    onRest: () => store.rest(index),
    onPlay: current => {
      play.current = current;
      setShown({ target: current.target, phase: current.phase });
      if (current.phase === 'chosen') {
        hasStarted.current = true;
        store.lead(index);
      }
    },
  }));

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    return store.join(index, element);
  }, [store, index]);

  const start = () => {
    hasStarted.current = true;
    store.lead(index);
    starter.current?.('asked');
  };

  const startOnFocus = useEffectEvent(() => {
    if (!hasStarted.current) start();
  });

  const isFocus = !isStill && snapshot.focus === index;

  useEffect(() => {
    if (!isFocus) return;
    const timer = window.setTimeout(startOnFocus, FOCUS_LEAD_MS);
    return () => window.clearTimeout(timer);
  }, [isFocus]);

  const geometry = snapshot.geometry[index];
  const count = steps.length;
  const tickAt = (number: number): number =>
    geometry
      ? geometry.figureTop +
        geometry.figureHeight * (TICK_INSET + ((1 - TICK_INSET * 2) * (number - 0.5)) / Math.max(count, 1))
      : 0;

  const isAgentHere = !isStill && snapshot.agent === index;
  const isMoving = shown.phase === 'story' || shown.phase === 'chosen';
  const agentAt = (() => {
    if (!geometry) return 0;
    if (isMoving) return shown.target === null ? 0 : tickAt(shown.target);
    return shown.phase === 'rest' ? geometry.height : 0;
  })();
  const isPast = snapshot.agent !== null && index < snapshot.agent;
  const trail = (() => {
    if (isStill || !geometry) return 0;
    if (snapshot.played[index] || isPast) return geometry.height;
    return isAgentHere ? agentAt : 0;
  })();
  const nodeState: NodeState = (() => {
    if (isStill) return 'plain';
    if (isFocus) return 'current';
    return snapshot.played[index] || isPast ? 'done' : 'upcoming';
  })();
  const isFaded = !isStill && snapshot.focus !== null && snapshot.focus !== index;
  const chosen = isMoving ? shown.target : null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = stepForKey(event.key, chosen, count);
    if (target === undefined) return;
    event.preventDefault();
    play.current?.choose(target);
  };

  return (
    <div ref={root} className='relative'>
      {geometry && (
        <div
          className='absolute left-[-10px] w-0 sm:left-[-20px]'
          style={{ top: geometry.top, height: geometry.height }}
        >
          <span aria-hidden='true' className='absolute inset-y-0 left-[-1px] w-[2px] rounded-full bg-ink/10' />
          <span
            aria-hidden='true'
            className='absolute top-0 left-[-1px] w-[2px] rounded-full bg-coral/70 transition-[height] duration-700 ease-settle'
            style={{ height: trail }}
          />
          <Node state={nodeState} number={index + 1} />
          <div role='toolbar' aria-label={`Steps of ${name}`} onKeyDown={handleKeyDown} className='absolute inset-0'>
            {steps.map((step, position) => {
              const number = position + 1;
              const isCurrent = chosen === number;
              return (
                <button
                  key={step.text}
                  type='button'
                  onClick={() => play.current?.choose(number)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Step ${number}: ${step.text}`}
                  className='group/tick absolute left-0 grid size-6 -translate-1/2 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blue'
                  style={{ top: tickAt(number) }}
                >
                  <span
                    className={cn(
                      'rounded-full transition-[background-color,width,height] duration-500 ease-settle',
                      isCurrent ? 'size-2.5 bg-blue' : 'size-1.5 bg-ink/30 group-hover/tick:bg-ink/60',
                    )}
                  />
                </button>
              );
            })}
          </div>
          {isAgentHere && (
            <span
              aria-hidden='true'
              className='pointer-events-none absolute left-0 size-3 -translate-1/2 rounded-full bg-coral shadow-[0_0_0_5px] shadow-coral/20 transition-[top] duration-700 ease-settle sm:size-3.5'
              style={{ top: agentAt }}
            />
          )}
        </div>
      )}
      <div className={cn('transition-[opacity,filter] duration-700 ease-settle', isFaded && 'opacity-45 saturate-50')}>
        <TurnContext value={slot}>{children}</TurnContext>
      </div>
      {!isStill && (
        <button
          type='button'
          aria-label={`Play ${name} from the start`}
          onClick={start}
          className='absolute inset-0 cursor-pointer rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-blue xl:rounded-[40px]'
        />
      )}
    </div>
  );
};

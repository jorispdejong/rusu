'use client';

import { type KeyboardEvent, type ReactNode, useContext } from 'react';

import { cn } from '@rusu/ui/class-names';

import { PlayContext } from '@/figure/player/player-context';
import { STEP_MS, nextStep, previousStep, stepForKey } from '@/figure/player/step-sequence';
import { TurnContext } from '@/figure/together/figure-turns';

import { railFitFor } from './rail-fit';

export type FigureStep = { agent?: string; text: string };

const ROUND_BUTTON =
  'group/rail grid shrink-0 cursor-pointer place-items-center rounded-full text-ink/70 transition-[background-color,color,scale] duration-300 ease-settle hover:bg-ink/6 hover:text-ink active:scale-90 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent';

interface ChevronProps {
  isBack: boolean;
}

const Chevron = ({ isBack }: ChevronProps) => (
  <svg
    width='18'
    height='18'
    viewBox='0 0 18 18'
    fill='none'
    aria-hidden='true'
    className={cn(
      'transition-transform duration-300 ease-settle',
      isBack ? 'rotate-180 group-hover/rail:-translate-x-0.5' : 'group-hover/rail:translate-x-0.5',
    )}
  >
    <path d='M7 4.5L11.5 9L7 13.5' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

const ReplayIcon = () => (
  <svg
    width='16'
    height='16'
    viewBox='0 0 16 16'
    fill='none'
    aria-hidden='true'
    className='transition-transform duration-500 ease-settle group-hover/replay:-rotate-180'
  >
    <path d='M2.75 8a5.25 5.25 0 1 0 1.6-3.78' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' />
    <path d='M2.5 2.25v3h3' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' />
  </svg>
);

interface RailButtonProps {
  label: string;
  isDisabled: boolean;
  onPress: () => void;
  className: string;
  children: ReactNode;
}

const RailButton = ({ label, isDisabled, onPress, className, children }: RailButtonProps) => (
  <button
    type='button'
    aria-label={label}
    onClick={onPress}
    disabled={isDisabled}
    className={cn(ROUND_BUTTON, className)}
  >
    {children}
  </button>
);

interface StepRailProps {
  steps: FigureStep[];
}

export const StepRail = ({ steps }: StepRailProps) => {
  const { target: step, step: shown, phase, request, choose, replay } = useContext(PlayContext);
  const turn = useContext(TurnContext);
  const count = steps.length;

  if (turn !== null) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = stepForKey(event.key, step, count);
    if (target === undefined) return;
    event.preventDefault();
    choose(target);
  };

  const fit = railFitFor(count);

  return (
    <div className='@container mt-3 flex justify-center xl:mt-4'>
      <div
        role='toolbar'
        aria-label='Steps of the figure'
        onKeyDown={handleKeyDown}
        className='flex max-w-full flex-nowrap items-center justify-center gap-0.5 rounded-full bg-surface/90 p-1.5 shadow-[0_14px_34px] shadow-night/10 ring-1 ring-ink/6 backdrop-blur-sm dark:shadow-night/50 dark:ring-ink/10'
      >
        <RailButton
          label='Previous step'
          isDisabled={step === 1}
          onPress={() => choose(previousStep(step, count))}
          className={fit.round}
        >
          <Chevron isBack />
        </RailButton>
        <ol aria-label='Steps' className='flex flex-nowrap items-center justify-center gap-0.5'>
          {steps.map((figureStep, index) => {
            const number = index + 1;
            const isCurrent = step === number;
            return (
              <li key={figureStep.text}>
                <button
                  type='button'
                  onClick={() => choose(number)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Step ${number}: ${figureStep.text}`}
                  className={cn(
                    'group/step relative grid h-8 cursor-pointer place-items-center overflow-clip rounded-full font-code text-[13px] transition-[width,background-color,color] duration-500 ease-settle',
                    isCurrent
                      ? cn('bg-blue font-semibold text-white dark:text-ground', fit.current)
                      : cn('text-ink/55 hover:bg-ink/6 hover:text-ink', fit.step),
                  )}
                >
                  {isCurrent && shown === number && phase === 'story' && (
                    <span
                      key={request}
                      aria-hidden='true'
                      className='absolute inset-y-0 left-0 animate-[figure-step-fill_linear_both] bg-white/25'
                      style={{ animationDuration: `${STEP_MS}ms` }}
                    />
                  )}
                  <span className={cn('relative', fit.number)}>{number}</span>
                  <span
                    aria-hidden='true'
                    className={cn(
                      'relative size-1.5 rounded-full',
                      isCurrent ? 'bg-white' : 'bg-ink/35 group-hover/step:bg-ink/60',
                      fit.dot,
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ol>
        <RailButton
          label='Next step'
          isDisabled={step === count}
          onPress={() => choose(nextStep(step, count))}
          className={fit.round}
        >
          <Chevron isBack={false} />
        </RailButton>
        <span aria-hidden='true' className='mx-1 h-5 w-px bg-ink/10' />
        <button
          type='button'
          onClick={replay}
          className={cn(
            'group/replay flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full pr-4 pl-3 text-[14px] font-semibold text-ink transition-[background-color,scale] duration-300 ease-settle hover:bg-ink/6 active:scale-95',
            fit.replay,
          )}
        >
          <ReplayIcon />
          <span className={fit.replayLabel}>Replay</span>
        </button>
      </div>
    </div>
  );
};

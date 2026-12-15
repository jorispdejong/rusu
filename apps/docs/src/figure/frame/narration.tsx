'use client';

import { useContext, useState } from 'react';

import { cn } from '@rusu/ui/class-names';

import { PlayContext } from '@/figure/player/player-context';
import type { CurrentStep } from '@/figure/player/step-sequence';

import type { FigureStep } from './step-rail';

const SHOWN_LINES = 2;

type Line = { id: number; step: CurrentStep };

interface NarrationProps {
  steps: FigureStep[];
  summary: string;
  isShown?: boolean;
}

export const Narration = ({ steps, summary, isShown = true }: NarrationProps) => {
  const { step } = useContext(PlayContext);
  const [lines, setLines] = useState<Line[]>([{ id: 0, step: null }]);
  const latest = lines.at(-1);

  if (latest && latest.step !== step)
    setLines(
      step === null ? [{ id: latest.id + 1, step }] : [...lines, { id: latest.id + 1, step }].slice(-SHOWN_LINES),
    );

  const textOf = (shown: CurrentStep): FigureStep =>
    shown === null ? { text: summary } : (steps[shown - 1] ?? { text: summary });
  const current = textOf(step);

  if (!isShown)
    return (
      <p aria-live='polite' className='sr-only'>
        {current.agent ? `agent ${current.agent} ${current.text}` : current.text}
      </p>
    );

  return (
    <div className='mt-3 xl:mt-4'>
      <p aria-live='polite' className='sr-only'>
        {current.agent ? `agent ${current.agent} ${current.text}` : current.text}
      </p>
      <ul
        aria-hidden='true'
        className='flex min-h-[48px] flex-col items-center justify-end text-center font-code text-[12px] leading-[22px] xl:text-[13px]'
      >
        {lines.map((line, order) => {
          const shown = textOf(line.step);
          const isLatest = order === lines.length - 1;
          return (
            <li
              key={line.id}
              className={cn(
                'animate-rise xl:whitespace-nowrap',
                isLatest ? (line.step === null ? 'text-ink/60' : 'text-ink/85') : 'hidden text-ink/35 xl:block',
              )}
            >
              {shown.agent && (
                <span className='font-medium whitespace-pre text-[color-mix(in_oklab,var(--color-coral)_86%,var(--color-ink))]'>
                  agent {shown.agent}
                  {'  '}
                </span>
              )}
              {shown.text}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

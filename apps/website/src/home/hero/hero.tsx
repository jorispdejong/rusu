'use client';

import { useState } from 'react';

import { cn } from '@rusu/ui/class-names';
import { SceneCanvas } from '@rusu/ui/scene/scene-canvas';
import { Wordmark } from '@rusu/ui/wordmark';

import { createHeroScene } from '@/home/hero/scene';
import { PromptActions } from '@/prompt/prompt-actions';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

const LOG_LENGTH = 3;
const LINE_STEP_MILLISECONDS = 90;

interface LogLine {
  id: number;
  text: string;
}

export const Hero = () => {
  const [lines, setLines] = useState<LogLine[]>([]);

  const handleNote = (text: string) => {
    setLines(current => [...current, { id: (current.at(-1)?.id ?? 0) + 1, text }].slice(-LOG_LENGTH));
  };

  return (
    <section className='relative -mt-(--site-header-height) flex min-h-[max(100svh,680px)] items-center overflow-clip bg-linear-to-b from-ground via-cyan/5 via-60% to-ground py-(--site-header-height)'>
      <div className='mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-16'>
        <div className='relative z-10 flex flex-col items-start gap-9 max-lg:items-center max-lg:pt-10 max-lg:text-center'>
          <h1 className='font-display'>
            <span className='block animate-rise'>
              <span className='sr-only'>Rusu</span>
              <Wordmark className='h-auto w-[290px] max-lg:mx-auto sm:w-[400px] xl:w-[520px]' />
            </span>{' '}
            <span className='mt-8 block text-[30px] leading-[1.1] font-medium tracking-[-0.035em] sm:text-[42px] xl:mt-12 xl:text-[54px]'>
              <span className='block animate-rise' style={{ animationDelay: `${LINE_STEP_MILLISECONDS}ms` }}>
                The project engine
              </span>{' '}
              <span className='block animate-rise' style={{ animationDelay: `${2 * LINE_STEP_MILLISECONDS}ms` }}>
                <Stress>for agents</Stress>
              </span>
            </span>
          </h1>
          <PromptActions
            className='flex max-w-full animate-rise flex-col items-start gap-[22px] [animation-delay:380ms] max-lg:items-center'
            linkClassName='rounded-sm font-bold transition-colors hover:text-blue'
          />
        </div>
        <div className='relative mx-auto aspect-square w-full max-w-[640px] max-lg:max-w-[340px]'>
          <Pool className='inset-[6%] from-mint/70' />
          <SceneCanvas
            createScene={createHeroScene}
            onNote={handleNote}
            className='absolute -inset-[18%] size-[136%] max-w-none'
          />
          <ul
            aria-hidden='true'
            className='absolute inset-x-0 bottom-0 flex h-[66px] flex-col items-center justify-end font-code text-[12px] leading-[22px] max-lg:hidden'
          >
            {lines.map((line, order) => (
              <li
                key={line.id}
                className={cn(
                  'animate-rise whitespace-nowrap',
                  order === lines.length - 1 ? 'text-ink/80' : 'text-ink/40',
                )}
              >
                {line.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

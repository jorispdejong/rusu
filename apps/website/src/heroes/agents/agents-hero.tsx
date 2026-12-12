'use client';

import { useState } from 'react';

import { cn } from '@rusu/ui/class-names';

import { HERO_FRAME } from '@/heroes/hero-frame';
import { createCentredStoryScene } from '@/heroes/story/story-scene';
import { PromptActions } from '@/prompt/prompt-actions';
import { SceneCanvas } from '@/scene/scene-canvas';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

const LOG_LENGTH = 3;

interface LogLine {
  id: number;
  text: string;
}

export const AgentsHero = () => {
  const [lines, setLines] = useState<LogLine[]>([]);

  const handleNote = (text: string) => {
    setLines(current => [...current, { id: (current.at(-1)?.id ?? 0) + 1, text }].slice(-LOG_LENGTH));
  };

  return (
    <section className={cn(HERO_FRAME, 'flex-col items-center pb-(--site-header-height)')}>
      <Pool className='top-1/2 left-1/2 size-[900px] -translate-1/2 from-mint/60' />
      <SceneCanvas createScene={createCentredStoryScene} onNote={handleNote} className='absolute inset-0 size-full' />
      <div className='relative flex flex-1 items-end px-5 pb-6'>
        <h1 className='animate-rise text-center font-display text-[40px] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-[60px] lg:text-[76px]'>
          The project engine
          <br />
          <Stress>for agents</Stress>
        </h1>
      </div>
      <div aria-hidden='true' className='h-[36svh] max-h-[360px] min-h-[240px] shrink-0' />
      <div className='relative flex flex-1 flex-col items-center gap-4 px-5 pt-6 pb-16'>
        <PromptActions
          className='flex max-w-full animate-rise flex-col items-center gap-[18px] [animation-delay:300ms]'
          linkClassName='rounded-sm font-bold transition-colors hover:text-blue'
        />
        <ul
          aria-hidden='true'
          className='flex h-[66px] flex-col items-center justify-end font-code text-[12px] leading-[22px]'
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
    </section>
  );
};

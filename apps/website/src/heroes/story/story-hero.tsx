'use client';

import { useState } from 'react';

import { cn } from '@rusu/ui/class-names';

import { HeroCopy } from '@/heroes/hero-copy';
import { HERO_FRAME } from '@/heroes/hero-frame';
import { createBesideStoryScene } from '@/heroes/story/story-scene';
import { SceneCanvas } from '@/scene/scene-canvas';
import { Pool } from '@/section/pool';

const LOG_LENGTH = 3;

interface LogLine {
  id: number;
  text: string;
}

export const StoryHero = () => {
  const [lines, setLines] = useState<LogLine[]>([]);

  const handleNote = (text: string) => {
    setLines(current => [...current, { id: (current.at(-1)?.id ?? 0) + 1, text }].slice(-LOG_LENGTH));
  };

  return (
    <section className={cn(HERO_FRAME, 'items-center pb-(--site-header-height)')}>
      <div className='mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-16'>
        <HeroCopy
          lines={['The project', 'engine']}
          stressed='for agents'
          align='start'
          headlineClassName='text-[46px] sm:text-[68px] xl:text-[92px]'
          className='z-10 max-lg:items-center max-lg:text-center'
        />
        <div className='relative mx-auto aspect-square w-full max-w-[640px] max-lg:order-first max-lg:max-w-[340px]'>
          <Pool className='inset-[6%] from-mint/70' />
          <SceneCanvas
            createScene={createBesideStoryScene}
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

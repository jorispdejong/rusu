'use client';

import { cn } from '@rusu/ui/class-names';

import { HERO_FRAME } from '@/heroes/hero-frame';
import { createTunnelScene } from '@/heroes/tunnel/tunnel-scene';
import { PromptActions } from '@/prompt/prompt-actions';
import { SceneCanvas } from '@/scene/scene-canvas';
import { Stress } from '@/section/stress';

export const TunnelHero = () => (
  <section className={cn(HERO_FRAME, 'h-[max(100svh,680px)] flex-col items-center pb-20')}>
    <h1 className='relative z-10 animate-rise px-5 pt-4 text-center font-display text-[38px] leading-[1.05] font-semibold tracking-[-0.045em] sm:text-[56px] lg:pt-6 lg:text-[68px]'>
      The project engine <Stress>for agents</Stress>
    </h1>
    <div className='relative min-h-0 w-full flex-1'>
      <SceneCanvas
        createScene={createTunnelScene}
        className='absolute top-1/2 left-1/2 aspect-square h-[112%] max-w-none -translate-1/2'
      />
    </div>
    <PromptActions
      className='relative z-10 -mt-10 flex max-w-full animate-rise flex-col items-center gap-[18px] px-5 [animation-delay:300ms]'
      linkClassName='rounded-sm font-bold transition-colors hover:text-blue'
    />
  </section>
);

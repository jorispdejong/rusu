'use client';

import { cn } from '@rusu/ui/class-names';

import { createGardenScene } from '@/heroes/garden/garden-scene';
import { HeroCopy } from '@/heroes/hero-copy';
import { HERO_FRAME } from '@/heroes/hero-frame';
import { SceneCanvas } from '@/scene/scene-canvas';
import { Pool } from '@/section/pool';

export const GardenHero = () => (
  <section className={cn(HERO_FRAME, 'cursor-crosshair items-center justify-center pb-(--site-header-height)')}>
    <Pool className='top-1/2 left-1/2 size-[840px] -translate-1/2 from-mint/70' />
    <SceneCanvas createScene={createGardenScene} className='absolute inset-0 size-full' />
    <HeroCopy
      lines={['The project', 'engine']}
      stressed='for agents'
      align='center'
      headlineClassName='text-[46px] sm:text-[72px] lg:text-[100px]'
      className='w-full max-w-[800px] px-5'
    />
    <p className='absolute bottom-6 left-1/2 -translate-x-1/2 animate-rise font-code text-[12px] leading-5 whitespace-nowrap text-ink/55 [animation-delay:900ms]'>
      click anywhere to <span className='font-semibold text-ink/80'>rusu init</span> a project
    </p>
  </section>
);

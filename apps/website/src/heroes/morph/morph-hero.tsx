'use client';

import { cn } from '@rusu/ui/class-names';

import { HeroCopy } from '@/heroes/hero-copy';
import { HERO_FRAME } from '@/heroes/hero-frame';
import { createMorphScene } from '@/heroes/morph/morph-scene';
import { SceneCanvas } from '@/scene/scene-canvas';
import { Pool } from '@/section/pool';

export const MorphHero = () => (
  <section className={cn(HERO_FRAME, 'items-center pb-(--site-header-height)')}>
    <div className='mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 sm:px-10 lg:grid-cols-[1fr_1fr] lg:px-16'>
      <HeroCopy
        lines={['The project', 'engine']}
        stressed='for agents'
        align='start'
        headlineClassName='text-[46px] sm:text-[68px] xl:text-[92px]'
        className='z-10 max-lg:items-center max-lg:text-center'
      />
      <div className='relative mx-auto aspect-square w-full max-w-[640px] cursor-pointer max-lg:order-first max-lg:max-w-[340px]'>
        <Pool className='inset-[6%] from-mint/70' />
        <SceneCanvas createScene={createMorphScene} className='absolute inset-0 size-full' />
      </div>
    </div>
  </section>
);

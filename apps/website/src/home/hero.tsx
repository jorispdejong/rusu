import Image from 'next/image';

import { HERO_MARKS } from '@/home/hero-marks';
import { PromptActions } from '@/prompt/prompt-actions';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

export const Hero = () => (
  <section className='relative overflow-clip bg-linear-to-b from-ground via-cyan/5 via-60% to-ground'>
    <div
      aria-hidden='true'
      className='pointer-events-none absolute top-0 left-1/2 h-[960px] w-[1440px] -translate-x-1/2'
    >
      <Pool className='top-5 left-[300px] size-[840px] from-mint/70' />
      <Pool className='-top-[120px] left-[1000px] size-[700px] from-blue/12' />
      <div className='hidden lg:block'>
        {HERO_MARKS.map(mark => (
          <Image
            key={mark.name}
            src={mark.image}
            alt=''
            width={mark.size}
            height={mark.size}
            className='absolute max-w-none origin-top-left'
            style={{ left: mark.left, top: mark.top, rotate: `${mark.degrees}deg` }}
          />
        ))}
      </div>
    </div>
    <div className='relative mx-auto flex w-full max-w-[800px] flex-col items-center gap-11 px-5 pt-16 pb-24 lg:h-[960px] lg:pt-[220px] lg:pb-0'>
      <h1 className='text-center font-display text-[46px] leading-[1] font-semibold tracking-[-0.045em] sm:text-[72px] lg:text-[100px]'>
        The project
        <br />
        engine
        <br />
        <Stress>for agents</Stress>
      </h1>
      <PromptActions
        className='flex max-w-full flex-col items-center gap-[22px]'
        linkClassName='rounded-sm font-bold transition-colors hover:text-blue'
      />
    </div>
  </section>
);

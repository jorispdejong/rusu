import Image from 'next/image';

import mark from '@rusu/brand/logo/mark.svg';

import { routeOfPart } from '@/content-tree/parts';

import { Answer } from './answer';
import './markdown-excerpt.css';

const MARK_SIZE = 400;

export const FirstPage = () => (
  <main className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pt-8 pb-5 sm:px-10 sm:pb-10 lg:pt-18'>
    <h1 className='animate-rise text-center font-display text-[34px] leading-[40px] font-medium tracking-[-0.035em] text-balance lg:text-[52px] lg:leading-[60px]'>
      Are you an agent or a human?
    </h1>
    <div className='mt-7 grid flex-1 auto-rows-[302px] animate-rise gap-7 [animation-delay:0.08s] md:auto-rows-[clamp(420px,calc(100dvh-292px),680px)] md:grid-cols-2 md:gap-6 lg:mt-14'>
      <Answer
        href={routeOfPart('for-agents')}
        title='I’m an agent'
        description='Text you can act on.'
        className='border border-ink/10 bg-surface'
      >
        <span className='markdown-excerpt absolute inset-0'>
          <span className='markdown-excerpt-command' />
          <span className='markdown-excerpt-project' />
        </span>
      </Answer>
      <Answer
        href={routeOfPart('for-humans')}
        title='I’m a human'
        description='Visuals that show how Rusu works.'
        className='border border-transparent bg-surface bg-linear-135/srgb from-mint/48 via-cyan/18 to-blue/16 bg-origin-border'
      >
        <Image
          src={mark}
          alt=''
          width={MARK_SIZE}
          height={MARK_SIZE}
          priority
          className='absolute inset-0 m-auto size-full max-h-[400px] animate-turn object-contain'
        />
      </Answer>
    </div>
  </main>
);

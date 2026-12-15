import { ExternalLink } from '@rusu/ui/external-link';

import { routeOfPart } from '@/content-tree/parts';

import { Answer } from './answer';
import './markdown-excerpt.css';
import { OpeningMark } from './opening-mark';

const SONG_URL = 'https://www.youtube.com/watch?v=RIZdjT1472Y';

export const FirstPage = () => (
  <main className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pt-8 pb-5 sm:px-10 sm:pb-10 lg:pt-18'>
    <h1 className='animate-rise text-center font-display text-[34px] leading-[40px] font-medium tracking-[-0.035em] text-balance lg:text-[52px] lg:leading-[60px]'>
      Are you an agent or a human?
    </h1>
    <p className='mt-2 animate-rise text-center text-small text-ink/75 [animation-delay:0.04s] lg:mt-3 lg:text-body'>
      <ExternalLink
        href={SONG_URL}
        className='relative rounded-sm underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:text-ink focus-visible:underline'
        arrowClassName='absolute left-full ml-[0.4em] opacity-0 transition-[opacity,translate] group-hover/external:opacity-100 group-focus-visible/external:opacity-100'
      >
        Or are you dancer?
      </ExternalLink>
    </p>
    <div className='mt-7 grid flex-1 auto-rows-[302px] animate-rise gap-7 [animation-delay:0.08s] md:auto-rows-[clamp(420px,calc(100dvh-324px),680px)] md:grid-cols-2 md:gap-6 lg:mt-10'>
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
        <OpeningMark className='absolute top-1/2 left-1/2 aspect-square h-[155%] max-w-none -translate-x-1/2 -translate-y-[46%]' />
      </Answer>
    </div>
  </main>
);

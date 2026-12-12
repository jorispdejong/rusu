import Image from 'next/image';

import lostMark from '@rusu/brand/logo/far-apart.svg';

import { ArrowLink } from '@/links/arrow-link';
import { SectionLabel } from '@/section/label';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

export const NotFound = () => (
  <main className='relative flex flex-1 flex-col items-center justify-center overflow-clip px-5 py-24 text-center'>
    <Pool className='top-1/2 left-1/2 size-[720px] -translate-1/2 from-mint/60' />
    <div className='relative flex animate-rise flex-col items-center gap-6'>
      <Image src={lostMark} alt='' width={120} height={120} className='animate-turn' />
      <SectionLabel>Page not found</SectionLabel>
      <h1 className='font-display text-[40px] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-[60px]'>
        Nothing lives here.
        <br />
        <Stress>The project does.</Stress>
      </h1>
      <ArrowLink href='/' className='rounded-sm text-[16px] leading-[22px] font-bold transition-colors hover:text-blue'>
        Back to the home page
      </ArrowLink>
    </div>
  </main>
);

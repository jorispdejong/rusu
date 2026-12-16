import { cn } from '@rusu/ui/class-names';
import { ExternalLink } from '@rusu/ui/external-link';
import { Reveal } from '@rusu/ui/motion/reveal';
import { RISE, staggered } from '@rusu/ui/motion/rise';
import { DOCS_URL } from '@rusu/utils/site-links';

import { SectionLabel } from '@/section/label';

export const ByHand = () => (
  <section className='flex w-full flex-col items-center px-5 pt-20 pb-24 lg:pt-[120px] lg:pb-[140px]'>
    <Reveal className='flex flex-col items-center gap-5 text-center lg:gap-6'>
      <SectionLabel className={RISE}>By hand</SectionLabel>
      <h2
        style={staggered(1)}
        className={cn(
          RISE,
          'font-display text-[28px] leading-[1.18] font-medium tracking-[-0.03em] text-balance sm:text-[36px] lg:text-[44px] lg:leading-[52px]',
        )}
      >
        Really want to do it yourself?
      </h2>
      <p
        style={staggered(2)}
        className={cn(RISE, 'text-[18px] leading-7 text-ink/80 lg:text-[20px] lg:leading-[30px]')}
      >
        Fair enough. The commands are at{' '}
        <ExternalLink
          href={DOCS_URL}
          className='rounded-sm font-semibold text-blue decoration-2 underline-offset-4 hover:underline'
        >
          {new URL(DOCS_URL).host}
        </ExternalLink>
      </p>
    </Reveal>
  </section>
);

import Image from 'next/image';

import zoom from '@rusu/brand/logo/zoom.svg';
import { cn } from '@rusu/ui/class-names';
import { Reveal } from '@rusu/ui/motion/reveal';
import { RISE, staggered } from '@rusu/ui/motion/rise';

import { PromptActions } from '@/prompt/prompt-actions';

export const Closing = () => (
  <section className='flex justify-center px-5 pt-20 pb-10 lg:px-8 lg:pt-[120px]'>
    <Reveal className='relative flex w-full max-w-[1376px] flex-col justify-center gap-8 overflow-clip rounded-[28px] bg-linear-120 from-blue via-[color-mix(in_oklab,var(--color-blue)_84%,var(--color-cyan))] via-45% to-[color-mix(in_oklab,var(--color-cyan)_58%,var(--color-night))] xl:via-[color-mix(in_oklab,var(--color-blue)_72%,var(--color-cyan))] xl:to-cyan px-6 dark:from-surface dark:via-[color-mix(in_oklab,var(--color-blue)_16%,var(--color-surface))] dark:to-[color-mix(in_oklab,var(--color-cyan)_34%,var(--color-surface))] dark:inset-ring dark:inset-ring-ink/10 py-16 lg:rounded-[44px] lg:px-20 xl:h-[600px] xl:py-0'>
      <Image
        src={zoom}
        alt=''
        width={600}
        height={600}
        className='pointer-events-none absolute top-0 right-0 hidden h-full w-auto max-w-none animate-breathe xl:block'
      />
      <h2
        className={cn(
          RISE,
          'relative max-w-[700px] font-display text-[40px] leading-[1.06] font-medium tracking-[-0.04em] text-white sm:text-[56px] xl:max-w-[560px] xl:text-[64px] min-[90rem]:max-w-[700px] min-[90rem]:text-[76px] min-[90rem]:leading-[80px]',
        )}
      >
        Leave it ready for the next one.
      </h2>
      <PromptActions
        className={cn(RISE, 'relative flex max-w-full flex-col items-start gap-[22px]')}
        style={staggered(2)}
        linkClassName='rounded-sm font-semibold text-white transition-colors outline-white hover:text-mint dark:hover:text-white/75'
      />
    </Reveal>
  </section>
);

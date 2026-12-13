import Image from 'next/image';

import libraryLine from '@rusu/brand/logo/hair-blue.svg';
import engineLine from '@rusu/brand/logo/line-paper.svg';
import { cn } from '@rusu/ui/class-names';
import { Reveal } from '@rusu/ui/motion/reveal';
import { LIFT, RISE, staggered } from '@rusu/ui/motion/rise';

import { SectionLabel } from '@/section/label';

const COMMANDS = ['rusu init', 'rusu upgrade', 'rusu self update'];

const PART_NAME = 'font-code text-[14px] leading-[18px] font-semibold';

const PART_TITLE = 'font-display text-[28px] leading-[34px] font-semibold tracking-[-0.02em]';

export const InTheBox = () => (
  <section className='mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-5 pt-20 pb-10 sm:px-10 lg:px-16 lg:pt-[120px]'>
    <Reveal className={cn(RISE, 'flex max-w-[720px] flex-col gap-[22px]')}>
      <SectionLabel className='text-[14px] leading-[18px] tracking-[0.12em]'>What is in the box</SectionLabel>
      <h2 className='font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-[48px] lg:text-[60px] lg:leading-[66px]'>
        Three parts that travel together.
      </h2>
    </Reveal>
    <Reveal className='grid gap-5 lg:grid-cols-[520fr_772fr]'>
      <div className={RISE}>
        <article
          className={cn(
            LIFT,
            'relative flex min-h-[420px] flex-col justify-end gap-3.5 overflow-clip rounded-[32px] bg-linear-150 from-blue via-[color-mix(in_oklab,var(--color-blue)_68%,var(--color-night))] via-55% to-cyan to-[130%] dark:from-[color-mix(in_oklab,var(--color-blue)_30%,var(--color-surface))] dark:via-surface dark:to-[color-mix(in_oklab,var(--color-cyan)_30%,var(--color-surface))] dark:inset-ring dark:inset-ring-ink/10 p-8 text-white hover:shadow-[0_24px_50px] hover:shadow-blue/25 lg:h-[520px] lg:p-10',
          )}
        >
          <Image
            src={engineLine}
            alt=''
            width={440}
            height={440}
            className='pointer-events-none absolute -top-[90px] -right-[90px] size-[300px] max-w-none animate-turn opacity-90 xl:-top-[110px] xl:-right-[120px] xl:size-[440px]'
          />
          <p className={`relative text-mint dark:text-cyan ${PART_NAME}`}>engine</p>
          <h3 className='relative font-display text-[28px] leading-[34px] font-semibold tracking-[-0.02em] lg:text-[34px] lg:leading-10'>
            The part that is the same in every project
          </h3>
          <p className='relative max-w-[420px] text-[16px] leading-[25px] text-white/88'>
            The manuals every agent reads, and the tooling beside them.
          </p>
        </article>
      </div>
      <div className='flex flex-col gap-5'>
        <div className={RISE} style={staggered(1)}>
          <article
            className={cn(
              LIFT,
              'flex flex-col gap-6 rounded-[32px] border border-ink/6 bg-surface px-8 py-9 hover:shadow-[0_20px_44px] hover:shadow-night/8 lg:px-10 xl:h-[250px] xl:flex-row xl:items-center xl:gap-9',
            )}
          >
            <div className='flex flex-col gap-3 xl:w-[300px] xl:shrink-0'>
              <p className={`text-coral ${PART_NAME}`}>cli</p>
              <h3 className={PART_TITLE}>One binary, rusu</h3>
              <p className='text-[16px] leading-[25px] text-ink/84'>
                Puts Rusu in a project and brings it to newer versions.
              </p>
            </div>
            <pre className='flex grow flex-col gap-2 overflow-x-auto rounded-[18px] bg-night px-6 py-[22px] text-[14px] leading-[22px] text-white'>
              {COMMANDS.map(command => (
                <code key={command}>
                  <span className='text-cyan select-none'>$ </span>
                  {command}
                </code>
              ))}
            </pre>
          </article>
        </div>
        <div className={RISE} style={staggered(2)}>
          <article
            className={cn(
              LIFT,
              'relative flex items-center overflow-clip rounded-[32px] bg-linear-120 from-mint to-cyan/24 px-8 py-9 hover:shadow-[0_20px_44px] hover:shadow-cyan/25 lg:px-10 xl:h-[250px]',
            )}
          >
            <Image
              src={libraryLine}
              alt=''
              width={340}
              height={340}
              className='pointer-events-none absolute -top-[60px] -right-[88px] hidden max-w-none animate-turn opacity-70 xl:block'
            />
            <div className='relative flex max-w-[420px] flex-col gap-3'>
              <p className={`text-blue ${PART_NAME}`}>library</p>
              <h3 className={PART_TITLE}>Somewhere to start from</h3>
              <p className='text-[16px] leading-[25px] text-ink/90'>
                Conventions and prompts a project can start from.
              </p>
            </div>
          </article>
        </div>
      </div>
    </Reveal>
  </section>
);

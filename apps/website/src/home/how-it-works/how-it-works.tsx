import { cn } from '@rusu/ui/class-names';
import { Reveal } from '@rusu/ui/motion/reveal';
import { RISE, staggered } from '@rusu/ui/motion/rise';

import { ProjectMarks } from '@/home/how-it-works/project-marks';
import { Terminal } from '@/home/how-it-works/terminal';
import { Threads } from '@/home/how-it-works/threads';
import { SectionLabel } from '@/section/label';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

export const HowItWorks = () => (
  <section className='flex flex-col items-center gap-10 overflow-clip px-5 pt-20 pb-10 lg:px-8 lg:pt-[120px] lg:pb-[60px] xl:gap-2'>
    <Reveal className='flex w-full max-w-[1376px] flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:px-8'>
      <div className={cn(RISE, 'flex max-w-[760px] flex-col gap-[22px]')}>
        <SectionLabel>One binary, many projects</SectionLabel>
        <h2 className='font-display text-[38px] leading-[1.08] font-medium tracking-[-0.04em] sm:text-[56px] lg:text-[72px] lg:leading-[76px]'>
          One binary.
          <br />
          <Stress>Project after project.</Stress>
        </h2>
      </div>
      <p
        style={staggered(2)}
        className={cn(RISE, 'max-w-[400px] text-[18px] leading-7 text-ink/85 lg:pb-2 lg:text-[20px] lg:leading-[30px]')}
      >
        One <code className='text-ink'>rusu</code> on your machine. Every project it runs in is different. The engine is
        the same.
      </p>
    </Reveal>
    <Reveal className='flex w-full justify-center'>
      <div
        role='img'
        aria-label='A terminal where rusu init is typed in five folders. Each one becomes a project with a mark of its own.'
        className='relative flex w-full flex-col items-center gap-10 xl:block xl:h-[740px] xl:w-[1376px] xl:shrink-0 xl:-translate-x-10 xl:[zoom:0.87] min-[90rem]:[zoom:1]'
      >
        <Pool className='top-[60px] -left-[120px] hidden size-[760px] from-mint/70 xl:block' />
        <Pool className='-top-5 left-[700px] hidden size-[720px] from-cyan/22 xl:block' />
        <Pool className='top-[200px] left-[900px] hidden size-[620px] from-cyan/14 xl:block' />
        <Threads />
        <Terminal />
        <ProjectMarks />
      </div>
    </Reveal>
  </section>
);

import Image, { type StaticImageData } from 'next/image';
import type { CSSProperties } from 'react';

import thesisMark from '@rusu/brand/logo/var-01.svg';
import recipesMark from '@rusu/brand/logo/var-02.svg';
import homeLabMark from '@rusu/brand/logo/var-04.svg';
import billingApiMark from '@rusu/brand/logo/var-12.svg';
import gameJamMark from '@rusu/brand/logo/var-20.svg';
import { cn } from '@rusu/ui/class-names';
import { Reveal } from '@rusu/ui/motion/reveal';
import { RISE, after, staggered } from '@rusu/ui/motion/rise';

import { SectionLabel } from '@/section/label';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

interface Project {
  folder: string;
  mark: StaticImageData;
  size: number;
  place: string;
  thread: string;
  threadStart: number;
}

const PROJECTS: Project[] = [
  {
    folder: '~/recipes',
    mark: recipesMark,
    size: 130,
    place: 'xl:top-[90px] xl:left-[760px]',
    thread: 'M572 206 C 660 206, 690 155, 776 155',
    threadStart: 206,
  },
  {
    folder: '~/billing-api',
    mark: billingApiMark,
    size: 170,
    place: 'xl:top-[120px] xl:left-[1060px]',
    thread: 'M572 282 C 820 282, 900 205, 1080 205',
    threadStart: 282,
  },
  {
    folder: '~/thesis',
    mark: thesisMark,
    size: 130,
    place: 'xl:top-[295px] xl:left-[800px]',
    thread: 'M572 358 C 680 358, 720 360, 816 360',
    threadStart: 358,
  },
  {
    folder: '~/home-lab',
    mark: homeLabMark,
    size: 210,
    place: 'xl:top-[360px] xl:left-[1160px]',
    thread: 'M572 434 C 840 434, 950 465, 1184 465',
    threadStart: 434,
  },
  {
    folder: '~/game-jam',
    mark: gameJamMark,
    size: 140,
    place: 'xl:top-[530px] xl:left-[830px]',
    thread: 'M572 510 C 670 510, 730 600, 847 600',
    threadStart: 510,
  },
];

const THREAD_ORIGIN = 572;

const LINE_STEP_MILLISECONDS = 450;
const THREAD_AFTER_LINE_MILLISECONDS = 300;
const MARK_AFTER_LINE_MILLISECONDS = 800;

const DRIFT_SECONDS = [15, 19, 13, 21, 17];

const lineStart = (order: number): number => order * LINE_STEP_MILLISECONDS;

const Threads = () => (
  <svg
    aria-hidden='true'
    viewBox='0 0 1376 740'
    className='pointer-events-none absolute top-0 left-0 hidden h-[740px] w-[1376px] xl:block'
  >
    <defs>
      <linearGradient id='thread' x1={THREAD_ORIGIN} y1='0' x2='1160' y2='0' gradientUnits='userSpaceOnUse'>
        <stop offset='0' stopColor='var(--color-blue)' stopOpacity='0.6' />
        <stop offset='1' stopColor='var(--color-cyan)' stopOpacity='0.95' />
      </linearGradient>
    </defs>
    {PROJECTS.map((project, order) => (
      <path
        key={project.folder}
        d={project.thread}
        pathLength='1'
        fill='none'
        stroke='url(#thread)'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeDasharray='1'
        className='transition-[stroke-dashoffset] duration-700 ease-out waiting:[stroke-dashoffset:1]'
        style={after(lineStart(order) + THREAD_AFTER_LINE_MILLISECONDS)}
      />
    ))}
    {PROJECTS.map((project, order) => (
      <circle
        key={project.folder}
        cx={THREAD_ORIGIN}
        cy={project.threadStart}
        r='4'
        fill='var(--color-surface)'
        stroke='var(--color-blue)'
        strokeWidth='1.5'
        className='transition-opacity duration-300 waiting:opacity-0'
        style={after(lineStart(order) + THREAD_AFTER_LINE_MILLISECONDS)}
      />
    ))}
  </svg>
);

const Terminal = () => (
  <div
    className={cn(
      RISE,
      'relative flex w-full max-w-[500px] flex-col rounded-3xl border border-surface bg-surface/85 dark:border-ink/10 shadow-[0_24px_60px] shadow-night/12 xl:absolute xl:top-[98px] xl:left-[72px] xl:h-[544px] xl:w-[500px]',
    )}
  >
    <div className='flex h-14 shrink-0 items-center gap-2 border-b border-ink/7 px-6'>
      <span className='size-3 rounded-full bg-coral' />
      <span className='size-3 rounded-full bg-cyan' />
      <span className='size-3 rounded-full bg-mint' />
    </div>
    <div className='flex flex-col gap-7 px-6 pt-7 pb-8 font-code text-[16px] leading-8 sm:text-[22px] xl:gap-11 xl:px-9 xl:pt-9 xl:pb-10'>
      {PROJECTS.map((project, order) => (
        <p key={project.folder} className='flex h-8 items-center gap-4 whitespace-nowrap'>
          <span
            className='font-medium text-blue transition-opacity duration-200 waiting:opacity-0'
            style={after(lineStart(order))}
          >
            {project.folder}
          </span>
          <span
            className='font-semibold transition-[clip-path] duration-300 ease-[steps(9)] [clip-path:inset(0)] waiting:[clip-path:inset(0_100%_0_0)]'
            style={after(lineStart(order) + 100)}
          >
            rusu init
          </span>
        </p>
      ))}
      <p
        className='flex h-8 items-center gap-4 whitespace-nowrap transition-opacity duration-200 waiting:opacity-0'
        style={after(lineStart(PROJECTS.length))}
      >
        <span className='font-medium text-blue'>~/next</span>
        <span className='h-[26px] w-3 animate-blink rounded-xs bg-coral' />
      </p>
    </div>
  </div>
);

export const HowItWorks = () => (
  <section className='flex flex-col items-center gap-10 overflow-clip px-5 pt-20 pb-10 lg:px-8 lg:pt-[120px] lg:pb-[60px] xl:gap-2'>
    <Reveal className='flex w-full max-w-[1376px] flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:px-8'>
      <div className={cn(RISE, 'flex max-w-[760px] flex-col gap-[22px]')}>
        <SectionLabel className='text-[14px] leading-[18px] tracking-[0.12em]'>One binary, many projects</SectionLabel>
        <h2 className='font-display text-[38px] leading-[1.08] font-semibold tracking-[-0.04em] sm:text-[56px] lg:text-[72px] lg:leading-[76px]'>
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
        <div className='flex flex-wrap items-center justify-center gap-6 xl:contents'>
          {PROJECTS.map((project, order) => (
            <span
              key={project.folder}
              className={cn(
                'block size-20 transition-[opacity,scale] duration-700 ease-spring waiting:scale-50 waiting:opacity-0 xl:absolute xl:size-(--mark-size)',
                project.place,
              )}
              style={
                {
                  '--mark-size': `${project.size}px`,
                  ...after(lineStart(order) + MARK_AFTER_LINE_MILLISECONDS),
                } as CSSProperties
              }
            >
              <Image
                src={project.mark}
                alt=''
                width={project.size}
                height={project.size}
                className='size-full animate-drift'
                style={
                  {
                    '--drift-seconds': `${DRIFT_SECONDS[order % DRIFT_SECONDS.length]}s`,
                    '--drift-x': '0px',
                    '--drift-y': order % 2 === 0 ? '-10px' : '10px',
                    '--drift-turn': order % 2 === 0 ? '10deg' : '-10deg',
                  } as CSSProperties
                }
              />
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  </section>
);

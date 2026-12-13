import Image from 'next/image';

import markOpened from '@rusu/brand/logo/far-apart.svg';
import { cn } from '@rusu/ui/class-names';
import { Reveal } from '@rusu/ui/motion/reveal';
import { RISE, after, staggered } from '@rusu/ui/motion/rise';

import { SectionLabel } from '@/section/label';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

interface Part {
  owner: string;
  title: string;
  body: string;
  place: string;
}

const PARTS: Part[] = [
  {
    owner: 'Engine',
    title: 'How to work here',
    body: 'The manual every agent reads. The same in every project.',
    place: 'xl:top-[150px] xl:left-0',
  },
  {
    owner: 'Project',
    title: 'What is true here',
    body: 'Its own manual: what the project is, and how it is checked.',
    place: 'xl:top-[90px] xl:left-[910px]',
  },
  {
    owner: 'Project',
    title: 'Where the work stands',
    body: 'What the last agent finished, and what comes next.',
    place: 'xl:top-[560px] xl:left-[910px]',
  },
  {
    owner: 'Library',
    title: 'How it is built',
    body: 'Conventions for its stack, started from the library.',
    place: 'xl:top-[590px] xl:left-0',
  },
];

const AGENT_PATHS = [
  { id: 'agent-path-one', from: [990, 250], bend: [820, 290], to: [690, 378], delaySeconds: 0 },
  { id: 'agent-path-two', from: [330, 600], bend: [480, 540], to: [600, 445], delaySeconds: 3 },
  { id: 'agent-path-three', from: [650, 410], bend: [560, 330], to: [470, 270], delaySeconds: 6 },
] as const;

const LEADERS = [
  { path: 'M 300 196 Q 390 200 420 340', end: [420, 340] },
  { path: 'M 892 132 Q 790 130 715 170', end: [715, 170] },
  { path: 'M 892 600 Q 890 520 880 470', end: [880, 470] },
  { path: 'M 300 630 Q 460 640 575 612', end: [575, 612] },
] as const;

const LEADER_DELAY_MILLISECONDS = 500;

const curveOf = (agent: (typeof AGENT_PATHS)[number]): string =>
  `M ${agent.from[0]} ${agent.from[1]} Q ${agent.bend[0]} ${agent.bend[1]} ${agent.to[0]} ${agent.to[1]}`;

const FigureLines = () => (
  <svg
    aria-hidden='true'
    viewBox='0 0 1240 820'
    className='pointer-events-none absolute top-0 left-0 hidden h-[820px] w-[1240px] xl:block'
  >
    <defs>
      {AGENT_PATHS.map(agent => (
        <linearGradient
          key={agent.id}
          id={agent.id}
          gradientUnits='userSpaceOnUse'
          x1={agent.from[0]}
          y1={agent.from[1]}
          x2={agent.to[0]}
          y2={agent.to[1]}
        >
          <stop offset='0' stopColor='var(--color-coral)' stopOpacity='0' />
          <stop offset='1' stopColor='var(--color-coral)' stopOpacity='0.9' />
        </linearGradient>
      ))}
    </defs>
    {LEADERS.map(leader => (
      <g key={leader.path}>
        <path
          d={leader.path}
          pathLength='1'
          fill='none'
          stroke='var(--color-ink)'
          strokeOpacity='0.3'
          strokeWidth='1.25'
          strokeDasharray='1'
          className='transition-[stroke-dashoffset] duration-1000 ease-settle waiting:[stroke-dashoffset:1]'
          style={after(LEADER_DELAY_MILLISECONDS)}
        />
        <circle
          cx={leader.end[0]}
          cy={leader.end[1]}
          r='4'
          fill='var(--color-ink)'
          className='transition-opacity duration-500 waiting:opacity-0'
          style={after(LEADER_DELAY_MILLISECONDS * 2)}
        />
      </g>
    ))}
    {AGENT_PATHS.map(agent => (
      <g key={agent.id}>
        <path d={curveOf(agent)} fill='none' stroke={`url(#${agent.id})`} strokeWidth='2' strokeLinecap='round' />
        <g
          className='animate-agent [offset-distance:100%] [offset-rotate:0deg]'
          style={{ offsetPath: `path('${curveOf(agent)}')`, animationDelay: `${agent.delaySeconds}s` }}
        >
          <circle r='18' fill='var(--color-surface)' fillOpacity='0.85' />
          <circle r='7' fill='var(--color-coral)' />
        </g>
      </g>
    ))}
  </svg>
);

export const ProjectHolds = () => (
  <section className='flex flex-col items-center gap-10 px-5 pt-20 pb-10 lg:gap-14 lg:px-8 lg:pt-32'>
    <Reveal className='flex max-w-[1200px] flex-col items-center gap-6 text-center'>
      <SectionLabel className={RISE}>Inside a project</SectionLabel>
      <h2
        style={staggered(1)}
        className={cn(
          RISE,
          'font-display text-[36px] leading-[1.12] font-semibold tracking-[-0.035em] sm:text-[52px] lg:text-[68px] lg:leading-[76px]',
        )}
      >
        Agents come and go.
        <br />
        <Stress>The project stays ready.</Stress>
      </h2>
      <p
        style={staggered(2)}
        className={cn(RISE, 'max-w-[620px] text-[18px] leading-7 text-ink/80 lg:text-[20px] lg:leading-[30px]')}
      >
        An agent starts every session cold. The project holds what it needs, and Rusu keeps it ready.
      </p>
    </Reveal>
    <Reveal className='relative flex w-full max-w-[1376px] flex-col items-center gap-10 overflow-clip rounded-[28px] bg-linear-135 from-mint/40 via-cyan/14 via-45% to-blue/12 px-6 pt-8 pb-12 lg:rounded-[44px] xl:px-0 xl:pt-10 xl:pb-[72px]'>
      <Pool className='top-[260px] left-[820px] size-[760px] from-cyan/18' />
      <Pool className='top-[420px] -left-[200px] size-[760px] from-mint/95 to-68%' />
      <div className='relative flex w-full flex-col items-center gap-10 xl:block xl:h-[820px] xl:w-[1240px] xl:shrink-0 xl:[zoom:0.87] min-[90rem]:[zoom:1]'>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute top-10 left-[220px] hidden h-[740px] w-[800px] bg-radial-[circle_farthest-corner_at_50%_50%] from-mint/90 via-mint/45 via-35% to-transparent to-70% xl:block'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute top-[300px] left-[500px] hidden h-[520px] w-[560px] bg-radial-[circle_farthest-corner_at_50%_50%] from-cyan/26 to-transparent to-68% xl:block'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute top-0 left-[200px] hidden h-[480px] w-[520px] bg-radial-[circle_farthest-corner_at_50%_50%] from-blue/16 to-transparent to-68% xl:block'
        />
        <Image
          src={markOpened}
          alt=''
          width={720}
          height={720}
          className='relative h-auto w-full max-w-[440px] transition-[opacity,scale,rotate] duration-1000 ease-settle waiting:scale-75 waiting:-rotate-45 waiting:opacity-0 xl:absolute xl:top-[50px] xl:left-[280px] xl:size-[720px] xl:max-w-none'
        />
        <ul className='grid w-full gap-8 sm:grid-cols-2 xl:static xl:block'>
          {PARTS.map((part, order) => (
            <li
              key={part.title}
              style={staggered(order + 3)}
              className={cn(RISE, 'flex flex-col gap-2.5 xl:absolute xl:w-[330px]', part.place)}
            >
              <SectionLabel>{part.owner}</SectionLabel>
              <h3 className='font-display text-[24px] leading-[30px] font-semibold tracking-[-0.02em] xl:text-[28px] xl:leading-[34px]'>
                {part.title}
              </h3>
              <p className='text-[16px] leading-6 text-ink/80'>{part.body}</p>
            </li>
          ))}
        </ul>
        <FigureLines />
        <p
          aria-hidden='true'
          className='absolute top-[370px] left-[720px] hidden text-[12px] leading-4 font-bold tracking-[0.14em] text-[color-mix(in_oklab,var(--color-coral)_86%,var(--color-ink))] uppercase xl:block'
        >
          Agents
        </p>
      </div>
      <p className='relative max-w-[760px] text-center text-[17px] leading-7 text-ink/80 lg:text-[18px]'>
        Each one comes in cold, does its part, and leaves the project ready for the next.
        <br className='hidden sm:inline' /> One after another, or many at once.
      </p>
    </Reveal>
  </section>
);

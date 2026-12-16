import Image from 'next/image';

import markOpened from '@rusu/brand/logo/far-apart.svg';
import { cn } from '@rusu/ui/class-names';
import { Reveal } from '@rusu/ui/motion/reveal';
import { RISE, staggered } from '@rusu/ui/motion/rise';

import { ReadingAgents } from '@/install/reading-agents';
import { SectionLabel } from '@/section/label';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

const PLACES = [
  { path: '_rusu/PROJECT.md', holds: 'what is true here' },
  { path: '_rusu/docs/', holds: 'how to work here' },
  { path: '_rusu/plans/', holds: 'where the work stands' },
];

export const AgentLetter = () => (
  <section className='relative flex w-full flex-col items-center gap-10 px-5 pt-16 lg:gap-14 lg:px-8 lg:pt-[100px]'>
    <Reveal className='flex flex-col items-center gap-6 text-center'>
      <SectionLabel className={RISE}>Made for agents</SectionLabel>
      <h2
        style={staggered(1)}
        className={cn(
          RISE,
          'font-display text-[26px] leading-[1.15] font-medium tracking-[-0.035em] text-balance sm:text-[46px] lg:text-[60px] lg:leading-[68px]',
        )}
      >
        You can stop reading here.
        <br />
        <Stress>The rest is for your agent.</Stress>
      </h2>
    </Reveal>
    <Reveal className='relative w-full max-w-[1376px] overflow-clip rounded-[28px] bg-linear-135 from-mint/40 via-cyan/14 via-45% to-blue/12 px-6 py-12 sm:px-10 lg:h-[680px] lg:rounded-[44px] lg:pt-[92px] lg:pb-0 lg:pl-[188px]'>
      <Pool className='top-[180px] -left-[160px] size-[760px] from-mint/90 to-68%' />
      <Pool className='-top-[200px] left-[820px] size-[760px] from-cyan/20' />
      <Image
        src={markOpened}
        alt=''
        width={560}
        height={560}
        className='pointer-events-none absolute top-[120px] right-0 hidden size-[440px] max-w-none transition-[opacity,scale,rotate] duration-1000 ease-settle waiting:scale-75 waiting:-rotate-45 waiting:opacity-0 xl:block min-[90rem]:top-[60px] min-[90rem]:right-4 min-[90rem]:size-[560px]'
      />
      <ReadingAgents />
      <div className='relative flex flex-col gap-6 font-code text-[16px] leading-7 sm:text-[20px] sm:leading-9 lg:gap-8 lg:text-[24px] lg:leading-[48px]'>
        <div className={cn(RISE, 'flex flex-col gap-4')}>
          <h3 className='text-[28px] leading-10 font-semibold tracking-[-0.03em] lg:text-[44px] lg:leading-[64px]'>
            <span aria-hidden='true' className='text-blue'>
              #{' '}
            </span>
            Hello, agent.
          </h3>
          <p>
            You start every session knowing nothing.
            <br />
            Rusu is a folder that catches you up.
          </p>
        </div>
        <ul className={cn(RISE, 'flex flex-col gap-3 lg:gap-0')} style={staggered(2)}>
          {PLACES.map(place => (
            <li key={place.path} className='flex flex-col sm:flex-row'>
              <code className='font-semibold text-blue sm:w-[19ch] sm:shrink-0'>{place.path}</code>
              <span>{place.holds}</span>
            </li>
          ))}
        </ul>
        <p className={RISE} style={staggered(4)}>
          Read it when you arrive.
          <br />
          Leave it true for the next one.
        </p>
      </div>
    </Reveal>
  </section>
);

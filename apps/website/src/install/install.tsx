import { AgentLetter } from '@/install/agent-letter';
import { ByHand } from '@/install/by-hand';
import { AgentPrompt } from '@/prompt/agent-prompt';
import { SectionLabel } from '@/section/label';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

export const Install = () => (
  <main className='flex flex-1 flex-col items-center overflow-x-clip'>
    <section className='relative flex w-full flex-col items-center px-5 pt-12 pb-10 lg:pt-[84px] lg:pb-[60px]'>
      <Pool className='-top-[60px] left-1/2 size-[840px] -translate-x-1/2 from-mint/60' />
      <div className='relative flex animate-rise flex-col items-center gap-6 text-center'>
        <SectionLabel>Install</SectionLabel>
        <h1 className='font-display text-[38px] leading-[1.08] font-medium tracking-[-0.04em] sm:text-[60px] lg:text-[84px] lg:leading-[90px]'>
          Don&apos;t install it.
          <br />
          <Stress>Ask your agent to.</Stress>
        </h1>
      </div>
      <div className='relative mt-9 flex max-w-full animate-rise [animation-delay:150ms] lg:mt-11'>
        <AgentPrompt />
      </div>
    </section>
    <AgentLetter />
    <ByHand />
  </main>
);

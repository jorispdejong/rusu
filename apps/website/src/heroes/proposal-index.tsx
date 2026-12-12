import { ProposalSwitch } from '@/heroes/proposal-switch';
import { PROPOSALS, routeOf } from '@/heroes/proposals';
import { ArrowLink } from '@/links/arrow-link';
import { SectionLabel } from '@/section/label';
import { Stress } from '@/section/stress';

export const ProposalIndex = () => (
  <main className='mx-auto flex w-full max-w-[1100px] flex-1 flex-col gap-12 px-5 pt-12 pb-32 sm:px-10 lg:pt-[72px]'>
    <div className='flex animate-rise flex-col gap-5'>
      <SectionLabel>Proposals</SectionLabel>
      <h1 className='font-display text-[38px] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-[56px]'>
        Five heroes, <Stress>all alive.</Stress>
      </h1>
      <p className='max-w-[620px] text-[18px] leading-7 text-ink/80'>
        Each one replaces the first screen of the home page. Open one to see it move, in the light and the dark theme.
      </p>
    </div>
    <ol className='grid gap-5 sm:grid-cols-2'>
      {PROPOSALS.map((proposal, order) => (
        <li key={proposal.slug} className='animate-rise' style={{ animationDelay: `${150 + order * 90}ms` }}>
          <article className='flex h-full flex-col items-start gap-3 rounded-3xl bg-surface p-7 ring-1 ring-ink/7 transition-[translate,box-shadow] duration-300 ease-settle hover:-translate-y-1 hover:shadow-[0_16px_36px] hover:shadow-night/8'>
            <p className='font-code text-[13px] leading-5 font-semibold text-blue'>{order + 1}</p>
            <h2 className='font-display text-[24px] leading-8 font-semibold tracking-[-0.02em]'>{proposal.name}</h2>
            <p className='text-[16px] leading-[26px] text-ink/80'>{proposal.idea}</p>
            <ArrowLink
              href={routeOf(proposal)}
              className='mt-auto rounded-sm pt-2 font-bold transition-colors hover:text-blue'
            >
              Open it
            </ArrowLink>
          </article>
        </li>
      ))}
    </ol>
    <ProposalSwitch />
  </main>
);

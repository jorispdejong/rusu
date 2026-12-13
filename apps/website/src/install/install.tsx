import { cn } from '@rusu/ui/class-names';
import { Reveal } from '@rusu/ui/motion/reveal';
import { LIFT, RISE, staggered } from '@rusu/ui/motion/rise';
import { AGENT_INSTALL_PROMPT, POWERSHELL_INSTALL_COMMAND, SHELL_INSTALL_COMMAND } from '@rusu/utils/install';

import { CommandCard } from '@/install/command-card';
import { CopyButton } from '@/prompt/copy-button';
import { SectionLabel } from '@/section/label';
import { Pool } from '@/section/pool';
import { Stress } from '@/section/stress';

const NEXT_COMMANDS = [
  {
    command: 'rusu init',
    body: "Then run this in the top folder of the project's git repository. It places the newest engine and records the version.",
  },
  { command: 'rusu upgrade', body: 'Brings the project to a newer version of the engine later.' },
  { command: 'rusu self update', body: 'Replaces the binary on your machine with its newest release.' },
];

export const Install = () => (
  <main className='flex flex-1 flex-col items-center'>
    <section className='flex w-full flex-col items-center'>
      <div className='flex max-w-[1200px] animate-rise flex-col items-center gap-6 px-5 pt-12 pb-10 text-center lg:pt-[72px] lg:pb-14'>
        <SectionLabel>Install</SectionLabel>
        <h1 className='font-display text-[38px] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-[52px] lg:text-[68px] lg:leading-[76px]'>
          Don&apos;t install it.
          <br />
          <Stress>Ask your agent to.</Stress>
        </h1>
        <p className='max-w-[620px] text-[18px] leading-7 text-ink/80 lg:text-[20px] lg:leading-[30px]'>
          Rusu is made for agents, so let one do the work. It reads the docs, installs Rusu and sets up your project.
        </p>
      </div>
      <div className='w-full max-w-[1440px] animate-rise px-5 [animation-delay:150ms] lg:px-8'>
        <div className='relative flex flex-col items-center overflow-clip rounded-[28px] bg-linear-135 from-mint/40 via-cyan/14 via-45% to-blue/12 px-4 py-10 sm:px-8 lg:rounded-[44px] lg:px-[68px] lg:py-[72px]'>
          <Pool className='-top-[120px] left-[880px] size-[700px] from-cyan/18' />
          <div className='relative flex w-full max-w-[920px] flex-col items-center gap-[22px] rounded-[28px] bg-surface/85 px-4 py-10 shadow-[0_12px_36px] shadow-night/8 sm:px-7'>
            <h2 className='font-display text-[22px] leading-7 font-semibold'>Tell your agent</h2>
            <div className='flex max-w-full items-center gap-5 rounded-[28px] bg-night py-[9px] pr-[9px] pl-6 text-white transition-shadow duration-500 has-data-[status=copied]:shadow-[0_14px_40px] has-data-[status=copied]:shadow-cyan/50 sm:rounded-full sm:pl-7'>
              <code className='min-w-0 text-[15px] leading-[26px] select-all sm:text-[17px] md:whitespace-nowrap'>
                {AGENT_INSTALL_PROMPT}
              </code>
              <CopyButton
                text={AGENT_INSTALL_PROMPT}
                subject='the prompt'
                className='px-[26px] py-[13px] text-[16px] leading-[22px]'
              />
            </div>
            <p className='text-center text-[16px] leading-6 text-ink/80'>
              That is the whole installation. Go make a coffee.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section className='flex w-full max-w-[1440px] flex-col gap-6 px-5 pt-20 pb-24 sm:px-10 lg:px-[120px] lg:pt-28 lg:pb-32'>
      <Reveal className={cn(RISE, 'flex flex-col gap-4')}>
        <SectionLabel>By hand</SectionLabel>
        <h2 className='font-display text-[32px] leading-[1.15] font-semibold tracking-[-0.03em] lg:text-[44px] lg:leading-[52px]'>
          Really want to do it yourself?
        </h2>
        <p className='max-w-[640px] text-[18px] leading-7 text-ink/80'>
          Fair enough. It is one command, once per machine, and it needs git, curl and tar.
        </p>
      </Reveal>
      <Reveal className='flex flex-col gap-6'>
        <div className={RISE}>
          <CommandCard title='Linux, macOS, or Git Bash on Windows' promptSign='$' command={SHELL_INSTALL_COMMAND} />
        </div>
        <div className={RISE} style={staggered(1)}>
          <CommandCard title='PowerShell on Windows' promptSign='>' command={POWERSHELL_INSTALL_COMMAND} />
        </div>
      </Reveal>
      <Reveal>
        <ul className='grid gap-6 md:grid-cols-3'>
          {NEXT_COMMANDS.map((next, order) => (
            <li key={next.command} className={RISE} style={staggered(order)}>
              <div
                className={cn(
                  LIFT,
                  'flex h-full flex-col items-start gap-3.5 rounded-3xl bg-surface p-7 ring-1 ring-ink/7 hover:shadow-[0_16px_36px] hover:shadow-night/8',
                )}
              >
                <code className='rounded-full bg-mint/50 px-3.5 py-1.5 text-[14px] leading-5 font-medium'>
                  {next.command}
                </code>
                <p className='text-[16px] leading-[26px] text-ink/80'>{next.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  </main>
);

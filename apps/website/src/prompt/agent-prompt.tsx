import { AGENT_INSTALL_PROMPT } from '@rusu/utils/install';

import { CopyButton } from '@/prompt/copy-button';

export const AgentPrompt = () => (
  <div className='flex max-w-full flex-col items-start'>
    <div className='rounded-t-2xl bg-surface pt-[9px] pr-5 pb-[7px] pl-6'>
      <p className='text-[12px] leading-4 font-bold tracking-[0.12em] whitespace-nowrap text-blue uppercase'>
        Tell your agent
      </p>
    </div>
    <div className='group/prompt flex items-center gap-[18px] self-stretch rounded-[30px] rounded-tl-none bg-surface py-2 pr-2 pl-6 shadow-[0_12px_30px] shadow-night/10 dark:inset-ring dark:inset-ring-ink/10 transition-shadow duration-500 has-data-[status=copied]:shadow-[0_14px_40px] has-data-[status=copied]:shadow-cyan/45'>
      <code className='min-w-0 text-left text-[15px] leading-[22px] font-medium transition-colors duration-300 select-all group-has-data-[status=copied]/prompt:text-blue sm:whitespace-nowrap'>
        {AGENT_INSTALL_PROMPT}
      </code>
      <CopyButton text={AGENT_INSTALL_PROMPT} subject='the prompt' className='px-[22px] py-3 text-[15px] leading-5' />
    </div>
  </div>
);

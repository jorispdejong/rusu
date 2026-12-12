import { AGENT_INSTALL_PROMPT } from '@rusu/utils/install';

export const Install = () => (
  <section className='mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-5 py-24 sm:px-10'>
    <h1 className='font-display text-[34px] leading-[1.15] tracking-[-0.04em] sm:text-[42px]'>Install</h1>
    <p className='max-w-[720px] text-[19px] leading-[30px]'>
      <code>{AGENT_INSTALL_PROMPT}</code>
    </p>
  </section>
);

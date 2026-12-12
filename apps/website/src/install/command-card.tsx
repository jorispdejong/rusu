import { CopyButton } from '@/prompt/copy-button';

interface CommandCardProps {
  title: string;
  promptSign: string;
  command: string;
}

export const CommandCard = ({ title, promptSign, command }: CommandCardProps) => (
  <article className='flex flex-col gap-3.5 rounded-3xl bg-white px-5 py-[26px] ring-1 ring-ink/7 sm:px-7'>
    <h3 className='font-display text-[18px] leading-6 font-semibold'>{title}</h3>
    <div className='flex items-center justify-between gap-4 rounded-[28px] bg-ink py-2 pr-2 pl-5 text-ground sm:rounded-full'>
      <pre className='min-w-0 overflow-x-auto text-[13px] leading-5'>
        <code>
          <span className='text-cyan select-none'>{promptSign} </span>
          {command}
        </code>
      </pre>
      <CopyButton
        text={command}
        subject={`the command for ${title}`}
        className='px-[22px] py-2.5 text-[15px] leading-5'
      />
    </div>
  </article>
);

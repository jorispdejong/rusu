import { CopyButton } from '@/prompt/copy-button';

interface CommandCardProps {
  title: string;
  promptSign: string;
  command: string;
}

export const CommandCard = ({ title, promptSign, command }: CommandCardProps) => (
  <article className='flex flex-col transition-shadow duration-500 has-data-[status=copied]:ring-cyan/60 gap-3.5 rounded-3xl bg-surface px-5 py-[26px] ring-1 ring-ink/7 sm:px-7'>
    <h3 className='font-display text-[18px] leading-6 font-semibold'>{title}</h3>
    <div className='flex items-center justify-between gap-4 rounded-[28px] bg-night py-2 pr-2 pl-5 text-white sm:rounded-full'>
      <pre className='min-w-0 overflow-x-auto mask-r-from-[calc(100%-1.5rem)] pr-6 text-[13px] leading-5 [scrollbar-width:none]'>
        <code>
          <span className='text-cyan select-none'>{promptSign} </span>
          <span className='select-all'>{command}</span>
        </code>
      </pre>
      <CopyButton
        text={command}
        subject={`the command for ${title}`}
        copiedMessage='Copied. Paste it in your terminal.'
        className='px-[22px] py-2.5 text-[15px] leading-5'
      />
    </div>
  </article>
);

'use client';

import { cn } from '@rusu/ui/class-names';

import { type CopyStatus, useCopy } from '@/prompt/use-copy';

const MESSAGES: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Copied. Paste it to your agent.',
  failed: 'Could not copy. Select the text instead.',
};

interface CopyButtonProps {
  text: string;
  subject: string;
  copiedMessage?: string;
  className?: string;
}

export const CopyButton = ({ text, subject, copiedMessage, className }: CopyButtonProps) => {
  const { status, copy } = useCopy(text);
  const message = status === 'copied' && copiedMessage ? copiedMessage : MESSAGES[status];

  const handleCopy = () => {
    void copy();
  };

  return (
    <span className='relative inline-flex shrink-0'>
      <button
        type='button'
        onClick={handleCopy}
        data-status={status}
        aria-label={`Copy ${subject}`}
        className={cn(
          'group/copy relative cursor-pointer overflow-clip rounded-full bg-coral font-bold whitespace-nowrap text-white transition-[background-color,scale] duration-300 hover:bg-coral/85 active:scale-95 data-[status=copied]:bg-mint data-[status=copied]:text-ink',
          className,
        )}
      >
        <span className='block transition-[translate,opacity] duration-300 ease-settle group-data-[status=copied]/copy:-translate-y-[150%] group-data-[status=copied]/copy:opacity-0'>
          Copy
        </span>
        <span
          aria-hidden='true'
          className='absolute inset-0 grid translate-y-[150%] place-items-center transition-[translate] duration-300 ease-settle group-data-[status=copied]/copy:translate-y-0'
        >
          <svg width='20' height='20' viewBox='0 0 20 20' fill='none'>
            <path
              d='M4.5 10.5L8.5 14.5L15.5 6'
              pathLength='1'
              stroke='currentColor'
              strokeWidth='2.4'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeDasharray='1'
              className='[stroke-dashoffset:1] transition-[stroke-dashoffset] delay-150 duration-300 ease-out group-data-[status=copied]/copy:[stroke-dashoffset:0]'
            />
          </svg>
        </span>
      </button>
      <span
        role='status'
        data-visible={status === 'idle' ? undefined : ''}
        className='pointer-events-none absolute right-0 bottom-full z-10 mb-2.5 translate-y-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[13px] leading-5 font-semibold whitespace-nowrap text-ground opacity-0 shadow-[0_8px_20px] shadow-night/20 transition-[translate,opacity] duration-300 ease-settle data-visible:translate-y-0 data-visible:opacity-100'
      >
        {message}
      </span>
    </span>
  );
};

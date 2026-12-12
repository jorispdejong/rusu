'use client';

import { cn } from '@rusu/ui/class-names';

import { type CopyStatus, useCopy } from '@/prompt/use-copy';

const LABELS: Record<CopyStatus, string> = {
  idle: 'Copy',
  copied: 'Copied',
  failed: 'Not copied',
};

const ANNOUNCEMENTS: Record<CopyStatus, string> = {
  idle: '',
  copied: 'Copied to the clipboard',
  failed: 'Could not copy. Select the text and copy it by hand.',
};

interface CopyButtonProps {
  text: string;
  subject: string;
  className?: string;
}

export const CopyButton = ({ text, subject, className }: CopyButtonProps) => {
  const { status, copy } = useCopy(text);

  const handleCopy = () => {
    void copy();
  };

  return (
    <>
      <button
        type='button'
        onClick={handleCopy}
        aria-label={`${LABELS[status]} ${subject}`}
        className={cn(
          'shrink-0 cursor-pointer rounded-full bg-coral font-bold whitespace-nowrap text-white transition-colors hover:bg-coral/85',
          className,
        )}
      >
        {LABELS[status]}
      </button>
      <span role='status' className='sr-only'>
        {ANNOUNCEMENTS[status]}
      </span>
    </>
  );
};

'use client';

import { useState } from 'react';

const COPIED_RESET_MS = 1800;

interface CopyPageProps {
  markdown: string;
  markdownHref: string;
}

export const CopyPage = ({ markdown, markdownHref }: CopyPageProps) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), COPIED_RESET_MS);
    } catch (error) {
      console.error('Copying the page failed', error);
      setIsCopied(false);
    }
  };

  return (
    <div className='flex h-[34px] shrink-0 overflow-hidden rounded-full border border-ink/15 text-[13px] font-semibold'>
      <button type='button' onClick={handleCopy} className='px-3.5 transition-colors hover:bg-ink/5'>
        <span aria-live='polite'>{isCopied ? 'Copied' : 'Copy page'}</span>
      </button>
      <span className='w-px shrink-0 bg-ink/15' />
      <a
        href={markdownHref}
        target='_blank'
        rel='noreferrer'
        className='flex items-center px-3.5 transition-colors hover:bg-ink/5'
      >
        View as Markdown<span className='sr-only'> (opens in a new tab)</span>
      </a>
    </div>
  );
};

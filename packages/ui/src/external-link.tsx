import type { ReactNode } from 'react';

import { cn } from '#class-names.ts';

interface ExternalLinkProps {
  href: string;
  className?: string;
  arrowClassName?: string;
  children: ReactNode;
}

export const ExternalLink = ({ href, className, arrowClassName, children }: ExternalLinkProps) => (
  <a
    href={href}
    target='_blank'
    rel='noreferrer'
    className={cn('group/external inline-flex items-center gap-[0.4em]', className)}
  >
    {children}
    <svg
      aria-hidden='true'
      viewBox='0 0 14 14'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn(
        'size-[0.8em] shrink-0 transition-transform duration-200 group-hover/external:translate-x-0.5 group-hover/external:-translate-y-0.5 motion-reduce:transition-none',
        arrowClassName,
      )}
    >
      <path d='M3.5 10.5L10.5 3.5M4.5 3.5H10.5V9.5' />
    </svg>
    <span className='sr-only'>(opens in a new tab)</span>
  </a>
);

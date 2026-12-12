import type { ReactNode } from 'react';

import { cn } from '#class-names.ts';

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export const ExternalLink = ({ href, className, children }: ExternalLinkProps) => (
  <a href={href} target='_blank' rel='noreferrer' className={cn('inline-flex items-center gap-1', className)}>
    {children}
    <svg
      aria-hidden='true'
      width='11'
      height='11'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <line x1='7' y1='17' x2='17' y2='7' />
      <polyline points='7 7 17 7 17 17' />
    </svg>
    <span className='sr-only'>(opens in a new tab)</span>
  </a>
);

import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';

interface ArrowLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export const ArrowLink = ({ href, className, children }: ArrowLinkProps) => (
  <Link href={href} className={cn('group/arrow inline-flex items-center gap-[0.4em]', className)}>
    {children}
    <svg
      aria-hidden='true'
      viewBox='0 0 14 14'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.8'
      strokeLinecap='round'
      strokeLinejoin='round'
      className='size-[0.875em] shrink-0 transition-transform duration-200 group-hover/arrow:translate-x-1'
    >
      <path d='M2 7H12M8 3L12 7L8 11' />
    </svg>
  </Link>
);

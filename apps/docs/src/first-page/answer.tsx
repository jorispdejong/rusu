import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@rusu/ui/class-names';
import { LIFT } from '@rusu/ui/motion/rise';

const ARROW = 'M6 16H26M18 8L26 16L18 24';

interface AnswerProps {
  href: string;
  title: string;
  description: string;
  className: string;
  children: ReactNode;
}

export const Answer = ({ href, title, description, className, children }: AnswerProps) => (
  <Link
    href={href}
    className={cn(
      'group/answer flex flex-col overflow-clip rounded-[28px] p-[23px] lg:rounded-[36px] lg:p-[39px]',
      LIFT,
      className,
    )}
  >
    <span className='relative z-10 flex items-end justify-between gap-4'>
      <span className='flex flex-col gap-1 lg:gap-2'>
        <span className='font-display text-[24px] leading-[30px] font-medium tracking-[-0.03em] lg:text-[32px] lg:leading-[40px]'>
          {title}
        </span>{' '}
        <span className='text-small text-ink/75 lg:text-body'>{description}</span>
      </span>
      <svg
        aria-hidden='true'
        viewBox='0 0 32 32'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        className='size-6 shrink-0 transition-transform duration-200 group-hover/answer:translate-x-1 lg:size-8'
      >
        <path d={ARROW} />
      </svg>
    </span>
    <span aria-hidden='true' className='relative order-first mb-5 block min-h-0 flex-1 lg:mb-10'>
      {children}
    </span>
  </Link>
);

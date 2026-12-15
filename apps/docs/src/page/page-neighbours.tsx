import Link from 'next/link';

import { cn } from '@rusu/ui/class-names';

import type { PageRef } from '@/content-tree/types';

interface PageNeighboursProps {
  previous: PageRef | null;
  next: PageRef | null;
}

interface NeighbourProps {
  page: PageRef;
}

interface ArrowIconProps {
  path: string;
  className: string;
}

interface NeighbourTextProps {
  label: string;
  title: string;
}

const LINK = 'group/neighbour flex min-w-0 flex-1 flex-col gap-3 rounded-2xl sm:flex-initial sm:items-center sm:gap-4';
const DISC = 'grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 sm:size-12';
const ARROW = 'size-5 transition-transform duration-300 ease-settle motion-reduce:transition-none';

const ArrowIcon = ({ path, className }: ArrowIconProps) => (
  <svg
    aria-hidden='true'
    viewBox='0 0 20 20'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.75'
    strokeLinecap='round'
    strokeLinejoin='round'
    className={cn(ARROW, className)}
  >
    <path d={path} />
  </svg>
);

const NeighbourText = ({ label, title }: NeighbourTextProps) => (
  <span className='flex min-w-0 flex-col gap-0.5'>
    <span className='text-small text-ink/70'>{label}</span>{' '}
    <span className='font-display text-[17px] leading-[23px] font-medium tracking-[-0.03em] text-balance transition-colors duration-300 group-hover/neighbour:text-blue sm:text-[20px] sm:leading-[26px]'>
      {title}
    </span>
  </span>
);

const PreviousPage = ({ page }: NeighbourProps) => (
  <Link href={page.route} rel='prev' className={cn(LINK, 'items-start sm:flex-row')}>
    <span className={cn(DISC, 'bg-ink/7 group-hover/neighbour:bg-ink/12')}>
      <ArrowIcon path='M16 10H4M9 5L4 10L9 15' className='group-hover/neighbour:-translate-x-0.5' />
    </span>
    <NeighbourText label='Previous' title={page.title} />
  </Link>
);

const NextPage = ({ page }: NeighbourProps) => (
  <Link href={page.route} rel='next' className={cn(LINK, 'ml-auto items-end text-right sm:flex-row-reverse')}>
    <span className={cn(DISC, 'bg-blue text-ground')}>
      <ArrowIcon path='M4 10H16M11 5L16 10L11 15' className='group-hover/neighbour:translate-x-0.5' />
    </span>
    <NeighbourText label='Next' title={page.title} />
  </Link>
);

export const PageNeighbours = ({ previous, next }: PageNeighboursProps) => {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label='Previous and next page'
      className='mt-16 flex items-start justify-between gap-6 border-t border-ink/10 pt-6 sm:items-center sm:gap-8 sm:pt-8'
    >
      {previous && <PreviousPage page={previous} />}
      {next && <NextPage page={next} />}
    </nav>
  );
};

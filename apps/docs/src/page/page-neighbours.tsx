import Link from 'next/link';

import { cn } from '@rusu/ui/class-names';

import type { PageRef } from '@/content-tree/types';

interface PageNeighboursProps {
  previous: PageRef | null;
  next: PageRef | null;
}

const CARD =
  'flex flex-1 flex-col gap-1 rounded-2xl border border-ink/10 px-5 py-4 transition-colors hover:border-blue/40';
const LABEL = 'text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/60';

export const PageNeighbours = ({ previous, next }: PageNeighboursProps) => {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label='Previous and next page'
      className='mt-16 flex flex-col gap-3 border-t border-ink/10 pt-8 sm:flex-row'
    >
      {previous && (
        <Link href={previous.route} className={CARD}>
          <span className={LABEL}>Previous</span>
          <span className='text-[15px] font-semibold'>{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link href={next.route} className={cn(CARD, 'sm:items-end sm:text-right')}>
          <span className={LABEL}>Next</span>
          <span className='text-[15px] font-semibold'>{next.title}</span>
        </Link>
      )}
    </nav>
  );
};

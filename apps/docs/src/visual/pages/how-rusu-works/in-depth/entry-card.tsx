import Link from 'next/link';

import { cn } from '@rusu/ui/class-names';

import type { InDepthEntry } from './lift-entries';
import { pictureOf } from './pictures';

const CARD =
  'group flex h-full flex-col overflow-clip rounded-[20px] border border-ink/10 bg-surface transition-colors outline-none hover:border-blue/55 focus-visible:border-blue/55 focus-visible:ring-2 focus-visible:ring-blue';
const STAGE =
  'flex h-[216px] shrink-0 items-center justify-center bg-linear-120 from-mint/60 via-cyan/22 via-55% to-blue/14 px-3 dark:via-cyan/10 dark:to-blue/12';

interface EntryCardProps {
  entry: InDepthEntry;
  isAlone: boolean;
}

export const EntryCard = ({ entry, isAlone }: EntryCardProps) => (
  <Link href={entry.route} className={cn(CARD, isAlone && 'sm:flex-row')}>
    <div className={cn(STAGE, isAlone && 'sm:w-[336px]')}>{pictureOf(entry.route)}</div>
    <div className={cn('flex flex-col gap-0.5 px-5 pt-4 pb-[18px]', isAlone && 'sm:flex-1 sm:justify-center sm:px-8')}>
      <span className='text-[17px] leading-[26px] font-semibold transition-colors group-hover:text-blue group-focus-visible:text-blue'>
        {entry.title}
      </span>
      <span className='text-[15px] leading-6 text-ink/78'>{entry.line}</span>
    </div>
  </Link>
);

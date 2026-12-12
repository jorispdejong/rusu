'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@rusu/ui/class-names';

import type { OutlineEntry } from '@/content-tree/types';

interface PageTreeProps {
  entries: OutlineEntry[];
}

export const PageTree = ({ entries }: PageTreeProps) => {
  const pathname = usePathname();

  return (
    <ul className='flex flex-col gap-0.5'>
      {entries.map(entry => (
        <li key={entry.route}>
          <Link
            href={entry.route}
            aria-current={entry.route === pathname ? 'page' : undefined}
            className={cn(
              'block rounded-lg px-3 py-1.5 text-[14px] leading-5 transition-colors',
              entry.route === pathname
                ? 'bg-blue/10 font-semibold text-blue'
                : 'text-ink/75 hover:bg-ink/5 hover:text-ink',
            )}
          >
            {entry.title}
          </Link>
          {entry.children.length > 0 && (
            <div className='ml-3 mt-0.5 border-l border-ink/10 pl-2'>
              <PageTree entries={entry.children} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { cn } from '@rusu/ui/class-names';

import type { OutlineEntry } from '@/content-tree/types';
import { holdsPage } from '@/shell/navigation/open-section';
import { PageTree } from '@/shell/navigation/page-tree';

const ROW = 'flex min-h-12 items-center justify-between rounded-xl px-3 text-body transition-colors';

interface MenuPagesProps {
  entries: OutlineEntry[];
}

export const MenuPages = ({ entries }: MenuPagesProps) => {
  const pathname = usePathname();
  const list = useRef<HTMLElement>(null);

  useEffect(() => {
    const openPage = list.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list.current || !openPage) return;
    const isInView = openPage.offsetTop + openPage.offsetHeight <= list.current.clientHeight;
    if (isInView) return;
    list.current.scrollTop = openPage.offsetTop - list.current.clientHeight / 2;
  }, []);

  return (
    <nav
      ref={list}
      aria-label='Pages'
      className='relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-3 pb-6 sm:px-7'
    >
      <ul>
        {entries.map(entry => (
          <li key={entry.route}>
            {entry.children.length > 0 ? (
              <details open={holdsPage(entry, pathname)} className='group/section'>
                <summary className={cn(ROW, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden')}>
                  {entry.title}
                  <svg
                    aria-hidden='true'
                    viewBox='0 0 20 20'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='1.6'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    className='size-5 text-ink/60 transition-transform duration-300 ease-settle group-open/section:rotate-180 motion-reduce:transition-none'
                  >
                    <path d='M5 7.5L10 12.5L15 7.5' />
                  </svg>
                </summary>
                <div className='mr-3 mb-1 ml-3 border-l border-ink/10 pl-2'>
                  <PageTree entries={entry.children} />
                </div>
              </details>
            ) : (
              <Link
                href={entry.route}
                aria-current={entry.route === pathname ? 'page' : undefined}
                className={cn(ROW, entry.route === pathname && 'bg-ink/7')}
              >
                {entry.title}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

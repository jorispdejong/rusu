'use client';

import { usePathname } from 'next/navigation';

import type { PartOutlines } from '@/content-tree/types';

import { isLonePage, listedEntries } from './open-section';
import { PageTree } from './page-tree';

interface NavigationProps {
  outlines: PartOutlines;
}

export const Navigation = ({ outlines }: NavigationProps) => {
  const entries = listedEntries(outlines, usePathname());

  return (
    <>
      {!isLonePage(entries) && (
        <details className='border-b border-ink/10 py-3 lg:hidden'>
          <summary className='cursor-pointer text-small font-semibold'>Pages</summary>
          <nav aria-label='Pages' className='pt-3'>
            <PageTree entries={entries} />
          </nav>
        </details>
      )}
      <aside className='sticky top-(--site-header-height) hidden max-h-[calc(100dvh-var(--site-header-height))] w-[270px] shrink-0 self-start overflow-y-auto py-12 pr-4 lg:block'>
        <nav aria-label='Pages'>
          <PageTree entries={entries} />
        </nav>
      </aside>
    </>
  );
};

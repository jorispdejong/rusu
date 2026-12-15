'use client';

import { usePathname } from 'next/navigation';

import type { PartOutlines } from '@/content-tree/types';

import { listedEntries } from './open-section';
import { PageTree } from './page-tree';

interface NavigationProps {
  outlines: PartOutlines;
}

export const Navigation = ({ outlines }: NavigationProps) => {
  const entries = listedEntries(outlines, usePathname());

  return (
    <aside className='sticky top-(--site-header-height) hidden max-h-[calc(100dvh-var(--site-header-height))] w-[270px] shrink-0 self-start overflow-y-auto py-12 pr-4 lg:block'>
      <nav aria-label='Pages'>
        <PageTree entries={entries} />
      </nav>
    </aside>
  );
};

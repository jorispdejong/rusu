'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { cn } from '@rusu/ui/class-names';

import { partOfPath } from '@/content-tree/parts';
import type { OutlineEntry } from '@/content-tree/types';

import { TABBED_PART, openSectionOf } from './open-section';
import { tabLabelOf } from './tab-label';

interface SectionTabsProps {
  sections: OutlineEntry[];
}

export const SectionTabs = ({ sections }: SectionTabsProps) => {
  const pathname = usePathname();
  const row = useRef<HTMLDivElement>(null);
  const openTab = useRef<HTMLAnchorElement>(null);
  const openRoute = openSectionOf(sections, pathname)?.route;

  useEffect(() => {
    if (!row.current || !openTab.current) return;
    const spaceBeside = row.current.clientWidth - openTab.current.offsetWidth;
    row.current.scrollLeft = openTab.current.offsetLeft - spaceBeside / 2;
  }, [openRoute]);

  if (partOfPath(pathname) !== TABBED_PART) return null;

  return (
    <nav aria-label='For humans' className='shrink-0 border-b border-ink/8 bg-ink/4'>
      <div ref={row} className='relative -mb-px overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
        <div className='mx-auto flex w-max px-1.5 sm:px-6.5'>
          {sections.map(section => (
            <Link
              key={section.route}
              ref={section.route === openRoute ? openTab : undefined}
              href={section.route}
              aria-current={section.route === pathname ? 'page' : section.route === openRoute ? 'true' : undefined}
              className='group px-3.5 text-[14px] leading-5 whitespace-nowrap focus-visible:-outline-offset-2'
            >
              <span
                className={cn(
                  'flex h-[49px] items-center border-b-2 transition-colors',
                  section.route === openRoute
                    ? 'border-blue text-ink'
                    : 'border-transparent text-ink/75 group-hover:border-ink/20 group-hover:text-ink',
                )}
              >
                {tabLabelOf(section)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

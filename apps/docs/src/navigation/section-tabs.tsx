'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
  const openRoute = openSectionOf(sections, pathname)?.route;

  if (partOfPath(pathname) !== TABBED_PART) return null;

  return (
    <nav aria-label='For humans' className='hidden shrink-0 border-b border-ink/8 bg-ink/4 lg:block'>
      <div className='-mb-px flex justify-center'>
        {sections.map(section => (
          <Link
            key={section.route}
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
    </nav>
  );
};

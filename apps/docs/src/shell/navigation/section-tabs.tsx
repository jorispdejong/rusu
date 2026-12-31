'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@rusu/ui/class-names';

import { PART_LABELS, partOfPath } from '@/content-tree/parts';
import type { PartOutlines } from '@/content-tree/types';

import { TABBED_PARTS, openSectionOf } from './open-section';
import { tabLabelOf } from './tab-label';

interface SectionTabsProps {
  outlines: PartOutlines;
}

export const SectionTabs = ({ outlines }: SectionTabsProps) => {
  const pathname = usePathname();
  const part = partOfPath(pathname);
  if (!part || !TABBED_PARTS.has(part)) return null;

  const sections = outlines[part];
  const openRoute = openSectionOf(sections, pathname)?.route;

  return (
    <nav aria-label={PART_LABELS[part]} className='hidden shrink-0 border-b border-ink/8 bg-ink/4 lg:block'>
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

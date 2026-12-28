'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { cn } from '@rusu/ui/class-names';
import { GitHubLink } from '@rusu/ui/github-link';
import { ThemeSwitch } from '@rusu/ui/theme-switch';
import { GITHUB_URL } from '@rusu/utils/site-links';

import { PART_LABELS } from '@/content-tree/parts';
import type { Part, PartOutlines } from '@/content-tree/types';
import { SECTIONS } from '@/shell/sections';

import { firstPartOf, menuEntriesOf } from './menu-entries';
import { MenuPages } from './menu-pages';

interface MenuContentProps {
  outlines: PartOutlines;
}

export const MenuContent = ({ outlines }: MenuContentProps) => {
  const pathname = usePathname();
  const [shownPart, setShownPart] = useState<Part>(() => firstPartOf(pathname));

  return (
    <div className='docs-menu-content flex min-h-0 flex-1 flex-col'>
      <div
        role='group'
        aria-label='Part of the docs'
        className='flex shrink-0 gap-6 border-b border-ink/8 px-5 sm:px-10'
      >
        {SECTIONS.map(section => (
          <button
            key={section}
            type='button'
            aria-pressed={section === shownPart}
            onClick={() => setShownPart(section)}
            className={cn(
              '-mb-px h-[53px] cursor-pointer border-b-2 text-body transition-colors focus-visible:-outline-offset-2',
              section === shownPart ? 'border-blue text-ink' : 'border-transparent text-ink/70 hover:text-ink',
            )}
          >
            {PART_LABELS[section]}
          </button>
        ))}
      </div>
      <MenuPages key={shownPart} entries={menuEntriesOf(outlines[shownPart])} />
      <div className='flex shrink-0 items-center gap-3 border-t border-ink/8 px-5 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] sm:px-10'>
        <GitHubLink href={GITHUB_URL} className='m-0 -ml-3 p-3 [&>svg]:size-6' />
        <ThemeSwitch className='m-0 p-3 [&>span]:size-6' />
      </div>
    </div>
  );
};

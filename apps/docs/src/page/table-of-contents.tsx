'use client';

import { cn } from '@rusu/ui/class-names';

import type { Heading } from './headings';
import { useActiveHeading } from './use-active-heading';

interface TableOfContentsProps {
  headings: Heading[];
}

export const TableOfContents = ({ headings }: TableOfContentsProps) => {
  const { activeId } = useActiveHeading(headings.map(heading => heading.id));

  if (headings.length === 0) return null;

  return (
    <nav aria-label='On this page' className='flex flex-col border-l border-ink/10'>
      {headings.map(heading => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          aria-current={heading.id === activeId ? 'location' : undefined}
          className={cn(
            '-ml-px border-l-2 py-[7px] pr-2 text-[13px] leading-[18px] transition-colors',
            heading.depth > 0 ? 'pl-6' : 'pl-[13px]',
            heading.id === activeId
              ? 'border-blue font-semibold text-ink'
              : 'border-transparent text-ink/60 hover:text-ink',
          )}
        >
          {heading.title}
        </a>
      ))}
    </nav>
  );
};

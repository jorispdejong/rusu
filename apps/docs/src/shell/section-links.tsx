'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@rusu/ui/class-names';

import { partOfPath } from '@/content-tree/parts';
import type { PartOutlines } from '@/content-tree/types';

import { HIDDEN_SECTION, SECTIONS, type Section } from './sections';

interface SectionLinkProps {
  section: Section;
  outlines: PartOutlines;
  pathname: string;
  className?: string;
}

const SectionLink = ({ section, outlines, pathname, className }: SectionLinkProps) => {
  const route = outlines[section.part][0]?.route;
  if (!route) return null;
  const isOpen = section.part === partOfPath(pathname);

  return (
    <Link
      href={route}
      aria-current={route === pathname ? 'page' : isOpen ? 'true' : undefined}
      className={cn('rounded-lg px-3 py-1.5 transition', isOpen ? 'bg-ink/7' : 'hover:bg-ink/5', className)}
    >
      {section.label}
    </Link>
  );
};

interface SectionLinksProps {
  outlines: PartOutlines;
}

export const SectionLinks = ({ outlines }: SectionLinksProps) => {
  const pathname = usePathname();
  const isHiddenSectionOpen = partOfPath(pathname) === HIDDEN_SECTION.part;

  return (
    <>
      {SECTIONS.map(section => (
        <SectionLink key={section.part} section={section} outlines={outlines} pathname={pathname} />
      ))}
      <div
        className={cn(
          '-ml-1 grid transition-[grid-template-columns] duration-500 ease-settle motion-reduce:transition-none',
          isHiddenSectionOpen ? 'grid-cols-[1fr]' : 'grid-cols-[0fr]',
        )}
      >
        <div className='flex min-w-0'>
          <SectionLink
            section={HIDDEN_SECTION}
            outlines={outlines}
            pathname={pathname}
            className={cn(
              'ml-1 shrink-0',
              !isHiddenSectionOpen && 'opacity-0 hover:opacity-100 focus-visible:opacity-100',
            )}
          />
        </div>
      </div>
    </>
  );
};

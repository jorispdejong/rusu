'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@rusu/ui/class-names';

import { partOfPath } from '@/content-tree/parts';

import { SECTIONS } from './sections';

interface SectionLinksProps {
  isTabs?: boolean;
}

export const SectionLinks = ({ isTabs = false }: SectionLinksProps) => {
  const pathname = usePathname();
  const openPart = partOfPath(pathname);

  return (
    <>
      {SECTIONS.map(section => (
        <Link
          key={section.part}
          href={section.route}
          aria-current={section.route === pathname ? 'page' : section.part === openPart ? 'true' : undefined}
          className={cn(
            isTabs && 'rounded-lg px-3 py-1.5 transition-colors',
            isTabs && (section.part === openPart ? 'bg-ink/7' : 'hover:bg-ink/5'),
            !isTabs && section.part === openPart && 'text-blue',
          )}
        >
          {section.label}
        </Link>
      ))}
    </>
  );
};

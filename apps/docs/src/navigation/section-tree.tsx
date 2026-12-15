'use client';

import { usePathname } from 'next/navigation';

import { partOfPath } from '@/content-tree/parts';
import type { PartOutlines } from '@/content-tree/types';

import { PageTree } from './page-tree';

interface SectionTreeProps {
  outlines: PartOutlines;
}

export const SectionTree = ({ outlines }: SectionTreeProps) => {
  const part = partOfPath(usePathname());

  return part && <PageTree entries={outlines[part]} />;
};

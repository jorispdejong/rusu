import { useId } from 'react';

import type { OutlineEntry, PartOutlines } from '@/content-tree/types';

import { PageTree } from './page-tree';

interface PageGroupProps {
  label: string;
  entries: OutlineEntry[];
}

const PageGroup = ({ label, entries }: PageGroupProps) => {
  const labelId = useId();
  if (entries.length === 0) return null;

  return (
    <div role='group' aria-labelledby={labelId} className='mt-7 border-t border-ink/10 pt-6'>
      <p id={labelId} className='px-3 pb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/60'>
        {label}
      </p>
      <PageTree entries={entries} />
    </div>
  );
};

interface PageGroupsProps {
  outlines: PartOutlines;
}

export const PageGroups = ({ outlines }: PageGroupsProps) => (
  <>
    <PageTree entries={outlines.main} />
    <PageGroup label='How Rusu Works' entries={outlines.works} />
    <PageGroup label='The Surface' entries={outlines.surface} />
  </>
);

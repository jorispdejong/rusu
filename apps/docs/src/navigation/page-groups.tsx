import { useId } from 'react';

import type { PartOutlines } from '@/content-tree/types';

import { PageTree } from './page-tree';

const INSIDE_LABEL = 'Inside Rusu';

interface PageGroupsProps {
  outlines: PartOutlines;
}

export const PageGroups = ({ outlines }: PageGroupsProps) => {
  const insideLabelId = useId();

  return (
    <>
      <PageTree entries={outlines.main} />
      {outlines.inside.length > 0 && (
        <div role='group' aria-labelledby={insideLabelId} className='mt-7 border-t border-ink/10 pt-6'>
          <p id={insideLabelId} className='px-3 pb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/60'>
            {INSIDE_LABEL}
          </p>
          <PageTree entries={outlines.inside} />
        </div>
      )}
    </>
  );
};

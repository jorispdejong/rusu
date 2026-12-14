import { getOutlines } from '@/content-tree/tree';

import { SectionTree } from './section-tree';

export const Navigation = () => {
  const outlines = getOutlines();

  return (
    <>
      <details className='border-b border-ink/10 py-3 lg:hidden'>
        <summary className='cursor-pointer text-[14px] font-semibold'>Pages</summary>
        <nav aria-label='Pages' className='pt-3'>
          <SectionTree outlines={outlines} />
        </nav>
      </details>
      <aside className='sticky top-(--site-header-height) hidden max-h-[calc(100dvh-var(--site-header-height))] w-[270px] shrink-0 self-start overflow-y-auto py-12 pr-4 lg:block'>
        <nav aria-label='Pages'>
          <SectionTree outlines={outlines} />
        </nav>
      </aside>
    </>
  );
};

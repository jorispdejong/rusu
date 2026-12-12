import { getOutline } from '@/content-tree/tree';

import { PageTree } from './page-tree';

export const Navigation = () => {
  const outline = getOutline();
  const entries = [{ title: outline.title, route: outline.route, children: [] }, ...outline.children];

  return (
    <>
      <details className='border-b border-ink/10 py-3 lg:hidden'>
        <summary className='cursor-pointer text-[14px] font-semibold'>Pages</summary>
        <nav aria-label='Pages' className='pt-3'>
          <PageTree entries={entries} />
        </nav>
      </details>
      <aside className='sticky top-(--site-header-height) hidden max-h-[calc(100dvh-var(--site-header-height))] w-[270px] shrink-0 self-start overflow-y-auto py-12 pr-4 lg:block'>
        <nav aria-label='Pages'>
          <PageTree entries={entries} />
        </nav>
      </aside>
    </>
  );
};

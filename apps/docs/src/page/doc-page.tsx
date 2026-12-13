import type { ReactNode } from 'react';

import { getNeighbours } from '@/content-tree/tree';
import type { DocPage as DocPageData } from '@/content-tree/types';

import { ArticleHeader } from './article-header';
import { extractHeadings } from './headings';
import { Markdown } from './markdown';
import { PageNeighbours } from './page-neighbours';
import { TableOfContents } from './table-of-contents';

const NO_FIGURES = new Map<string, ReactNode>();

interface DocPageProps {
  page: DocPageData;
}

export const DocPage = ({ page }: DocPageProps) => {
  const { previous, next } = getNeighbours(page);
  const headings = extractHeadings(page.body);

  return (
    <div className='flex w-full flex-1'>
      <article className='min-w-0 flex-1 py-12 lg:pl-10 xl:pr-10'>
        <ArticleHeader page={page} />

        <div className='mt-10 max-w-[720px]'>
          <Markdown source={page.body} headings={headings} figures={NO_FIGURES} />
          <PageNeighbours previous={previous} next={next} />
        </div>
      </article>

      <aside className='sticky top-(--site-header-height) hidden max-h-[calc(100dvh-var(--site-header-height))] w-[230px] shrink-0 self-start overflow-y-auto py-12 xl:block'>
        <TableOfContents headings={headings} />
      </aside>
    </div>
  );
};

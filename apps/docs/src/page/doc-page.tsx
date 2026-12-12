import Link from 'next/link';

import { getNeighbours } from '@/content-tree/tree';
import type { DocPage as DocPageData } from '@/content-tree/types';

import { CopyPage } from './copy-page';
import { extractHeadings } from './headings';
import { Markdown } from './markdown';
import { PageNeighbours } from './page-neighbours';
import './prose.css';
import { TableOfContents } from './table-of-contents';

const MARKDOWN_INDEX = '/index.md';

interface DocPageProps {
  page: DocPageData;
}

export const DocPage = ({ page }: DocPageProps) => {
  const { previous, next } = getNeighbours(page);
  const headings = extractHeadings(page.body);

  return (
    <div className='flex w-full flex-1'>
      <article className='min-w-0 flex-1 py-12 lg:pl-10 xl:pr-10'>
        <header className='max-w-[720px]'>
          {page.parent && (
            <Link href={page.parent.route} className='text-[13px] font-semibold uppercase tracking-[0.12em] text-blue'>
              {page.parent.title}
            </Link>
          )}
          <div className='mt-3 flex flex-wrap items-start justify-between gap-4'>
            <h1 className='min-w-0 flex-1 basis-64 font-display text-[34px] leading-[1.15] tracking-[-0.04em] sm:text-[42px]'>
              {page.title}
            </h1>
            <CopyPage markdown={page.source} markdownHref={page.route === '/' ? MARKDOWN_INDEX : `${page.route}.md`} />
          </div>
        </header>

        <div className='mt-10 max-w-[720px]'>
          <Markdown source={page.body} headings={headings} />
          <PageNeighbours previous={previous} next={next} />
        </div>
      </article>

      <aside className='sticky top-(--site-header-height) hidden max-h-[calc(100dvh-var(--site-header-height))] w-[230px] shrink-0 self-start overflow-y-auto py-12 xl:block'>
        <TableOfContents headings={headings} />
      </aside>
    </div>
  );
};

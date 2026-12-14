import Link from 'next/link';

import { partOfPath } from '@/content-tree/parts';
import type { DocPage } from '@/content-tree/types';

import { CopyPage } from './copy-page';

const MARKDOWN_INDEX = '/index.md';

interface ArticleHeaderProps {
  page: DocPage;
}

export const ArticleHeader = ({ page }: ArticleHeaderProps) => {
  const parent = page.parent && partOfPath(page.parent.route) === page.part ? page.parent : null;

  return (
    <header className='max-w-[720px]'>
      {parent && (
        <Link href={parent.route} className='text-[13px] font-semibold uppercase tracking-[0.12em] text-blue'>
          {parent.title}
        </Link>
      )}
      <div className='mt-3 flex flex-wrap items-start justify-between gap-4'>
        <h1 className='min-w-0 flex-1 basis-64 font-display text-[34px] leading-[1.15] font-medium tracking-[-0.04em] sm:text-[42px]'>
          {page.title}
        </h1>
        {page.part === 'main' && (
          <CopyPage markdown={page.source} markdownHref={page.route === '/' ? MARKDOWN_INDEX : `${page.route}.md`} />
        )}
      </div>
    </header>
  );
};

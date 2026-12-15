import type { ReactNode } from 'react';

import { getNeighbours } from '@/content-tree/tree';
import type { DocPage } from '@/content-tree/types';
import { ArticleHeader } from '@/page/article-header';
import { extractHeadings } from '@/page/headings';
import { Markdown } from '@/page/markdown';
import { PageNeighbours } from '@/page/page-neighbours';

import { bindFigures } from './bind-figures';
import { InDepth } from './pages/how-rusu-works/in-depth/in-depth';
import { liftEntries } from './pages/how-rusu-works/in-depth/lift-entries';
import type { PageFigures } from './registry';

const IN_DEPTH_ID = 'in-depth';

interface VisualPageProps {
  page: DocPage;
  figures: PageFigures;
}

export const VisualPage = ({ page, figures }: VisualPageProps) => {
  const { previous, next } = getNeighbours(page);
  const headings = extractHeadings(page.body);
  const { entries, body } = liftEntries(page.route, page.body);
  const bound = bindFigures(
    page.route,
    headings.map(heading => heading.id),
    figures,
  );
  const figureByHeading = new Map<string, ReactNode>(
    [...bound].map(([heading, Figure]) => [
      heading,
      <div key={heading} data-figure='' className='mt-6 mb-8 xl:mt-8 xl:mb-10'>
        <Figure />
      </div>,
    ]),
  );
  if (entries.length > 0)
    figureByHeading.set(
      IN_DEPTH_ID,
      <div key={IN_DEPTH_ID} data-figure='' className='mb-8'>
        <InDepth entries={entries} />
      </div>,
    );

  return (
    <article className='min-w-0 flex-1 py-12 lg:pl-10'>
      <ArticleHeader page={page} />
      <div className='mt-10'>
        <Markdown source={body} headings={headings} figures={figureByHeading} />
        <div className='max-w-[720px]'>
          <PageNeighbours previous={previous} next={next} />
        </div>
      </div>
    </article>
  );
};

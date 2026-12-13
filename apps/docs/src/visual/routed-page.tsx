import type { DocPage as DocPageData } from '@/content-tree/types';
import { DocPage } from '@/page/doc-page';

import { figuresOf } from './registry';
import { VisualPage } from './visual-page';

interface RoutedPageProps {
  page: DocPageData;
}

export const RoutedPage = ({ page }: RoutedPageProps) => {
  const figures = figuresOf(page.route);
  return figures ? <VisualPage page={page} figures={figures} /> : <DocPage page={page} />;
};

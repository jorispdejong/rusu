import type { DocPage as DocPageData } from '@/content-tree/types';
import { DocPage } from '@/page/doc-page';

import { type PageFigures, figuresOf } from './registry';
import { VisualPage } from './visual-page';

const NO_FIGURES: PageFigures = [];

interface RoutedPageProps {
  page: DocPageData;
}

export const RoutedPage = ({ page }: RoutedPageProps) => {
  const figures = figuresOf(page.route);
  const isVisual = figures !== null || page.part !== 'for-agents';
  return isVisual ? <VisualPage page={page} figures={figures ?? NO_FIGURES} /> : <DocPage page={page} />;
};

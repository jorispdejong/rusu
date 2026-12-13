import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DOCS_URL } from '@rusu/utils/site-links';

import { getPage } from '@/content-tree/tree';
import { RoutedPage } from '@/visual/routed-page';

export const metadata: Metadata = { alternates: { canonical: DOCS_URL } };

export default function OverviewPage() {
  const page = getPage([]);
  if (!page) notFound();

  return <RoutedPage page={page} />;
}

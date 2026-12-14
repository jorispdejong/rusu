import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getPage } from '@/content-tree/tree';
import { addressMetadata } from '@/shell/address-metadata';
import { RoutedPage } from '@/visual/routed-page';

export const metadata: Metadata = addressMetadata('/');

export default function OverviewPage() {
  const page = getPage([]);
  if (!page) notFound();

  return <RoutedPage page={page} />;
}

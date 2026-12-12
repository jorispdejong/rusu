import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { DOCS_URL, absoluteUrl } from '@rusu/utils/site-links';

import { getPage, getPages } from '@/content-tree/tree';
import { DocPage } from '@/page/doc-page';

interface DocRouteProps {
  params: Promise<{ path: string[] }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getPages()
    .filter(page => page.slugs.length > 0)
    .map(page => ({ path: page.slugs }));
}

export async function generateMetadata({ params }: DocRouteProps): Promise<Metadata> {
  const { path } = await params;
  const page = getPage(path);
  if (!page) return {};

  return { title: page.title, alternates: { canonical: absoluteUrl(DOCS_URL, page.route) } };
}

export default async function DocRoute({ params }: DocRouteProps) {
  const { path } = await params;
  const page = getPage(path);
  if (!page) notFound();

  return <DocPage page={page} />;
}

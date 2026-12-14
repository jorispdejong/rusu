import type { Metadata } from 'next';

import { DOCS_URL, absoluteUrl } from '@rusu/utils/site-links';

import { SITE_NAME } from '@/shell/site';

export const OPEN_GRAPH = { type: 'website', siteName: SITE_NAME } as const;

export function addressMetadata(route: string): Pick<Metadata, 'alternates' | 'openGraph'> {
  const url = absoluteUrl(DOCS_URL, route);
  return { alternates: { canonical: url }, openGraph: { ...OPEN_GRAPH, url } };
}

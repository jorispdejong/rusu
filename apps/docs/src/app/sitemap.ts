import type { MetadataRoute } from 'next';

import { DOCS_URL, absoluteUrl } from '@rusu/utils/site-links';

import { getPages } from '@/content-tree/tree';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return getPages().map(page => ({ url: absoluteUrl(DOCS_URL, page.route) }));
}

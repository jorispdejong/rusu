import type { MetadataRoute } from 'next';

import { WEBSITE_URL, absoluteUrl } from '@rusu/utils/site-links';

import { INSTALL_ROUTE } from '@/shell/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', INSTALL_ROUTE].map(route => ({ url: absoluteUrl(WEBSITE_URL, route) }));
}

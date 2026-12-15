import type { MetadataRoute } from 'next';

import { DOCS_URL } from '@rusu/utils/site-links';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/raw$', '/raw/'] }],
    sitemap: `${DOCS_URL}/sitemap.xml`,
  };
}

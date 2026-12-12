import type { MetadataRoute } from 'next';

import { WEBSITE_URL } from '@rusu/utils/site-links';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${WEBSITE_URL}/sitemap.xml`,
  };
}

import type { NextConfig } from 'next';

import { AGENT_REQUESTS } from '@rusu/utils/agent-requests';
import { PAGE_CACHING } from '@rusu/utils/page-caching';
import { SECURITY_HEADERS } from '@rusu/utils/security-headers';
import { INSTALL_SCRIPTS, LATEST_RELEASE_FILES_URL } from '@rusu/utils/site-links';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  transpilePackages: ['@rusu/brand', '@rusu/ui', '@rusu/utils'],
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }, ...PAGE_CACHING];
  },
  async redirects() {
    return INSTALL_SCRIPTS.map(script => ({
      source: `/${script}`,
      destination: `${LATEST_RELEASE_FILES_URL}/${script}`,
      permanent: false,
    }));
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: AGENT_REQUESTS.map(request => ({ source: '/:path*', has: [request], destination: '/missing' })),
    };
  },
};

export default nextConfig;

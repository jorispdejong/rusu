import type { NextConfig } from 'next';

import { AGENT_REQUESTS } from '@rusu/utils/agent-requests';
import { PAGE_CACHING } from '@rusu/utils/page-caching';
import { SECURITY_HEADERS } from '@rusu/utils/security-headers';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  transpilePackages: ['@rusu/brand', '@rusu/ui', '@rusu/utils'],
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }, ...PAGE_CACHING];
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

import type { NextConfig } from 'next';

import { AGENT_REQUESTS } from '@rusu/utils/agent-requests';
import { PAGE_CACHING } from '@rusu/utils/page-caching';
import { SECURITY_HEADERS } from '@rusu/utils/security-headers';

const PAGE_ADDRESS = '/:path((?!raw$|raw/|_next$|_next/)[^./]+)*';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { isrFlushToDisk: false },
  images: { unoptimized: true },
  transpilePackages: ['@rusu/brand', '@rusu/ui', '@rusu/utils'],
  async rewrites() {
    return {
      beforeFiles: AGENT_REQUESTS.map(request => ({
        source: PAGE_ADDRESS,
        has: [request],
        destination: '/raw/:path*',
      })),
      afterFiles: [
        { source: '/index.md', destination: '/raw' },
        { source: '/llms.txt', destination: '/raw' },
        { source: '/:path+.md', destination: '/raw/:path+' },
      ],
      fallback: [],
    };
  },
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      ...PAGE_CACHING,
      { source: PAGE_ADDRESS, headers: [{ key: 'Vary', value: 'Accept, User-Agent' }] },
    ];
  },
};

export default nextConfig;

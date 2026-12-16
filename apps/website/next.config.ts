import type { NextConfig } from 'next';

import { AGENT_REQUESTS } from '@rusu/utils/agent-requests';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@rusu/brand', '@rusu/ui', '@rusu/utils'],
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: AGENT_REQUESTS.map(request => ({ source: '/:path*', has: [request], destination: '/missing' })),
    };
  },
};

export default nextConfig;

import type { NextConfig } from 'next';

const PAGE_ADDRESS = '/:path((?!raw$|raw/|_next$|_next/)[^./]+)*';

const AGENT_REQUESTS = [
  { type: 'header' as const, key: 'accept', value: '.*text/markdown.*' },
  { type: 'header' as const, key: 'user-agent', value: '(?:curl|Wget)/.*' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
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
    return [{ source: PAGE_ADDRESS, headers: [{ key: 'Vary', value: 'Accept' }] }];
  },
};

export default nextConfig;

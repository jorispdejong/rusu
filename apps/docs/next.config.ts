import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@rusu/brand', '@rusu/ui', '@rusu/utils'],
  async rewrites() {
    return [
      { source: '/index.md', destination: '/raw' },
      { source: '/:path+.md', destination: '/raw/:path+' },
    ];
  },
};

export default nextConfig;

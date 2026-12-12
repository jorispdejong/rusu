import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@rusu/brand', '@rusu/ui', '@rusu/utils'],
};

export default nextConfig;

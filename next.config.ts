import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ['three'],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;

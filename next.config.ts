import type { NextConfig } from 'next';

const isStaticExport = process.env.STATIC_EXPORT === 'true';

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: 'export' } : {}),
  distDir: isStaticExport
    ? 'out'
    : process.env.NODE_ENV === 'production'
      ? '.next'
      : '.next-dev',
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;

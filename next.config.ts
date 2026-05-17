import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.BUILD_MOBILE === '1' ? 'export' : 'standalone',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

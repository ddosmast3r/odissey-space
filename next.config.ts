import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'src.guap.ru',
        port: '',
        pathname: '/**',
      },
    ],
  },
  serverExternalPackages: ['gray-matter'],
};

export default nextConfig;

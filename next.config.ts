import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Add any new remote image host here when changing gallery/hero URLs in lib/vista-data.ts
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  transpilePackages: ['three'],
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Old résumé links (shared before the file was renamed) keep working.
  async redirects() {
    return [
      {
        source: '/AndrewZhang2025Resume.pdf',
        destination: '/AndrewZhang_Resume.pdf',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

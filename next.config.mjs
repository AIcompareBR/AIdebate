/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/random-project',
  assetPrefix: '/random-project',
};

export default nextConfig;

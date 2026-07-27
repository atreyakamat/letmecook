/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@letmecook/shared', '@letmecook/scheduler', '@letmecook/ui'],
  reactStrictMode: true,
};

export default nextConfig;

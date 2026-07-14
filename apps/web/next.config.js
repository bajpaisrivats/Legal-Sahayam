/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  transpilePackages: ['@legal-sahayam/shared'],
};

module.exports = nextConfig;

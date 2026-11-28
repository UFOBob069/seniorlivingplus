import type { NextConfig } from 'next';
const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      { source: '/audit', destination: '/planning-session', permanent: true },
      { source: '/tools/:slug', destination: '/solutions/:slug', permanent: true },
    ];
  },
};
export default config;

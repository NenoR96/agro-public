import type { NextConfig } from 'next';
import path from 'node:path';
import { legacyRedirects } from './lib/routes';

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(process.cwd(), '..') },
  async redirects() {
    return [
      { source: '/', destination: '/en', permanent: false },
      ...Object.entries(legacyRedirects).map(([source, path]) => ({
        source,
        destination: `/en${path}`,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          ...(process.env.SITE_INDEXABLE !== 'true'
            ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
            : []),
        ],
      },
    ];
  },
  // Local Wi-Fi preview: iOS browsers send this origin for development assets.
  allowedDevOrigins: ['127.0.0.1', '192.168.0.24'],
};
export default config;

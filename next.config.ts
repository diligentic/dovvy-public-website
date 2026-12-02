import type { NextConfig } from 'next';
import { ROUTES, SITE_ORIGIN } from './src/constants/routes';
const config: NextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.dovvy.ca' }],
        destination: `${SITE_ORIGIN}/:path*`,
        permanent: true,
      },
      {
        source: ROUTES.LEGACY_PRIVACY,
        destination: ROUTES.YOUR_DATA,
        permanent: true,
      },
    ];
  },
};
export default config;
